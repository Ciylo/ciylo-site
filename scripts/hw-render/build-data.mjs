// Builds src/data/hardware.json from the case-study content JSON (one file per
// project code) and writes the job lists for the 3D renderer and the image
// recolouring script.
//
// Usage: node scripts/hw-render/build-data.mjs [contentDir=content/hardware] [jobsDir=.hw-jobs]
//   then: node scripts/hw-render/render.mjs <jobsDir>/render.json
//         ~/.venvs/default/bin/python scripts/hw-render/treat_images.py <jobsDir>/images.json
import { readFileSync, readdirSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { hwStyle } from "../../src/data/hardware-style.ts";

const [contentDir = "content/hardware", jobsDir = ".hw-jobs"] = process.argv.slice(2);
mkdirSync(jobsDir, { recursive: true });

const PORT = "port";
const folders = Object.fromEntries(
  ["1 - Completed Projects", "2 - Engineered Proposals (Feasibility Studies)"].flatMap((d) =>
    readdirSync(join(PORT, d)).filter((f) => /^[PD]\d\d /.test(f)).map((f) => [f.slice(0, 3), join(PORT, d, f, "Images")]),
  ),
);

// Shown first on the home page and at the top of /work
const FEATURED = ["P14", "P02", "D14"];
const ORDER = ["P14", "P01", "P02", "D14", "P05", "D12", "P11", "D04", "P07", "D11", "P06", "D15", "P10", "D07", "P04", "D09", "P08", "D01", "P13", "D03", "P09", "D10", "P03", "D02", "D05", "D06", "D08", "D13"];

// Photos too dark to cut out cleanly (black parts touch the black backdrop): recolour in place
const NOCUT = ["10 Smart home relay controller PCB.png"];

const kindOf = (f) => {
  if (/\bapp\b/i.test(f)) return "screen";
  if (/\(3D\)|render|isometric|exploded|annotated view/i.test(f)) return "render";
  if (/PCB/.test(f)) return "pcb";
  if (/dimension|drawing|top view|BOM|sequence/i.test(f)) return "drawing";
  return "render";
};

const TECH = [
  ["ESP32", /ESP32/i],
  ["STM32", /STM32/i],
  ["Nordic nRF", /nRF5/i],
  ["AVR / ATmega", /ATmega/i],
  ["BLE", /\bBLE\b|Bluetooth/i],
  ["Wi-Fi", /Wi-?Fi/i],
  ["LoRa", /LoRa/i],
  ["Zigbee", /Zigbee/i],
  ["Cellular LTE-M", /LTE|cellular|NB-IoT/i],
  ["GNSS", /GNSS|GPS/i],
  ["RFID", /RFID/i],
  ["Wireless charging", /wireless charg|Qi\b|inductive/i],
  ["Motor control", /motor|stepper|pump/i],
  ["Battery & BMS", /BMS|battery management|fuel gauge|charger IC|MPPT|cell balancing/i],
];

const out = [];
const render = [];
const images = [];
const files = readdirSync(contentDir).filter((f) => f.endsWith(".json"));
for (const code of ORDER) {
  const f = files.find((x) => x.startsWith(code));
  if (!f) {
    console.warn("missing content for", code);
    continue;
  }
  const c = JSON.parse(readFileSync(join(contentDir, f), "utf8"));
  const style = hwStyle[code];
  const dir = `public/images/work/${c.slug}`;
  const spec = { ...c.board, seed: c.slug };
  for (const [name, view, w, h, mode] of [
    ["cover", "hero", 1400, 880, "board"],
    ["board-top", "top", 1200, 900, "board"],
    ["board-detail", "detail", 1200, 900, "board"],
    ["product", "product", 1200, 900, "assembled"],
    ["exploded", "product", 1200, 900, "exploded"],
  ])
    render.push({ out: `${dir}/${name}.webp`, spec, style, view, w, h, mode });

  const gallery = [];
  (c.gallery ?? []).forEach((g, i) => {
    const src = join(folders[code], g.file);
    if (!existsSync(src)) return console.warn("missing image", src);
    const kind = kindOf(g.file);
    const name = `g${String(i + 1).padStart(2, "0")}`;
    images.push({ src, out: `${dir}/${name}.webp`, kind, nocut: NOCUT.includes(g.file) || undefined, mask: style.mask, bg: style.bg, rim: style.rim, paper: blueprintPaper(style.mask) });
    gallery.push({ src: `/images/work/${c.slug}/${name}.webp`, title: g.title, desc: g.desc, kind });
  });

  const text = [c.stack.join(" "), c.specs.map((s) => s.value).join(" "), c.approach, c.board.parts.map((p) => p.label).join(" ")].join(" ");
  const tech = TECH.filter(([, re]) => re.test(text)).map(([t]) => t);
  out.push({ ...c, code, gallery, tech, featured: FEATURED.includes(code) || undefined });
}

// Blueprint paper: a very dark version of the mask colour
function blueprintPaper(hex) {
  const n = parseInt(hex.slice(1), 16);
  const k = 0.22;
  const ch = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v * k + 8));
  return "#" + ch.map((v) => v.toString(16).padStart(2, "0")).join("");
}

writeFileSync("src/data/hardware.json", JSON.stringify(out, null, 1) + "\n");
writeFileSync(join(jobsDir, "render.json"), JSON.stringify(render));
writeFileSync(join(jobsDir, "images.json"), JSON.stringify(images));
console.log(`hardware.json: ${out.length} projects · ${render.length} renders · ${images.length} images`);
