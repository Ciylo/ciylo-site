"use client";

import { useEffect, useRef, useState } from "react";
import { Img } from "@/components/ui/Img";
import { hwStyle } from "@/data/hardware-style";
import type { BoardSpec } from "@/lib/board3d/types";
import type { Mode } from "@/lib/board3d/scene";
import { cn } from "@/lib/cn";

const MODES: { id: Mode; label: string }[] = [
  { id: "assembled", label: "Assembled" },
  { id: "exploded", label: "Exploded" },
  { id: "board", label: "Board" },
];

type Stage = ReturnType<typeof import("@/lib/board3d/scene").createStage>;

/**
 * Live, draggable 3D model of a product: its enclosure, the board inside, and
 * an exploded view that pulls the case apart.
 *
 * Shows the pre-rendered exploded view first (no JS cost), then loads three.js
 * only when the viewer scrolls into view (~150 KB gzip, fetched once). The
 * model is built from the same seeded spec as the WebP renders, so poster and
 * live model match. On first view it assembles, then explodes once (skipped for
 * reduced motion). Rendering pauses when off screen.
 */
export function Board3D({ spec, code, poster, name }: { spec: BoardSpec; code: string; poster: string; name: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<Stage | null>(null);
  const anim = useRef<{ from: number; to: number; t0: number } | null>(null);
  const explodeNow = useRef(1);
  const [live, setLive] = useState(false);
  const [failed, setFailed] = useState(false);
  const [mode, setModeState] = useState<Mode>("exploded");

  const setMode = (m: Mode) => {
    const st = stage.current;
    setModeState(m);
    if (!st) return;
    if (m === "board") {
      st.setMode("board");
      st.frame("hero");
      return;
    }
    // assembled <-> exploded animate; framing uses the exploded height so the camera holds still
    st.setMode("exploded");
    st.frame("product");
    // t0 = -1: the render loop stamps the start time on its next frame
    anim.current = { from: explodeNow.current, to: m === "exploded" ? 1 : 0, t0: -1 };
  };

  useEffect(() => {
    const el = wrap.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    let visible = false;

    const start = async () => {
      try {
        const [{ createStage }, { OrbitControls }] = await Promise.all([
          import("@/lib/board3d/scene"),
          import("three/examples/jsm/controls/OrbitControls.js"),
        ]);
        if (disposed) return;
        const rect = el.getBoundingClientRect();
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const st = createStage(cv, spec, hwStyle[code], {
          view: "product",
          mode: "exploded",
          width: rect.width,
          height: rect.height,
          pixelRatio: Math.min(window.devicePixelRatio, 2),
        });
        stage.current = st;
        const controls = new OrbitControls(st.camera, cv);
        controls.target.copy(st.target);
        controls.enableZoom = false;
        controls.enablePan = false;
        controls.enableDamping = true;
        controls.minPolarAngle = 0.15;
        controls.maxPolarAngle = 1.4;
        controls.autoRotate = !reduce;
        controls.autoRotateSpeed = 0.7;
        controls.update();

        // intro: start assembled, explode once
        if (!reduce) {
          explodeNow.current = 0;
          st.setExplode(0);
          anim.current = { from: 0, to: 1, t0: performance.now() + 500 };
        }

        let raf = 0;
        let lastTarget = st.target.clone();
        const loop = () => {
          raf = requestAnimationFrame(loop);
          if (!visible) return;
          const a = anim.current;
          if (a) {
            if (a.t0 < 0) a.t0 = performance.now();
            const t = Math.min(1, Math.max(0, (performance.now() - a.t0) / 1100));
            explodeNow.current = a.from + (a.to - a.from) * t;
            st.setExplode(explodeNow.current);
            if (t >= 1) anim.current = null;
          }
          if (!st.target.equals(lastTarget)) {
            controls.target.copy(st.target);
            lastTarget = st.target.clone();
          }
          controls.update();
          st.render();
        };
        loop();
        const ro = new ResizeObserver(([e]) => st.resize(e.contentRect.width, e.contentRect.height));
        ro.observe(el);
        setLive(true);
        cleanup = () => {
          cancelAnimationFrame(raf);
          ro.disconnect();
          controls.dispose();
          st.dispose();
          stage.current = null;
        };
      } catch {
        setFailed(true);
      }
    };

    let started = false;
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible && !started) {
          started = true;
          start();
        }
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => {
      disposed = true;
      io.disconnect();
      cleanup?.();
    };
  }, [spec, code]);

  const bg = hwStyle[code]?.bg ?? ["#1e1d23", "#0b0a0d"];
  return (
    <div className="flex flex-col gap-3">
      <div
        ref={wrap}
        className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px]"
        style={{ background: `radial-gradient(120% 90% at 30% 20%, ${bg[0]}, ${bg[1]})` }}
      >
        <Img
          src={poster}
          alt={`${name}: exploded view of the enclosure and circuit board`}
          sizes="(min-width: 1024px) 640px, 100vw"
          className={cn("absolute inset-0 h-full w-full object-cover transition-opacity duration-500", live && "opacity-0")}
        />
        <canvas
          ref={canvas}
          aria-label={`Interactive 3D model of the ${name}. Drag to rotate.`}
          className={cn("absolute inset-0 h-full w-full cursor-grab touch-pan-y active:cursor-grabbing", !live && "opacity-0")}
        />
        {!failed && (
          <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-black/45 px-3 py-1 font-mono text-[11px] tracking-wide text-white/85 uppercase">
            {live ? "Drag to rotate" : "Loading 3D model"}
          </span>
        )}
      </div>
      <div className="inline-flex self-start rounded-full border border-ink-150 bg-ink-50 p-1" role="group" aria-label="3D view">
        {MODES.map((m) => (
          <button
            key={m.id}
            onClick={() => setMode(m.id)}
            aria-pressed={mode === m.id}
            disabled={!live}
            className={cn(
              "rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors disabled:opacity-50",
              mode === m.id ? "bg-ink-900 text-white" : "text-ink-600 hover:text-ink-900",
            )}
          >
            {m.label}
          </button>
        ))}
      </div>
    </div>
  );
}
