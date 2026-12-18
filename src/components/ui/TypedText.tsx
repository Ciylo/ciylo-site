"use client";

import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

export type TypedSegment = { text: string; className?: string };

/**
 * Types a line out character by character when it scrolls into view, with a
 * block caret riding the last typed character. The untyped rest is already
 * laid out (invisible), so the paragraph never reflows while typing.
 * Screen readers get the full text at once; reduced motion shows it all.
 */
export function TypedText({ segments, msPerChar = 26, className }: { segments: TypedSegment[]; msPerChar?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotionSafe();
  const total = segments.reduce((s, x) => s + x.text.length, 0);
  const [n, setN] = useState(0);
  const [caret, setCaret] = useState(true);

  useEffect(() => {
    if (!inView || reduce) return;
    const t0 = performance.now();
    const id = setInterval(() => {
      const k = Math.min(total, Math.floor((performance.now() - t0) / msPerChar));
      setN(k);
      if (k >= total) clearInterval(id);
    }, msPerChar);
    return () => clearInterval(id);
  }, [inView, reduce, total, msPerChar]);

  const shown = reduce ? total : n;
  const done = shown >= total;
  useEffect(() => {
    if (!done || reduce) return;
    const id = setTimeout(() => setCaret(false), 2600);
    return () => clearTimeout(id);
  }, [done, reduce]);

  const offsets = segments.map((_, i) => segments.slice(0, i).reduce((s, x) => s + x.text.length, 0));
  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{segments.map((s) => s.text).join("")}</span>
      <span aria-hidden>
        {segments.map((s, i) => {
          const from = offsets[i];
          const k = Math.max(0, Math.min(s.text.length, shown - from));
          // caret sits in the segment that holds the last typed char (or the first, before typing)
          const hasCaret = caret && !reduce && (shown > from || i === 0) && shown <= from + s.text.length;
          return (
            <span key={i} className={s.className}>
              {s.text.slice(0, k)}
              {hasCaret && (
                <span className="relative inline-block w-0">
                  <span className="type-caret text-teal-600" data-idle={done || !inView ? "" : undefined} />
                </span>
              )}
              <span className="invisible">{s.text.slice(k)}</span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
