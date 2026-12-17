"use client";

/* eslint-disable @next/next/no-img-element */
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import type { CSSProperties } from "react";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Button } from "@/components/ui/Button";
import { Marquee } from "@/components/ui/Marquee";
import { clients } from "@/data/site";
import { HeroMosaic } from "./HeroMosaic";

/**
 * Home hero. Drop footage at public/video/hero.mp4 (muted, looping lab/bench work)
 * and it plays behind the hero automatically; until then a mosaic of Ciylotrons at work shows.
 */
export function Hero({ video }: { video?: string }) {
  const reduce = useReducedMotionSafe();

  return (
    <section className="relative isolate overflow-hidden bg-ink-900 pt-40 pb-14 text-white sm:pt-44">
      {/* Background footage / poster, heavily darkened for 4.5:1+ text contrast */}
      <div aria-hidden className="absolute inset-0 -z-30">
        {video && !reduce ? (
          <video
            className="h-full w-full object-cover"
            src={video}
            poster="/images/lab/bench-wide.webp"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
        ) : (
          <HeroMosaic />
        )}
        <div className="absolute inset-0 bg-ink-900/[0.8]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-ink-900" />
      </div>

      <div className="wrap">
        <div className="mx-auto flex max-w-[940px] flex-col items-center gap-6 text-center">
          <SplitHeading
            as="h1"
            immediate
            delay={0.1}
            text="One team for the device, the data and the app."
            className="text-[clamp(40px,7vw,72px)] leading-[1.05] font-medium tracking-[-0.02em]"
          />

          <p
            style={{ "--hd": "0.45s" } as CSSProperties}
            className="hero-in max-w-[640px] text-lg leading-relaxed text-pretty text-ink-200"
          >
            Ciylo turns ambitious ideas into products people can hold and use:
            circuit boards, firmware, AI models and the software on top, shipped
            together with no hand-offs.
          </p>

          <div
            style={{ "--hd": "0.6s" } as CSSProperties}
            className="hero-in flex flex-wrap justify-center gap-3"
          >
            <Button href="/contact" arrow flood>
              Start a project
            </Button>
            <Button href="#services" variant="ghost-dark" flood>
              See what we build ↓
            </Button>
          </div>

        </div>

        {/* Clients */}
        <div className="mt-16 flex flex-col items-center gap-5">
          <p className="text-[13px] font-medium text-ink-300">
            Teams that trust us
          </p>
          <Marquee duration={36} className="w-full">
            {clients.map((c) => (
              <div
                key={c.name}
                className="flex items-center gap-2.5 px-8 sm:px-11"
                title={c.name}
              >
                <img
                  src={c.logo}
                  alt={c.name}
                  width={c.w}
                  height={c.h}
                  loading="lazy"
                  className="logo-mono-dark h-7 w-auto sm:h-8"
                />
                {"withName" in c && c.withName && (
                  <span className="logo-mono-dark text-lg font-semibold text-ink-900">
                    {c.name}
                  </span>
                )}
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
