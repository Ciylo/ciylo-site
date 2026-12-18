/**
 * Procedural 3D PCB builder (Three.js). One spec -> one board model.
 *
 * Core idea: a board is (1) an outline extruded 1.6 mm, (2) a canvas texture
 * for copper traces, pads and silkscreen, and (3) a list of parts that we
 * auto-place with a seeded packer. The same seed always gives the same board,
 * so the WebP covers rendered offline match the live viewer on the page.
 *
 *   spec -> outline shape -> extrude (mask colour, FR4 edge)
 *        -> pack parts (edge parts on the rim, big parts first, rest in free cells)
 *        -> passives sprinkled into the gaps
 *        -> trace texture drawn between placed parts (Manhattan routes)
 *
 * Units: 1 = 1 mm. Board lies in the XZ plane, top face at y = 0.
 */
import * as THREE from "three";
import type { BoardSpec, PartType, BoardStyle } from "./types";

/** Identical repeated ICs all carry the part number, as on a real board. */
const CHIPS = new Set(["mcu", "chip", "soic"]);

// ---------- seeded random ----------
function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return ((s >>> 0) % 100000) / 100000;
  };
}
const hash = (str: string) => {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return h >>> 0;
};

// ---------- footprints: [w, d, h] in mm, plus whether it sits on an edge ----------
const FOOT: Record<PartType, { w: number; d: number; h: number; edge?: boolean }> = {
  mcu: { w: 9, d: 9, h: 1 },
  module: { w: 18, d: 24, h: 3.2 },
  chip: { w: 5, d: 5, h: 0.9 },
  soic: { w: 5, d: 6.2, h: 1.6 },
  "usb-c": { w: 9, d: 7.4, h: 3.2, edge: true },
  "usb-micro": { w: 7.5, d: 5.5, h: 2.6, edge: true },
  terminal: { w: 10.2, d: 8, h: 10, edge: true },
  jst: { w: 7, d: 5.8, h: 5 },
  header: { w: 15.2, d: 2.5, h: 8.5 },
  antenna: { w: 7, d: 2.2, h: 1 },
  sma: { w: 6.5, d: 9, h: 6.5, edge: true },
  battery: { w: 30, d: 22, h: 5 },
  "coin-cell": { w: 20, d: 20, h: 3.2 },
  relay: { w: 19, d: 15.5, h: 15 },
  inductor: { w: 7, d: 7, h: 4 },
  electrolytic: { w: 6.6, d: 6.6, h: 7.7 },
  crystal: { w: 3.2, d: 2.5, h: 0.8 },
  led: { w: 1.6, d: 0.8, h: 0.6 },
  "rgb-led": { w: 5, d: 5, h: 1.6 },
  oled: { w: 27, d: 15, h: 1.6 },
  lcd: { w: 40, d: 26, h: 3.5 },
  button: { w: 6, d: 6, h: 4.3 },
  switch: { w: 8.6, d: 3.6, h: 3.5, edge: true },
  sensor: { w: 3, d: 3, h: 1 },
  motor: { w: 10, d: 10, h: 2.7 },
  coil: { w: 38, d: 38, h: 1.2 },
  buzzer: { w: 12, d: 12, h: 9.5 },
  mosfet: { w: 6.5, d: 7, h: 2.3 },
  fuse: { w: 6, d: 3, h: 2 },
  transformer: { w: 20, d: 16, h: 14 },
  sim: { w: 15, d: 13, h: 1.5 },
  gps: { w: 18, d: 18, h: 4 },
  camera: { w: 8.5, d: 8.5, h: 4.5 },
  speaker: { w: 20, d: 20, h: 4 },
  mic: { w: 3.8, d: 2.7, h: 1.1 },
};

type Placed = { type: PartType; label?: string; x: number; z: number; w: number; d: number; rot: 0 | 90 };

// ---------- outline ----------
/** Board outline, optionally grown outward by `grow` mm (used for enclosure walls). */
function outline(spec: BoardSpec, grow = 0, holes = true) {
  const w = spec.w + grow * 2;
  const h = spec.h + grow * 2;
  const s = new THREE.Shape();
  const hw = w / 2;
  const hh = h / 2;
  if (spec.shape === "round") {
    s.absarc(0, 0, Math.min(w, h) / 2, 0, Math.PI * 2, false);
    return s;
  }
  const r0 = spec.shape === "pill" || spec.shape === "strip" ? Math.min(spec.h, spec.w) / 2 * (spec.shape === "pill" ? 0.999 : 0.6) : spec.shape === "rounded" ? Math.min(6, spec.h * 0.2) : 1.2;
  const r = Math.min(r0 + grow, hw, hh);
  s.moveTo(-hw + r, -hh);
  s.lineTo(hw - r, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + r);
  s.lineTo(hw, hh - r);
  s.quadraticCurveTo(hw, hh, hw - r, hh);
  s.lineTo(-hw + r, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - r);
  s.lineTo(-hw, -hh + r);
  s.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  // mounting holes on bigger rectangular boards
  if (holes && grow === 0 && (spec.shape === "rect" || spec.shape === "rounded") && w > 35 && h > 30) {
    for (const [x, y] of [
      [-hw + 3.5, -hh + 3.5],
      [hw - 3.5, -hh + 3.5],
      [-hw + 3.5, hh - 3.5],
      [hw - 3.5, hh - 3.5],
    ]) {
      const p = new THREE.Path();
      p.absarc(x, y, 1.6, 0, Math.PI * 2, true);
      s.holes.push(p);
    }
  }
  return s;
}

