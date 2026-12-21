"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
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
    <section className="relative isolate flex min-h-svh flex-col overflow-hidden bg-ink-900 pt-32 pb-10 text-white sm:pt-36">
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
        {/* Light base tint; extra shade only behind the text block; short fade at the bottom for the logos */}
        <div className="absolute inset-0 bg-ink-900/45" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_45%,rgb(17_16_19/0.72),rgb(17_16_19/0.3)_70%,transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-ink-900/80" />
      </div>

      <div className="wrap flex flex-1 flex-col">
        <div className="mx-auto my-auto flex max-w-[1120px] flex-col items-center gap-7 text-center">
          <p className="hero-in inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-[14px] font-medium text-ink-100 backdrop-blur">
            <span className="size-2 rounded-full bg-lime-400 shadow-[0_0_12px_2px_rgb(165_243_30/0.6)]" aria-hidden />
            Hardware product development, sensor to cloud
          </p>

          <SplitHeading
            as="h1"
            immediate
            delay={0.1}
            text="From schematic to shipped device."
            className="text-[clamp(44px,7.6vw,100px)] leading-[1.0] font-bold tracking-[-0.035em]"
          />

          <p
            style={{ "--hd": "0.45s" } as CSSProperties}
            className="hero-in max-w-[780px] text-[clamp(18px,1.7vw,23px)] leading-relaxed font-medium text-pretty text-ink-100 [text-shadow:0_1px_12px_rgb(17_16_19/0.9)]"
          >
            Ciylo designs the circuit board, writes the firmware, shapes the enclosure
            and builds the app and cloud it talks to. One team, from first sketch to
            factory-ready files, with no hand-offs.
          </p>

          <div
            style={{ "--hd": "0.6s" } as CSSProperties}
            className="hero-in mt-2 flex flex-wrap justify-center gap-4"
          >
            <Button href="/contact?service=hardware" size="xl" flood className="max-sm:!px-6 max-sm:!text-[17px]">
              Get a free hardware head start
            </Button>
            <Button href="#hardware-work" variant="ghost-dark" size="xl" flood className="max-sm:!px-6 max-sm:!text-[17px]">
              See devices we&apos;ve built
            </Button>
          </div>

          <p style={{ "--hd": "0.75s" } as CSSProperties} className="hero-in text-[15px] text-ink-200">
            Building software only?{" "}
            <Link href="/work?type=software" className="font-semibold text-white underline decoration-teal-500 decoration-2 underline-offset-4 hover:text-teal-300">
              See our software work
            </Link>
          </p>
        </div>

        {/* Clients */}
        <div className="mt-12 flex flex-col items-center gap-5">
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
