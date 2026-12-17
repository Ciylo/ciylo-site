/**
 * Stage for a procedural board: renderer, studio lighting, soft ground shadow,
 * camera framing. Used by the offline WebP renderer (scripts/hw-render) and the
 * live <Board3D> viewer on case-study pages.
 */
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { buildBoard } from "./build";
import type { BoardSpec, BoardStyle } from "./types";

export type View = "hero" | "top" | "detail" | "side";

const VIEWS: Record<View, { yaw: number; pitch: number; dist: number; lookOffset?: [number, number] }> = {
  hero: { yaw: -0.62, pitch: 0.72, dist: 1.25 },
  top: { yaw: 0.0, pitch: 1.38, dist: 1.2 },
  detail: { yaw: 0.85, pitch: 0.42, dist: 0.8, lookOffset: [0.12, -0.05] },
  side: { yaw: 2.4, pitch: 0.3, dist: 1.15 },
};

export function createStage(
  canvas: HTMLCanvasElement,
  spec: BoardSpec,
  style: BoardStyle,
  opts: { view?: View; pixelRatio?: number; width: number; height: number; tiltBoard?: boolean },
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

  const { root, radius } = buildBoard(spec, style);
  const holder = new THREE.Group();
  holder.add(root);
  holder.position.y = 2;
  if (opts.tiltBoard) holder.rotation.set(-0.08, 0.35, 0.05);
  scene.add(holder);

  // key light with soft shadow
  const key = new THREE.DirectionalLight("#ffffff", 2.4);
  key.position.set(-radius * 1.2, radius * 2.2, radius * 0.9);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.radius = 6;
  key.shadow.bias = -0.0004;
  const sc = key.shadow.camera;
  sc.left = sc.bottom = -radius * 1.6;
  sc.right = sc.top = radius * 1.6;
  sc.near = 1;
  sc.far = radius * 6;
  scene.add(key);
  // coloured rim from behind: each project's signature colour
  const rim = new THREE.DirectionalLight(style.rim, 1.3);
  rim.position.set(radius * 1.5, radius * 0.8, -radius * 1.8);
  scene.add(rim);
  scene.add(new THREE.HemisphereLight("#ffffff", "#202028", 0.5));

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(radius * 12, radius * 12), new THREE.ShadowMaterial({ opacity: 0.32 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const camera = new THREE.PerspectiveCamera(30, opts.width / opts.height, 0.5, radius * 40);
  const frame = (view: View) => {
    const v = VIEWS[view];
    const aspect = opts.width / opts.height;
    const fit = (radius * v.dist * 2.1) / Math.tan((camera.fov * Math.PI) / 360) / Math.min(1.6, Math.max(0.9, aspect));
    const d = fit / 2;
    camera.position.set(Math.sin(v.yaw) * Math.cos(v.pitch) * d, Math.sin(v.pitch) * d + 2, Math.cos(v.yaw) * Math.cos(v.pitch) * d);
    const lo = v.lookOffset ?? [0, 0];
    camera.lookAt(lo[0] * radius, 2, lo[1] * radius);
  };
  frame(opts.view ?? "hero");

  const render = () => renderer.render(scene, camera);
  const resize = (w: number, h: number) => {
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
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
  return { renderer, scene, camera, holder, render, resize, dispose, frame, radius };
}