function inside(spec: BoardSpec, x: number, z: number, w: number, d: number, m = 1.2) {
  const hw = spec.w / 2 - m;
  const hh = spec.h / 2 - m;
  if (spec.shape === "round") {
    const R = Math.min(spec.w, spec.h) / 2 - m;
    return [
      [x - w / 2, z - d / 2],
      [x + w / 2, z - d / 2],
      [x - w / 2, z + d / 2],
      [x + w / 2, z + d / 2],
    ].every(([a, b]) => a * a + b * b <= R * R);
  }
  if (Math.abs(x) + w / 2 > hw || Math.abs(z) + d / 2 > hh) return false;
  if (spec.shape === "pill" || spec.shape === "strip") {
    // keep away from the rounded ends
    const r = Math.min(spec.w, spec.h) / 2;
    const cx = spec.w >= spec.h ? Math.max(0, Math.abs(x) + w / 2 - (spec.w / 2 - r)) : 0;
    const cz = spec.h > spec.w ? Math.max(0, Math.abs(z) + d / 2 - (spec.h / 2 - r)) : 0;
    if (cx > 0 || cz > 0) return cx * cx + (spec.w >= spec.h ? (d / 2 + Math.abs(z)) ** 2 : 0) < (r - m) ** 2 && cz < r;
  }
  if (spec.w > 35 && spec.h > 30 && (spec.shape === "rect" || spec.shape === "rounded")) {
    // mounting-hole keep-outs
    for (const [hx, hz] of [
      [-spec.w / 2 + 3.5, -spec.h / 2 + 3.5],
      [spec.w / 2 - 3.5, -spec.h / 2 + 3.5],
      [-spec.w / 2 + 3.5, spec.h / 2 - 3.5],
      [spec.w / 2 - 3.5, spec.h / 2 - 3.5],
    ])
      if (Math.abs(hx - x) < w / 2 + 3.5 && Math.abs(hz - z) < d / 2 + 3.5) return false;
  }
  return true;
}

const overlaps = (a: Placed, b: { x: number; z: number; w: number; d: number }, gap: number) =>
  Math.abs(a.x - b.x) < (a.w + b.w) / 2 + gap && Math.abs(a.z - b.z) < (a.d + b.d) / 2 + gap;

// ---------- packing ----------
export function layout(spec: BoardSpec) {
  const rand = rng(hash(spec.seed ?? spec.parts.map((p) => p.type + p.label).join()));
  const list: { type: PartType; label?: string }[] = [];
  for (const p of spec.parts) for (let i = 0; i < Math.min(p.count ?? 1, 12); i++) list.push({ type: p.type, label: i === 0 || CHIPS.has(p.type) ? p.label : undefined });
  // scale oversize parts down if the board is tiny (wearables)
  const area = spec.w * spec.h;
  list.sort((a, b) => FOOT[b.type].w * FOOT[b.type].d - FOOT[a.type].w * FOOT[a.type].d);
  const placed: Placed[] = [];
  const hw = spec.w / 2;
  const hh = spec.h / 2;

  for (const item of list) {
    const f = FOOT[item.type];
    let w = f.w;
    let d = f.d;
    // shrink parts that cannot fit (e.g. a 30 mm battery on a 20 mm strip)
    const maxW = spec.w - 3;
    const maxD = spec.h - 3;
    let rot: 0 | 90 = 0;
    if ((w > maxW || d > maxD) && d <= maxW && w <= maxD) {
      [w, d] = [d, w];
      rot = 90;
    }
    const k = Math.min(1, maxW / w, maxD / d);
    w *= k;
    d *= k;
    // a cell that would swamp the board sits off-board in the real product (wearables)
    if (w * d > area * (item.type === "battery" || item.type === "coin-cell" ? 0.28 : 0.6)) continue;

    let best: Placed | null = null;
    const tries = f.edge ? 220 : 400;
    for (let t = 0; t < tries && !best; t++) {
      let x: number;
      let z: number;
      if (f.edge && spec.shape !== "round") {
        // sit on a long edge, overhanging slightly like a real connector
        const side = Math.floor(rand() * 4);
        if (side < 2 || spec.h < 14) {
          const sgn = side % 2 ? 1 : -1;
          x = (rand() - 0.5) * (spec.w - w - 8);
          z = sgn * (hh - d / 2 + (item.type === "usb-c" || item.type === "usb-micro" ? 0.8 : 0.2));
        } else {
          const sgn = side % 2 ? 1 : -1;
          [w, d] = [d, w];
          rot = 90;
          x = sgn * (hw - w / 2 + 0.2);
          z = (rand() - 0.5) * (spec.h - d - 8);
        }
        const cand = { type: item.type, label: item.label, x, z, w, d, rot };
        if (Math.abs(x) + w / 2 <= hw + 1 && Math.abs(z) + d / 2 <= hh + 1 && !placed.some((p) => overlaps(p, cand, 1))) best = cand;
        else if (rot === 90 && side >= 2) {
          [w, d] = [d, w];
          rot = 0;
        }
      } else {
        x = (rand() - 0.5) * (spec.w - w);
        z = (rand() - 0.5) * (spec.h - d);
        // pull the first big parts towards the centre for a pleasing composition
        if (placed.length < 2) {
          x *= 0.55;
          z *= 0.55;
        }
        const cand = { type: item.type, label: item.label, x, z, w, d, rot };
        if (inside(spec, x, z, w, d) && !placed.some((p) => overlaps(p, cand, 1.4))) best = cand;
      }
    }
    if (best) placed.push(best);
  }

  // passives: 0402/0603 resistors and caps in the free space
  const passives: { x: number; z: number; w: number; d: number; kind: "r" | "c"; rot: number }[] = [];
  const target = Math.round(Math.min(90, area / 28));
  for (let t = 0; t < target * 12 && passives.length < target; t++) {
    const big = rand() < 0.35;
    const w = big ? 1.6 : 1.0;
    const d = big ? 0.8 : 0.5;
    const rot = rand() < 0.5 ? 0 : 90;
    const [pw, pd] = rot ? [d, w] : [w, d];
    // cluster passives near placed parts (decoupling caps hug ICs)
    const anchor = placed[Math.floor(rand() * Math.max(1, placed.length))];
    const x = anchor && rand() < 0.75 ? anchor.x + (rand() - 0.5) * (anchor.w + 8) : (rand() - 0.5) * spec.w;
    const z = anchor && rand() < 0.75 ? anchor.z + (rand() - 0.5) * (anchor.d + 8) : (rand() - 0.5) * spec.h;
    const cand = { x, z, w: pw, d: pd };
    if (!inside(spec, x, z, pw, pd, 1.5)) continue;
    if (placed.some((p) => overlaps(p, cand, 0.6))) continue;
    if (passives.some((p) => Math.abs(p.x - x) < (p.w + pw) / 2 + 0.5 && Math.abs(p.z - z) < (p.d + pd) / 2 + 0.5)) continue;
    passives.push({ ...cand, kind: rand() < 0.5 ? "r" : "c", rot });
  }
  return { placed, passives, rand };
}

