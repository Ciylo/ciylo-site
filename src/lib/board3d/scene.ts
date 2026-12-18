/**
 * Stage for a procedural board: renderer, studio lighting, soft ground shadow,
 * camera framing. Used by the offline WebP renderer (scripts/hw-render) and the
 * live <Board3D> viewer on case-study pages.
 *
 * Modes:
 *   board      the bare PCB (covers)
 *   assembled  PCB inside its enclosure, lid on
 *   exploded   tray, PCB and lid pulled apart vertically (setExplode(t), t in 0..1)
 */
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { buildBoard, buildShell } from "./build";
import type { BoardSpec, BoardStyle } from "./types";

export type View = "hero" | "top" | "detail" | "side" | "product";
export type Mode = "board" | "assembled" | "exploded";

const VIEWS: Record<View, { yaw: number; pitch: number; dist: number; lookOffset?: [number, number] }> = {
  hero: { yaw: -0.62, pitch: 0.72, dist: 1.25 },
  top: { yaw: 0.0, pitch: 1.38, dist: 1.2 },
  detail: { yaw: 0.85, pitch: 0.42, dist: 0.8, lookOffset: [0.12, -0.05] },
  side: { yaw: 2.4, pitch: 0.3, dist: 1.15 },
  product: { yaw: -0.7, pitch: 0.5, dist: 1.6 },
};

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function createStage(
  canvas: HTMLCanvasElement,
  spec: BoardSpec,
  style: BoardStyle,
  opts: { view?: View; mode?: Mode; pixelRatio?: number; width: number; height: number; tiltBoard?: boolean },
) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(opts.pixelRatio ?? 1);
  renderer.setSize(opts.width, opts.height, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.9;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;

  const { root, radius: boardR, placed } = buildBoard(spec, style);
  const shell = buildShell(spec, style, placed);
  const holder = new THREE.Group();
  scene.add(holder);
  holder.add(root, shell.tray, shell.lid);

  // exploded offsets scale with the product so small and large items read the same
  const H = shell.height;
  const boardLift = H * 0.9 + shell.radius * 0.18;
  const lidLift = H * 2.1 + shell.radius * 0.5;
  let mode: Mode = opts.mode ?? "board";
  let explode = mode === "exploded" ? 1 : 0;

  const place = () => {
    if (mode === "board") {
      shell.tray.visible = shell.lid.visible = false;
      root.position.set(0, 2, 0);
      const t = opts.tiltBoard;
      holder.rotation.set(t ? -0.08 : 0, t ? 0.35 : 0, t ? 0.05 : 0);
      return;
    }
    shell.tray.visible = shell.lid.visible = true;
    holder.rotation.set(0, 0, 0);
    const e = ease(explode);
    root.position.set(0, shell.boardY + boardLift * e, 0);
    shell.lid.position.set(0, shell.lidY + lidLift * e, 0);
  };
  place();

  const radius = Math.max(boardR, shell.radius);

  // key light with soft shadow
  const key = new THREE.DirectionalLight("#ffffff", 2.4);
  key.position.set(-radius * 1.2, radius * 2.4, radius * 0.9);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.radius = 6;
  key.shadow.bias = -0.0004;
  const sc = key.shadow.camera;
  sc.left = sc.bottom = -radius * 1.8;
  sc.right = sc.top = radius * 1.8;
  sc.near = 1;
  sc.far = radius * 8 + lidLift * 2;
  scene.add(key);
  // coloured rim from behind: each project's signature colour
  const rim = new THREE.DirectionalLight(style.rim, 1.3);
  rim.position.set(radius * 1.5, radius * 0.8, -radius * 1.8);
  scene.add(rim);
  scene.add(new THREE.HemisphereLight("#ffffff", "#202028", 0.5));

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(radius * 14, radius * 14), new THREE.ShadowMaterial({ opacity: 0.3 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const camera = new THREE.PerspectiveCamera(30, opts.width / opts.height, 0.5, radius * 60);
  const target = new THREE.Vector3();
  /** Frame the camera. For the exploded stack, frame the fully exploded height so the camera doesn't jump while animating. */
  const frame = (view: View) => {
    const v = VIEWS[view] ?? VIEWS.hero;
    const aspect = camera.aspect;
    const r = mode === "board" ? boardR : shell.radius;
    const top = mode === "board" ? 4 : mode === "exploded" ? shell.lidY + lidLift + 3 : shell.height + 1;
    const extent = Math.max(r, top * 0.62);
    const fit = (extent * v.dist * 2.1) / Math.tan((camera.fov * Math.PI) / 360) / Math.min(1.6, Math.max(0.9, aspect));
    const d = fit / 2;
    const ty = mode === "board" ? 2 : top * 0.45;
    camera.position.set(Math.sin(v.yaw) * Math.cos(v.pitch) * d, Math.sin(v.pitch) * d + ty, Math.cos(v.yaw) * Math.cos(v.pitch) * d);
    const lo = v.lookOffset ?? [0, 0];
    target.set(lo[0] * r, ty, lo[1] * r);
    camera.lookAt(target);
  };
  frame(opts.view ?? "hero");

  const render = () => renderer.render(scene, camera);
  const resize = (w: number, h: number) => {
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  /** Switch mode without rebuilding (live viewer). */
  const setMode = (m: Mode) => {
    mode = m;
    if (m === "assembled") explode = 0;
    place();
  };
  /** 0 = assembled, 1 = fully exploded */
  const setExplode = (t: number) => {
    explode = Math.min(1, Math.max(0, t));
    place();
  };
  const dispose = () => {
    scene.traverse((o) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose?.();
      const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : [];
      mats.forEach((mt) => {
        (mt as THREE.MeshStandardMaterial).map?.dispose();
        mt.dispose();
      });
    });
    pmrem.dispose();
    renderer.dispose();
  };
  return { renderer, scene, camera, target, holder, render, resize, dispose, frame, setMode, setExplode, radius };
}
