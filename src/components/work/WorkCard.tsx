import Link from "next/link";
import { ViewTransition } from "react";
import { Img } from "@/components/ui/Img";
import { cn } from "@/lib/cn";
import { Tilt } from "@/components/ui/Tilt";
import type { CaseStudy } from "@/data/work";

/** Case-study card. `size="lg"` for featured placements; `image` swaps in another render than the cover. */
export function WorkCard({
  c,
  size = "md",
  image,
  className,
}: {
  c: CaseStudy;
  size?: "md" | "lg";
  image?: string;
  className?: string;
}) {
  const dark = c.stage === "dark";
  return (
    <Tilt
      className={cn("h-full rounded-3xl", className)}
      max={size === "lg" ? 3.5 : 6}
    >
      <Link
        href={`/work/${c.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink-100 bg-ink-75 transition-shadow duration-500 hover:shadow-[0_40px_80px_-30px_rgb(17_16_19/0.4)]"
      >
        <div
          className={cn(
            "relative isolate overflow-hidden",
            size === "lg"
              ? "aspect-[16/11] lg:aspect-auto lg:min-h-[420px] lg:flex-1"
              : "aspect-[4/3]",
            dark ? "bg-ink-850" : "bg-ink-100",
          )}
        >
          <ViewTransition name={`cover-${c.slug}`} share="morph" default="none">
          <Img
            src={image ?? c.cover}
            alt={`${c.name}: ${c.tagline}`}
            sizes={
              size === "lg"
                ? "(min-width: 1024px) 680px, 100vw"
                : "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
            }
            className={cn(
              "absolute inset-0 h-full w-full transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]",
              c.coverFit === "cover"
                ? c.kind === "hardware" ? "object-cover" : "object-cover object-top"
                : "object-contain p-4",
            )}
          />
          </ViewTransition>
          <span className="absolute top-4 left-4 flex gap-1.5">
            <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium text-ink-900 backdrop-blur">{c.industry}</span>
            <span className="rounded-full bg-ink-900/80 px-2.5 py-1 font-mono text-[10px] tracking-wide text-white uppercase backdrop-blur">
              {c.kind === "hardware" ? "Hardware" : "Software"}
            </span>
          </span>
          <span
            aria-hidden
            className="absolute right-4 bottom-4 grid size-10 translate-y-3 place-items-center rounded-full bg-teal-500 text-ink-900 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
          >
            ↗
          </span>
        </div>
        <div
          className={cn(
            "flex flex-col gap-2.5",
            size === "lg" ? "p-7 lg:p-8" : "flex-1 p-6",
          )}
        >
          <p className="kicker text-teal-700">{c.platforms.join(" · ")}</p>
          <h3
            className={cn(
              "font-semibold tracking-[-0.015em]",
              size === "lg" ? "text-[26px]" : "text-[21px]",
            )}
          >
            {c.name}
            <span className="font-semibold text-ink-500">: {c.tagline}</span>
          </h3>
          <p className="text-[15px] leading-relaxed text-ink-600">
            {c.summary}
          </p>
          {c.highlights?.[0] && (
            <p className="mt-auto flex items-baseline gap-2 border-t border-ink-150 pt-3 text-[13px] text-ink-500">
              <strong className="font-mono text-[15px] font-medium text-ink-900">{c.highlights[0].value}</strong>
              <span className="line-clamp-1">{c.highlights[0].label}</span>
            </p>
          )}
        </div>
      </Link>
    </Tilt>
  );
}