// ---------- textures ----------
const PX = 14; // texture pixels per mm

function boardTexture(spec: BoardSpec, style: BoardStyle, placed: Placed[], passives: ReturnType<typeof layout>["passives"], rand: () => number) {
  const W = Math.min(4096, Math.round(spec.w * PX));
  const H = Math.min(4096, Math.round(spec.h * PX));
  const sx = W / spec.w;
  const sz = H / spec.h;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d")!;
  const toX = (x: number) => (x + spec.w / 2) * sx;
  const toY = (z: number) => (z + spec.h / 2) * sz;

  g.fillStyle = style.mask;
  g.fillRect(0, 0, W, H);

  // subtle copper pour hatch under the mask
  g.globalAlpha = 0.06;
  g.fillStyle = style.trace;
  for (let i = 0; i < 30; i++) g.fillRect(rand() * W, rand() * H, rand() * W * 0.4, rand() * H * 0.3);
  g.globalAlpha = 1;

  // traces: manhattan routes between part pins
  g.lineCap = "round";
  g.lineJoin = "round";
  const pin = (p: Placed) => [toX(p.x + (rand() - 0.5) * p.w * 0.8), toY(p.z + (rand() - 0.5) * p.d * 0.8)] as const;
  const nets = Math.min(110, placed.length * 6 + Math.round(passives.length / 2));
  for (let i = 0; i < nets; i++) {
    const a = placed[Math.floor(rand() * placed.length)];
    const b = rand() < 0.6 ? placed[Math.floor(rand() * placed.length)] : null;
    if (!a) break;
    const [x1, y1] = pin(a);
    let x2: number, y2: number;
    if (b && b !== a) [x2, y2] = pin(b);
    else {
      const q = passives[Math.floor(rand() * passives.length)];
      if (!q) continue;
      [x2, y2] = [toX(q.x), toY(q.z)];
    }
    g.strokeStyle = style.trace;
    g.globalAlpha = 0.4 + rand() * 0.2;
    g.lineWidth = (rand() < 0.15 ? 0.6 : 0.22) * sx;
    g.beginPath();
    g.moveTo(x1, y1);
    // 45-degree routing, like a real layout
    const dx = x2 - x1;
    const dy = y2 - y1;
    if (Math.abs(dx) > Math.abs(dy)) {
      const mid = x1 + Math.sign(dx) * (Math.abs(dx) - Math.abs(dy)) * rand();
      g.lineTo(mid, y1);
      g.lineTo(mid + Math.sign(dx) * Math.abs(dy), y2);
    } else {
      const mid = y1 + Math.sign(dy) * (Math.abs(dy) - Math.abs(dx)) * rand();
      g.lineTo(x1, mid);
      g.lineTo(x2, mid + Math.sign(dy) * Math.abs(dx));
    }
    g.lineTo(x2, y2);
    g.stroke();
    // via at the corner sometimes
    if (rand() < 0.35) {
      g.globalAlpha = 1;
      g.fillStyle = style.pad;
      g.beginPath();
      g.arc(x2, y2, 0.35 * sx, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = "#111";
      g.beginPath();
      g.arc(x2, y2, 0.15 * sx, 0, Math.PI * 2);
      g.fill();
    }
  }
  g.globalAlpha = 1;

  // pads under parts and passives
  g.fillStyle = style.pad;
  for (const p of passives) {
    const [w, d] = [p.w, p.d];
    if (p.rot) {
      g.fillRect(toX(p.x - d / 2 - 0.1), toY(p.z - w / 2 - 0.15), (d + 0.2) * sx, 0.45 * sz);
      g.fillRect(toX(p.x - d / 2 - 0.1), toY(p.z + w / 2 - 0.3), (d + 0.2) * sx, 0.45 * sz);
    } else {
      g.fillRect(toX(p.x - w / 2 - 0.15), toY(p.z - d / 2 - 0.1), 0.45 * sx, (d + 0.2) * sz);
      g.fillRect(toX(p.x + w / 2 - 0.3), toY(p.z - d / 2 - 0.1), 0.45 * sx, (d + 0.2) * sz);
    }
  }
  for (const p of placed) {
    if (["mcu", "chip", "soic", "module"].includes(p.type)) {
      // fan-out pads around ICs
      const n = p.type === "module" ? 12 : p.type === "mcu" ? 12 : 6;
      for (let i = 0; i < n; i++) {
        const t = (i + 0.5) / n;
        const pw = 0.25 * sx;
        g.fillRect(toX(p.x - p.w / 2 + t * p.w) - pw / 2, toY(p.z - p.d / 2 - 0.7), pw, 0.6 * sz);
        g.fillRect(toX(p.x - p.w / 2 + t * p.w) - pw / 2, toY(p.z + p.d / 2 + 0.1), pw, 0.6 * sz);
        if (p.type !== "soic") {
          g.fillRect(toX(p.x - p.w / 2 - 0.7), toY(p.z - p.d / 2 + t * p.d) - pw / 2, 0.6 * sx, pw);
          g.fillRect(toX(p.x + p.w / 2 + 0.1), toY(p.z - p.d / 2 + t * p.d) - pw / 2, 0.6 * sx, pw);
        }
      }
    }
  }

  // silkscreen: outlines, ref designators, logo text
  g.strokeStyle = style.silk;
  g.fillStyle = style.silk;
  g.lineWidth = 0.15 * sx;
  const font = (mm: number, weight = 600) => `${weight} ${Math.round(mm * sx)}px ui-monospace, Menlo, monospace`;
  let ref = 1;
  for (const p of placed) {
    g.strokeRect(toX(p.x - p.w / 2 - 0.5), toY(p.z - p.d / 2 - 0.5), (p.w + 1) * sx, (p.d + 1) * sz);
    g.font = font(1.1);
    const des = { mcu: "U", chip: "U", soic: "U", module: "M", relay: "K", inductor: "L", electrolytic: "C", crystal: "Y", led: "D", "rgb-led": "D", button: "SW", switch: "SW", jst: "J", header: "J", terminal: "J", "usb-c": "J", "usb-micro": "J", sma: "J", fuse: "F", mosfet: "Q", transformer: "T", buzzer: "BZ", motor: "M" } as Record<string, string>;
    g.fillText(`${des[p.type] ?? "U"}${ref++}`, toX(p.x - p.w / 2 - 0.4), toY(p.z - p.d / 2 - 0.9));
  }
  if (spec.w > 20 && spec.h > 12) {
    g.font = font(Math.min(2.4, spec.h / 12), 800);
    g.globalAlpha = 0.9;
    const tag = style.silkText ?? "CIYLO";
    const placeText = () => {
      for (let t = 0; t < 120; t++) {
        const x = (rand() - 0.5) * (spec.w - 20);
        const z = (rand() - 0.5) * (spec.h - 6);
        const box = { x, z, w: tag.length * 1.8, d: 3 };
        if (inside(spec, x, z, box.w, box.d, 1.5) && !placed.some((p) => overlaps(p, box, 0.5))) return [x, z];
      }
      return null;
    };
    const at = placeText();
    if (at) g.fillText(tag, toX(at[0] - tag.length * 0.9), toY(at[1] + 0.8));
    g.font = font(1.2);
    const at2 = placeText();
    if (at2) g.fillText(style.revText ?? "REV B", toX(at2[0] - 2), toY(at2[1]));
  }
  g.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function labelTexture(text: string, w: number, d: number, fg = "#d8d8de", bg = "#16161a", logo = false) {
  const s = 48;
  const c = document.createElement("canvas");
  c.width = Math.max(64, Math.round(w * s));
  c.height = Math.max(64, Math.round(d * s));
  const g = c.getContext("2d")!;
  g.fillStyle = bg;
  g.fillRect(0, 0, c.width, c.height);
  g.fillStyle = fg;
  g.globalAlpha = 0.85;
  const fs = Math.min(c.height * 0.2, (c.width * 1.6) / Math.max(4, text.length));
  g.font = `600 ${fs}px ui-monospace, Menlo, monospace`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, c.width / 2, c.height / 2);
  g.font = `400 ${fs * 0.6}px ui-monospace, Menlo, monospace`;
  g.globalAlpha = 0.5;
  g.fillText("2648 · TW", c.width / 2, c.height / 2 + fs * 0.95);
  if (logo) {
    g.beginPath();
    g.arc(c.width * 0.12, c.height * 0.15, Math.min(c.width, c.height) * 0.05, 0, Math.PI * 2);
    g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// ---------- part meshes ----------
type Mats = ReturnType<typeof materials>;
function materials(style: BoardStyle) {
  const std = (color: string, roughness = 0.5, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
  return {
    ic: std("#1a1a1e", 0.55),
    metal: std("#c9ccd2", 0.28, 1),
    gold: std("#d4a548", 0.3, 1),
    tin: std("#b9bcc2", 0.35, 0.9),
    plastic: std(style.connector ?? "#f1efe9", 0.6),
    plasticDark: std("#26262b", 0.6),
    terminal: std(style.terminal ?? "#1f8a5a", 0.5),
    relay: std(style.relay ?? "#1d4fa8", 0.45),
    ceramic: std("#e9e3d6", 0.6),
    resistor: std("#151517", 0.6),
    cap: std("#b8885a", 0.55),
    copper: std("#c97a3a", 0.3, 1),
    glass: new THREE.MeshPhysicalMaterial({ color: "#0b0d12", roughness: 0.08, metalness: 0.1, clearcoat: 1 }),
    glow: new THREE.MeshStandardMaterial({ color: style.glow ?? "#00e6c0", emissive: style.glow ?? "#00e6c0", emissiveIntensity: 2.4 }),
    battery: std(style.battery ?? "#7d8794", 0.35, 0.6),
    elcap: std(style.elcap ?? "#1c2c52", 0.4, 0.2),
  };
}

function box(w: number, h: number, d: number, m: THREE.Material | THREE.Material[]) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  mesh.position.y = h / 2;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}
function cyl(r: number, h: number, m: THREE.Material, seg = 40) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), m);
  mesh.position.y = h / 2;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}
