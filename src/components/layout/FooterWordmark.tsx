"use client";

import { motion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

/**
 * Giant footer wordmark. As the footer scrolls into place the last letters lift
 * off the baseline, like parts in an exploded view, then bob gently.
 * Scroll-linked (smoothed by a spring), so it reverses when you scroll back up.
 * Reduced motion: letters sit in the lifted pose, no movement.
 */
const LETTERS: { ch: string; lift?: { y: number; r: number; at: number } }[] = [
  { ch: "C" },
  { ch: "I" },
  { ch: "Y", lift: { y: -0.04, r: -2, at: 0.15 } },
  { ch: "L", lift: { y: -0.11, r: -4, at: 0.25 } },
  { ch: "O", lift: { y: -0.27, r: 7, at: 0.35 } },
];

/**
 * Brand gradient (logo spark lime → brand teal → Prime cyan) across the whole word.
 * Each letter is its own transformed box, so each one paints its slice of one wide
 * gradient: background 5× the letter width, offset by the letter's position.
 */
const grad = (i: number) => ({
  backgroundImage: "linear-gradient(100deg, #a5f31e 0%, #00c9a7 50%, #00abbc 100%)",
  backgroundSize: `${LETTERS.length * 100}% 100%`,
  backgroundPosition: `${(i / (LETTERS.length - 1)) * 100}% 0`,
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
});

function Letter({ ch, lift, progress, still, i }: (typeof LETTERS)[number] & { progress: MotionValue<number>; still: boolean; i: number }) {
  const a = lift?.at ?? 0;
  const y = useTransform(progress, [a, 1], ["0em", `${lift?.y ?? 0}em`]);
  const rotate = useTransform(progress, [a, 1], [0, lift?.r ?? 0]);
  if (!lift) return <span className="inline-block" style={grad(i)}>{ch}</span>;
  if (still) return <span className="inline-block origin-bottom" style={{ ...grad(i), transform: `translateY(${lift.y}em) rotate(${lift.r}deg)` }}>{ch}</span>;
  return (
    <motion.span className="inline-block origin-bottom" style={{ y, rotate }}>
      <span className="wordmark-bob inline-block origin-bottom" style={{ ...grad(i), animationDelay: `${a * 4}s` }}>
        {ch}
      </span>
    </motion.span>
  );
}

export function FooterWordmark() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 70, damping: 18, mass: 0.6 });

  return (
    <div ref={ref} aria-hidden className="relative -mx-4 select-none overflow-hidden pt-[0.35em] text-center text-[clamp(88px,22vw,280px)]">
      <p className="leading-[0.8] font-semibold tracking-[-0.02em] whitespace-nowrap">
        {LETTERS.map((l, i) => (
          <Letter key={l.ch} {...l} i={i} progress={progress} still={reduce} />
        ))}
      </p>
    </div>
  );
}
