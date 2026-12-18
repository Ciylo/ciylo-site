"use client";

import { useEffect, useRef } from "react";
import { Img } from "@/components/ui/Img";
import type { Ciylotron } from "@/data/team";

const SPEED = 40; // px per second while drifting

/**
 * Performers & Employees of the Month as one drifting, looping row.
 * Drag with the mouse, swipe on touch or scroll with a trackpad; it pauses on
 * hover and while dragging, then carries on. Reduced motion: no drift.
 */
export function HonourRow({ people }: { people: Ciylotron[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    let hover = false;
    let dragging = false;
    let resumeAt = 0;
    let visible = false;
    let last = performance.now();
    let pos = el.scrollLeft; // fractional position, scrollLeft rounds
    let raf = 0;

    // The list is rendered twice; wrap by one copy's width so it loops seamlessly
    const half = () => el.scrollWidth / 2;
    const wrap = () => {
      const h = half();
      if (el.scrollLeft >= h) el.scrollLeft -= h;
      else if (el.scrollLeft <= 0) el.scrollLeft += h;
    };

    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      if (!reduce && visible && !hover && !dragging && now >= resumeAt && !document.hidden) {
        pos += (SPEED * dt) / 1000;
        if (pos >= half()) pos -= half();
        el.scrollLeft = pos;
      } else {
        pos = el.scrollLeft;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);

    // Mouse drag (touch uses native scrolling)
    let startX = 0;
    let startLeft = 0;
    let moved = false;
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      dragging = true;
      moved = false;
      startX = e.clientX;
      startLeft = el.scrollLeft;
      el.setPointerCapture(e.pointerId);
      el.dataset.dragging = "";
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 3) moved = true;
      el.scrollLeft = startLeft - dx;
      wrap();
    };
    const up = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      delete el.dataset.dragging;
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
      resumeAt = performance.now() + 1500;
    };
    // Swallow the click that ends a drag
    const click = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    };
    const manual = () => {
      resumeAt = performance.now() + 2500;
      wrap();
    };
    const enter = () => (hover = true);
    const leave = () => (hover = false);

    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("click", click, true);
    el.addEventListener("wheel", manual, { passive: true });
    el.addEventListener("touchmove", manual, { passive: true });
    el.addEventListener("scroll", wrap, { passive: true });
    el.addEventListener("mouseenter", enter);
    el.addEventListener("mouseleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("click", click, true);
      el.removeEventListener("wheel", manual);
      el.removeEventListener("touchmove", manual);
      el.removeEventListener("scroll", wrap);
      el.removeEventListener("mouseenter", enter);
      el.removeEventListener("mouseleave", leave);
    };
  }, []);

  const card = (p: Ciylotron, copy: boolean) => (
    <li key={`${copy ? "b" : "a"}-${p.slug}`} aria-hidden={copy || undefined} className="w-[168px] shrink-0 sm:w-[188px]">
      <figure className="flex flex-col overflow-hidden rounded-[18px] bg-white">
        <div className="relative aspect-[4/5] overflow-hidden bg-ink-75">
          <Img
            src={`/images/team/${p.image ?? p.slug}.webp`}
            alt={copy ? "" : `${p.name}, ${p.role.replace("\n", "")} at Ciylo`}
            sizes="188px"
            draggable={false}
            className={
              p.portrait === "photo"
                ? "absolute inset-0 h-full w-full object-cover object-top"
                : "absolute bottom-0 left-1/2 h-[92%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom"
            }
          />
          <span aria-hidden className="absolute top-2.5 right-2.5 grid size-6 place-items-center rounded-full bg-ink-900 text-[11px] text-teal-400">
            ★
          </span>
        </div>
        <figcaption className="flex flex-col gap-1 px-3 py-2.5">
          <span className="truncate text-[14px] font-bold tracking-[-0.01em]">{p.name}</span>
          {p.honours!.map((h) => (
            <span key={h} className="text-[11px] leading-snug font-semibold text-teal-800">
              {h.split(" · ").map((part, i) => (
                <span key={part} className="whitespace-nowrap">
                  {i > 0 && " · "}
                  {part}
                </span>
              ))}
            </span>
          ))}
        </figcaption>
      </figure>
    </li>
  );

  return (
    <div
      ref={ref}
      data-lenis-prevent
      className="mask-fade-x cursor-grab overflow-x-auto [scrollbar-width:none] select-none data-[dragging]:cursor-grabbing [&::-webkit-scrollbar]:hidden"
    >
      <ul aria-label="Performers and Employees of the Month" className="flex w-max items-start gap-3 px-4 py-1">
        {people.map((p) => card(p, false))}
        {people.map((p) => card(p, true))}
      </ul>
    </div>
  );
}