function topLabel(mesh: THREE.Mesh, text: string, w: number, d: number, base: THREE.Material, fg?: string, bg?: string) {
  const tex = labelTexture(text, w, d, fg, bg, true);
  const top = (base as THREE.MeshStandardMaterial).clone();
  top.map = tex;
  top.color = new THREE.Color("#ffffff");
  mesh.material = [base, base, top, base, base, base];
}

function partMesh(p: Placed, M: Mats, style: BoardStyle): THREE.Object3D {
  const g = new THREE.Group();
  const { w, d } = p;
  const f = FOOT[p.type];
  const h = f.h;
  switch (p.type) {
    case "mcu":
    case "chip":
    case "soic": {
      const b = box(w, h, d, M.ic);
      topLabel(b, p.label ?? "IC", w, d, M.ic);
      g.add(b);
      // gull-wing leads
      const n = p.type === "soic" ? 4 : Math.max(4, Math.round(w / 0.8));
      const sides = p.type === "soic" ? [-1, 1] : [-1, 1, 2, -2];
      for (const sd of sides) {
        for (let i = 0; i < n; i++) {
          const t = -w / 2 + (i + 0.5) * (w / n);
          const lead = box(0.22, 0.2, 0.6, M.tin);
          if (Math.abs(sd) === 1) lead.position.set(t, 0.1, sd * (d / 2 + 0.25));
          else {
            lead.scale.set(1, 1, 1);
            lead.rotation.y = Math.PI / 2;
            lead.position.set((sd / 2) * (w / 2 + 0.25), 0.1, -d / 2 + (i + 0.5) * (d / n));
          }
          g.add(lead);
        }
      }
      break;
    }
    case "module": {
      const pcb = box(w, 0.8, d, new THREE.MeshStandardMaterial({ color: style.moduleBoard ?? "#20232b", roughness: 0.5 }));
      g.add(pcb);
      const can = box(w - 1.2, h - 0.8, d * 0.68, M.metal);
      can.position.set(0, 0.8 + (h - 0.8) / 2, d * 0.13);
      const lbl = labelTexture(p.label ?? "WROOM", w, d * 0.68, "#3a3d44", "#c9ccd2");
      const top = M.metal.clone();
      top.map = lbl;
      top.color.set("#ffffff");
      can.material = [M.metal, M.metal, top, M.metal, M.metal, M.metal];
      g.add(can);
      // meander antenna
      const ant = box(w - 3, 0.05, d * 0.18, M.gold);
      ant.position.set(0, 0.83, -d / 2 + d * 0.12);
      g.add(ant);
      break;
    }
    case "usb-c":
    case "usb-micro": {
      const shell = new THREE.Mesh(new THREE.CapsuleGeometry(h / 2, w - h, 8, 16), M.metal);
      shell.rotation.z = Math.PI / 2;
      shell.scale.set(1, 1, d / h);
      shell.position.y = h / 2;
      shell.castShadow = true;
      g.add(shell);
      const port = box(w - 1.6, h - 1.2, 0.2, M.plasticDark);
      port.position.set(0, h / 2 - (h - 1.2) / 2, (p.z > 0 ? 1 : -1) * (d / 2 + 0.05));
      g.add(port);
      break;
    }
    case "terminal": {
      const b = box(w, h * 0.7, d, M.terminal);
      g.add(b);
      const pitch = 5.08;
      const n = Math.max(2, Math.round((p.rot ? d : w) / pitch));
      for (let i = 0; i < n; i++) {
        const screw = cyl(1.3, 0.6, M.metal);
        const t = -((n - 1) * pitch) / 2 + i * pitch;
        screw.position.set(p.rot ? 0 : t, h * 0.7 + 0.1, p.rot ? t : 0);
        g.add(screw);
      }
      break;
    }
    case "jst":
    case "header": {
      g.add(box(w, p.type === "jst" ? h : 2.5, d, p.type === "jst" ? M.plastic : M.plasticDark));
      if (p.type === "header") {
        const n = Math.round(Math.max(w, d) / 2.54);
        for (let i = 0; i < n; i++) {
          const pinM = box(0.64, h, 0.64, M.gold);
          const t = -((n - 1) * 2.54) / 2 + i * 2.54;
          pinM.position.set(w >= d ? t : 0, h / 2, w >= d ? 0 : t);
          g.add(pinM);
        }
      }
      break;
    }
    case "antenna":
      g.add(box(w, h, d, M.ceramic));
      break;
    case "sma": {
      const b = box(w, w, w, M.gold);
      g.add(b);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(3.1, 3.1, d, 24), M.gold);
      barrel.rotation.x = Math.PI / 2;
      barrel.position.set(0, w / 2, (p.z > 0 ? 1 : -1) * (d / 2));
      if (p.rot) {
        barrel.rotation.set(0, 0, Math.PI / 2);
        barrel.position.set((p.x > 0 ? 1 : -1) * (d / 2), w / 2, 0);
      }
      g.add(barrel);
      break;
    }
    case "battery": {
      const b = new THREE.Mesh<THREE.BoxGeometry, THREE.Material | THREE.Material[]>(new THREE.BoxGeometry(w, h, d), M.battery);
      b.position.y = h / 2;
      b.castShadow = true;
      const lbl = labelTexture("LiPo 3.7V", w, d, "#e6e8ec", style.battery ?? "#7d8794");
      const top = M.battery.clone();
      top.map = lbl;
      top.color.set("#ffffff");
      b.material = [M.battery, M.battery, top, M.battery, M.battery, M.battery];
      g.add(b);
      break;
    }
    case "coin-cell": {
      g.add(cyl(w / 2, 0.6, M.plasticDark));
      const cell = cyl(w / 2 - 0.6, h - 0.6, M.tin);
      cell.position.y += 0.6;
      g.add(cell);
      break;
    }
    case "relay": {
      const b = box(w, h, d, M.relay);
      topLabel(b, p.label ?? "5VDC 10A", w, d, M.relay, "#e9eef7", style.relay ?? "#1d4fa8");
      g.add(b);
      break;
    }
    case "inductor": {
      const b = box(w, h, d, M.ic);
      g.add(b);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(w * 0.3, 0.5, 12, 32), M.copper);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = h + 0.01;
      g.add(ring);
      break;
    }
    case "electrolytic": {
      g.add(cyl(w / 2, h, M.elcap));
      const top = cyl(w / 2 - 0.2, 0.05, M.tin);
      top.position.y = h + 0.02;
      g.add(top);
      break;
    }
    case "crystal":
      g.add(box(w, h, d, M.metal));
      break;
    case "led":
      g.add(box(w, h, d, M.glow));
      break;
    case "rgb-led": {
      g.add(box(w, h * 0.7, d, M.plastic));
      const lens = cyl(w * 0.35, h * 0.32, M.glow);
      lens.position.y += h * 0.7;
      g.add(lens);
      break;
    }
    case "oled":
    case "lcd": {
      const frame = box(w, h, d, M.plasticDark);
      g.add(frame);
      const screenTex = (() => {
        const c = document.createElement("canvas");
        c.width = 512;
        c.height = Math.round((512 * d) / w);
        const x = c.getContext("2d")!;
        x.fillStyle = "#050608";
        x.fillRect(0, 0, c.width, c.height);
        x.fillStyle = style.glow ?? "#00e6c0";
        x.font = `700 ${c.height * 0.22}px ui-sans-serif, system-ui`;
        x.fillText(style.screenText ?? "READY", c.width * 0.08, c.height * 0.42);
        x.globalAlpha = 0.6;
        x.font = `500 ${c.height * 0.12}px ui-monospace, Menlo`;
        x.fillText(style.screenSub ?? "BLE ● 98%", c.width * 0.08, c.height * 0.72);
        const t = new THREE.CanvasTexture(x.canvas);
        t.colorSpace = THREE.SRGBColorSpace;
        return t;
      })();
      const scr = new THREE.Mesh(
        new THREE.PlaneGeometry(w * 0.88, d * 0.8),
        new THREE.MeshStandardMaterial({ map: screenTex, emissive: "#ffffff", emissiveMap: screenTex, emissiveIntensity: 1.1, roughness: 0.15 }),
      );
      scr.rotation.x = -Math.PI / 2;
      scr.position.y = h + 0.02;
      g.add(scr);
      break;
    }
    case "button": {
      g.add(box(w, h * 0.6, d, M.metal));
      const cap = cyl(w * 0.28, h * 0.4, M.plasticDark);
      cap.position.y += h * 0.6;
      g.add(cap);
      break;
    }
    case "switch":
      g.add(box(w, h, d, M.metal));
      break;
    case "sensor":
    case "mic":
      g.add(box(w, h, d, p.type === "mic" ? M.metal : M.ceramic));
      break;
    case "motor":
    case "buzzer":
    case "speaker":
      g.add(cyl(w / 2, h, p.type === "motor" ? M.tin : M.plasticDark));
      break;
    case "coil": {
      for (let i = 0; i < 9; i++) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(w / 2 - 1 - i * 1.8, 0.55, 8, 64), M.copper);
        ring.rotation.x = Math.PI / 2;
        ring.position.y = 0.6;
        ring.castShadow = true;
        g.add(ring);
      }
      const ferrite = cyl(w / 2, 0.4, M.plasticDark, 64);
      g.add(ferrite);
      break;
    }
    case "mosfet":
    case "fuse":
      g.add(box(w, h, d, p.type === "fuse" ? M.ceramic : M.ic));
      break;
    case "transformer": {
      g.add(box(w, h, d, M.ic));
      const core = box(w * 0.7, h * 0.3, d + 0.4, M.copper);
      core.position.y = h * 0.55;
      g.add(core);
      break;
    }
    case "sim":
      g.add(box(w, h, d, M.metal));
      break;
    case "gps": {
      const b = box(w, h, d, M.ceramic);
      g.add(b);
      const patch = box(w * 0.7, 0.1, d * 0.7, M.tin);
      patch.position.y = h + 0.05;
      g.add(patch);
      break;
    }
    case "camera": {
      g.add(box(w, h * 0.6, d, M.plasticDark));
      const lens = cyl(w * 0.32, h * 0.4, M.glass);
      lens.position.y += h * 0.6;
      g.add(lens);
      break;
    }
  }
  if (p.rot && !["usb-c", "usb-micro", "terminal", "sma", "switch"].includes(p.type)) g.rotation.y = Math.PI / 2;
  if (p.rot && ["usb-c", "usb-micro", "switch"].includes(p.type)) g.rotation.y = Math.PI / 2;
  g.position.set(p.x, 0, p.z);
  return g;
}

