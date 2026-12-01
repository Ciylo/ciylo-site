"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useHydrated, useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { cn } from "@/lib/cn";

/**
 * Full-bleed slideshow behind the home hero: clips from the studio and lab
 * mixed with team group photos. Clips play once, then crossfade; photos hold
 * with a slow zoom. The first clip is fixed (server-rendered and preloaded);
 * the rest are shuffled on every visit. Clips live in public/video/hero as
 * 1080p (desktop) and -720 (phone) WebM/AV1 + MP4/H.264, plus a -poster.webp.
 */
type Frame =
  | { kind: "video"; name: string }
  | { kind: "photo"; src: string; pos: string };

const first: Frame = { kind: "video", name: "04-pcb-bench-scope" };
const rest: Frame[] = [
  { kind: "video", name: "01-office-floor" },
  { kind: "video", name: "03-office-desks" },
  { kind: "video", name: "05-microscope-soldering" },
  { kind: "video", name: "06-engineer-at-bench" },
  { kind: "photo", src: "/images/life/skardu-desert.webp", pos: "50% 55%" },
  { kind: "photo", src: "/images/life/funday-pool.webp", pos: "50% 60%" },
  { kind: "photo", src: "/images/life/skardu-meadow.webp", pos: "50% 70%" },
  { kind: "photo", src: "/images/life/skardu-dinner.webp", pos: "50% 55%" },
];

const PHOTO_MS = 5000;
// If a clip can't play (e.g. iOS Low Power Mode blocks autoplay), move on anyway
const VIDEO_FALLBACK_MS = 12000;
const PHONE = "(max-width: 767px)";

const keyOf = (f: Frame) => (f.kind === "video" ? f.name : f.src);

function shuffle<T>(a: T[]): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

// One shuffle per page load
const order: Frame[] = [first, ...shuffle(rest)];

export function HeroMosaic() {
  const reduce = useReducedMotionSafe();
  // Server and hydration render only the fixed first clip; the shuffle is client-side
  const frames = useHydrated() ? order : null;
  const [index, setIndex] = useState(0);
  // Only mount frames once they're about to show, so the first paint stays light.
  const [loaded, setLoaded] = useState(2);
  const videos = useRef(new Map<string, HTMLVideoElement>());

  const list = frames ?? [first];
  const active = list[index];
  const activeKey = keyOf(active);
  const advance = useCallback(() => {
    setIndex((i) => (i + 1) % (rest.length + 1));
    setLoaded((n) => Math.min(rest.length + 1, n + 1));
  }, []);

  // Start the incoming clip from the top; park every other clip
  useEffect(() => {
    videos.current.forEach((v, name) => {
      if (name !== activeKey) v.pause();
      else if (reduce) v.pause();
      else if (index !== 0 || v.ended) {
        v.currentTime = 0;
        v.play().catch(() => {});
      } else v.play().catch(() => {});
    });
  }, [activeKey, index, reduce]);

  useEffect(() => {
    if (reduce || !frames) return;
    const id = setTimeout(advance, active.kind === "video" ? VIDEO_FALLBACK_MS : PHOTO_MS);
    return () => clearTimeout(id);
  }, [index, frames, reduce, advance, active.kind]);

  return (
    <div className="relative h-full w-full">
      {list.slice(0, loaded).map((f, i) => (
        <div
          key={keyOf(f)}
          className={cn(
            "absolute inset-0 transition-opacity duration-[1600ms] ease-in-out",
            i === index ? "opacity-100" : "opacity-0",
          )}
        >
          {f.kind === "video" ? (
            <video
              ref={(el) => {
                if (el) videos.current.set(f.name, el);
                else videos.current.delete(f.name);
              }}
              className="h-full w-full object-cover"
              poster={`/video/hero/${f.name}-poster.webp`}
              autoPlay={i === 0 && !reduce}
              muted
              playsInline
              preload="auto"
              onEnded={() => {
                if (i === index && !reduce) advance();
              }}
            >
              <source src={`/video/hero/${f.name}-720.webm`} type="video/webm; codecs=av01.0.08M.10" media={PHONE} />
              <source src={`/video/hero/${f.name}-720.mp4`} type="video/mp4" media={PHONE} />
              <source src={`/video/hero/${f.name}.webm`} type="video/webm; codecs=av01.0.08M.10" />
              <source src={`/video/hero/${f.name}.mp4`} type="video/mp4" />
            </video>
          ) : (
            <Image
              src={f.src}
              alt=""
              fill
              sizes="100vw"
              quality={60}
              loading="lazy"
              className={cn(
                "object-cover",
                // Only the visible and outgoing frames animate; hidden layers stay idle
                !reduce && (i === index || i === (index - 1 + list.length) % list.length) && (i % 2 === 0 ? "animate-kenburns" : "animate-kenburns-rev"),
              )}
              style={{ objectPosition: f.pos }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
