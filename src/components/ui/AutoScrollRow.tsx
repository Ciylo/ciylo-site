"use client";

import { useEffect, useRef, type HTMLAttributes } from "react";

const STEP_MS = 2500; // pause on each card
const SLIDE_MS = 500; // the slide itself

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * Horizontal scroller that advances one card every 2.5 s with a 0.5 s eased slide,
 * then slides back to the start. Stays fully swipeable; pauses on hover, focus,
 * touch, while off screen and under reduced motion.
 */
export function AutoScrollRow({ children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let paused = false;
    let visible = false;
    let raf = 0;
    let resumeAt = 0;

    const slideTo = (to: number) => {
      const from = el.scrollLeft;
      const t0 = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - t0) / SLIDE_MS);
        el.scrollLeft = from + (to - from) * ease(t);
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const step = () => {
      if (paused || !visible || document.hidden || Date.now() < resumeAt) return;
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;
      const first = el.firstElementChild as HTMLElement | null;
      const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
      const card = (first?.offsetWidth ?? 0) + gap;
      // Snap to the next card boundary; at the end, go back to the start
      const next = el.scrollLeft >= max - 2 ? 0 : Math.min(max, (Math.floor(el.scrollLeft / card + 0.01) + 1) * card);
      slideTo(next);
    };

    const id = setInterval(step, STEP_MS);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.5 });
    io.observe(el);

    const pause = () => (paused = true);
    const resume = () => (paused = false);
    // After a manual swipe, leave the row alone for a while
    const touched = () => {
      cancelAnimationFrame(raf);
      resumeAt = Date.now() + 6000;
    };
    el.addEventListener("mouseenter", pause);
    el.addEventListener("mouseleave", resume);
    el.addEventListener("focusin", pause);
    el.addEventListener("focusout", resume);
    el.addEventListener("pointerdown", touched);
    el.addEventListener("wheel", touched, { passive: true });

    return () => {
      clearInterval(id);
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("mouseenter", pause);
      el.removeEventListener("mouseleave", resume);
      el.removeEventListener("focusin", pause);
      el.removeEventListener("focusout", resume);
      el.removeEventListener("pointerdown", touched);
      el.removeEventListener("wheel", touched);
    };
  }, []);

  return (
    <div ref={ref} {...rest}>
      {children}
    </div>
  );
}