/** Build the full board group. Returns it with its bounding radius for framing. */
export function buildBoard(spec: BoardSpec, style: BoardStyle) {
  const { placed, passives, rand } = layout(spec);
  const M = materials(style);
  const root = new THREE.Group();

  const shape = outline(spec);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 1.6, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 1, curveSegments: 48 });
  geo.rotateX(Math.PI / 2); // extrude down from y=0
  geo.translate(0, 0, 0);
  // planar UVs for the top face
  const pos = geo.attributes.position;
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = (pos.getX(i) + spec.w / 2) / spec.w;
    uv[i * 2 + 1] = 1 - (pos.getZ(i) + spec.h / 2) / spec.h;
  }
  geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  const tex = boardTexture(spec, style, placed, passives, rand);
  const top = new THREE.MeshPhysicalMaterial({ map: tex, roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.35 });
  const edge = new THREE.MeshStandardMaterial({ color: style.edge ?? "#3b3a30", roughness: 0.8 });
  const board = new THREE.Mesh(geo, [top, edge]);
  board.receiveShadow = true;
  board.castShadow = true;
  root.add(board);

  for (const p of placed) root.add(partMesh(p, M, style));

  // passives as an instanced mesh: one draw call for ~90 parts
  const geoP = new THREE.BoxGeometry(1, 1, 1);
  geoP.translate(0, 0.5, 0);
  const rs = passives.filter((p) => p.kind === "r");
  const cs = passives.filter((p) => p.kind === "c");
  for (const [arr, mat] of [
    [rs, M.resistor],
    [cs, M.cap],
  ] as const) {
    const inst = new THREE.InstancedMesh(geoP, mat, Math.max(1, arr.length));
    const m = new THREE.Matrix4();
    arr.forEach((p, i) => {
      m.compose(new THREE.Vector3(p.x, 0, p.z), new THREE.Quaternion(), new THREE.Vector3(p.w * 0.7, Math.min(p.w, p.d) * 0.6, p.d));
      inst.setMatrixAt(i, m);
    });
    inst.count = arr.length;
    inst.castShadow = true;
    root.add(inst);
    // tinned end caps
    const ends = new THREE.InstancedMesh(geoP, M.tin, Math.max(1, arr.length * 2));
    arr.forEach((p, i) => {
      const alongX = p.w >= p.d;
      const len = alongX ? p.w : p.d;
      for (const s of [-1, 1]) {
        m.compose(
          new THREE.Vector3(p.x + (alongX ? (s * len) / 2 * 0.85 : 0), 0, p.z + (alongX ? 0 : (s * len) / 2 * 0.85)),
          new THREE.Quaternion(),
          new THREE.Vector3(alongX ? len * 0.18 : p.w * 1.02, Math.min(p.w, p.d) * 0.62, alongX ? p.d * 1.02 : len * 0.18),
        );
        ends.setMatrixAt(i * 2 + (s > 0 ? 1 : 0), m);
      }
    });
    ends.count = arr.length * 2;
    root.add(ends);
  }

  const radius = Math.hypot(spec.w, spec.h) / 2;
  return { root, radius, placed, style };
}

