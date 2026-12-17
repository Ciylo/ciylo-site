"use client";

import { useEffect, useRef, useState } from "react";
import { Img } from "@/components/ui/Img";
import { hwStyle } from "@/data/hardware-style";
import type { BoardSpec } from "@/lib/board3d/types";
import { cn } from "@/lib/cn";

/**
 * Live, draggable 3D model of a project's board.
 *
 * Shows the pre-rendered top view first (no JS cost), then loads three.js only
 * when the viewer scrolls into view (~150 KB gzip, fetched once and shared).
 * The model is built from the same seeded spec as the WebP renders, so the
 * poster and the live board match. Rendering stops when off screen.
 */
export function Board3D({ spec, code, poster, name }: { spec: BoardSpec; code: string; poster: string; name: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);
  const [failed, setFailed] = useState(false);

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
        const st = createStage(cv, spec, hwStyle[code], {
          view: "hero",
          width: rect.width,
          height: rect.height,
          pixelRatio: Math.min(window.devicePixelRatio, 2),
        });
        const controls = new OrbitControls(st.camera, cv);
        controls.target.set(0, 2, 0);
        controls.enableZoom = false;
        controls.enablePan = false;
        controls.enableDamping = true;
        controls.minPolarAngle = 0.15;
        controls.maxPolarAngle = 1.35;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        controls.autoRotate = !reduce;
        controls.autoRotateSpeed = 0.9;
        controls.update();

        let raf = 0;
        const loop = () => {
          raf = requestAnimationFrame(loop);
          if (!visible) return;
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
    <div
      ref={wrap}
      className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px]"
      style={{ background: `radial-gradient(120% 90% at 30% 20%, ${bg[0]}, ${bg[1]})` }}
    >
      <Img
        src={poster}
        alt={`${name}: 3D model of the main circuit board`}
        sizes="(min-width: 1024px) 640px, 100vw"
        className={cn("absolute inset-0 h-full w-full object-cover transition-opacity duration-500", live && "opacity-0")}
      />
      <canvas
        ref={canvas}
        aria-label={`Interactive 3D model of the ${name} board. Drag to rotate.`}
        className={cn("absolute inset-0 h-full w-full cursor-grab touch-pan-y active:cursor-grabbing", !live && "opacity-0")}
      />
      {!failed && (
        <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-black/45 px-3 py-1 font-mono text-[11px] tracking-wide text-white/85 uppercase">
          {live ? "Drag to rotate" : "Loading 3D model"}
        </span>
      )}
    </div>
  );
}
