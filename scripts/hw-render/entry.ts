// Browser entry for offline renders: window.__job = { spec, style, view, w, h }
import { createStage, type View, type Mode } from "../../src/lib/board3d/scene";
import type { BoardSpec, BoardStyle } from "../../src/lib/board3d/types";

declare global {
  interface Window { __job: { spec: BoardSpec; style: BoardStyle; view: View; mode?: Mode; w: number; h: number; pr?: number }; __done?: boolean; __err?: string }
}
try {
  const j = window.__job;
  document.body.style.background = `radial-gradient(120% 90% at 30% 20%, ${j.style.bg[0]}, ${j.style.bg[1]})`;
  const c = document.getElementById("c") as HTMLCanvasElement;
  c.style.width = j.w + "px";
  c.style.height = j.h + "px";
  const st = createStage(c, j.spec, j.style, { view: j.view, mode: j.mode ?? "board", width: j.w, height: j.h, pixelRatio: j.pr ?? 2, tiltBoard: j.view === "hero" && (j.mode ?? "board") === "board" });
  st.render();
  requestAnimationFrame(() => { st.render(); window.__done = true; });
} catch (e) {
  window.__err = String((e as Error)?.stack ?? e);
}