export { FOOT };

/**
 * Product enclosure derived from the board: the board outline grown by a
 * clearance + wall becomes a tray (floor + walls) and a lid. Height follows the
 * tallest part on the board. Lid gets a dark window over any display and a
 * light pipe over the first LED, so each product's shell matches its board.
 *
 *   tray: floor 1.5 mm + walls 2 mm, inner depth = standoff + board + tallest part + 1 mm
 *   lid:  2 mm slab, sits on the walls; window/light pipe cut-ins on top
 */
export function buildShell(spec: BoardSpec, style: BoardStyle, placed: Placed[]) {
  const clear = 1.2;
  const wall = Math.max(1.6, Math.min(3, Math.min(spec.w, spec.h) * 0.08));
  const tallest = Math.max(2, ...placed.map((p) => Math.min(FOOT[p.type].h, 16)));
  const standoff = 1.5;
  const inner = standoff + 1.6 + tallest + 1;
  const floor = 1.5;
  const lidT = 2;

  const shellColor = style.shell ?? "#e8e6e1";
  const mat = new THREE.MeshPhysicalMaterial({ color: shellColor, roughness: 0.55, clearcoat: 0.25, clearcoatRoughness: 0.6 });
  const matInner = new THREE.MeshStandardMaterial({ color: new THREE.Color(shellColor).multiplyScalar(0.82), roughness: 0.8 });
  const ext = (shape: THREE.Shape, depth: number, bevel = 0.6) => {
    const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3, curveSegments: 64 });
    g.rotateX(-Math.PI / 2); // extrude upward
    return g;
  };

  // tray: floor + wall ring
  const tray = new THREE.Group();
  const floorMesh = new THREE.Mesh(ext(outline(spec, clear + wall, false), floor, 0.5), mat);
  floorMesh.castShadow = floorMesh.receiveShadow = true;
  tray.add(floorMesh);
  const ring = outline(spec, clear + wall, false);
  ring.holes.push(outline(spec, clear, false));
  const walls = new THREE.Mesh(ext(ring, inner, 0.5), [mat, matInner]);
  walls.position.y = floor;
  walls.castShadow = walls.receiveShadow = true;
  tray.add(walls);
  // screw bosses at the board's mounting holes
  if ((spec.shape === "rect" || spec.shape === "rounded") && spec.w > 35 && spec.h > 30) {
    for (const [x, z] of [
      [-spec.w / 2 + 3.5, -spec.h / 2 + 3.5],
      [spec.w / 2 - 3.5, -spec.h / 2 + 3.5],
      [-spec.w / 2 + 3.5, spec.h / 2 - 3.5],
      [spec.w / 2 - 3.5, spec.h / 2 - 3.5],
    ]) {
      const boss = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.9, standoff, 24), matInner);
      boss.position.set(x, floor + standoff / 2, z);
      tray.add(boss);
    }
  }

  // lid
  const lid = new THREE.Group();
  const lidMesh = new THREE.Mesh(ext(outline(spec, clear + wall, false), lidT, 0.8), mat);
  lidMesh.castShadow = lidMesh.receiveShadow = true;
  lid.add(lidMesh);
  const top = lidT + 0.8;
  const screen = placed.find((p) => p.type === "oled" || p.type === "lcd");
  if (screen) {
    const win = new THREE.Mesh(
      new THREE.BoxGeometry(screen.w * 0.92, 0.3, screen.d * 0.86),
      new THREE.MeshPhysicalMaterial({ color: "#07080b", roughness: 0.05, clearcoat: 1, metalness: 0.2 }),
    );
    win.position.set(screen.x, top, screen.z);
    lid.add(win);
  }
  const led = placed.find((p) => p.type === "led" || p.type === "rgb-led");
  if (led) {
    const pipe = new THREE.Mesh(
      new THREE.CylinderGeometry(1.1, 1.1, 0.4, 24),
      new THREE.MeshStandardMaterial({ color: style.glow ?? "#00e6c0", emissive: style.glow ?? "#00e6c0", emissiveIntensity: 2 }),
    );
    pipe.position.set(led.x, top, led.z);
    lid.add(pipe);
  }
  const btn = placed.find((p) => p.type === "button");
  if (btn) {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 0.8, 32), matInner);
    cap.position.set(btn.x, top + 0.2, btn.z);
    lid.add(cap);
  }

  return {
    tray,
    lid,
    /** y of the board's top face when assembled (board sits on standoffs) */
    boardY: floor + standoff + 1.6,
    /** y of the lid's underside when assembled */
    lidY: floor + inner,
    height: floor + inner + lidT,
    radius: Math.hypot(spec.w + 2 * (clear + wall), spec.h + 2 * (clear + wall)) / 2,
  };
}

export type { Placed };
