"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Img } from "@/components/ui/Img";
import { Button } from "@/components/ui/Button";
import { getWork, type CaseStudy } from "@/data/work";
import { cn } from "@/lib/cn";

/**
 * Hardware showcase: a horizontal rail of board and device renders, each with its
 * headline result. The renders are Ciylo's strongest proof for hardware buyers, so
 * they sit right under the hero instead of halfway down the page.
 * Native scroll-snap (touch, trackpad, keyboard) plus arrow buttons for mouse users.
 */
const picks = [
  "mangocare",
  "ultra-slim-health-band",
  "rfid-pallet-tracker",
  "lorawan-fire-risk-monitoring",
  "smart-hotel-room-automation",
  "ground-monitor-interrupter",
  "ai-camera-pendant",
  "solar-mppt-charger",
  "drone-bms-wireless-charging",
  "smart-shoe-wireless-charging",
  "child-car-seat-alert",
  "hybrid-wireless-smart-home",
  "wide-temp-battery-module",
  "gym-smoothie-vending-machine",
];

export function HardwareRail({
  kicker = "Hardware we've built",
  title = "Boards, devices and machines, out of the lab and into the field.",
  intro = "Every one designed, laid out, coded and tested by Ciylotrons in Lahore. Open any project for the schematic-level story.",
  id = "hardware-work",
}: {
  kicker?: string;
  title?: string;
  intro?: string;
  id?: string;
}) {
  const list = picks.map(getWork).filter((c): c is CaseStudy => c !== undefined);
  const rail = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const update = () =>
      setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector("li");
    const w = card ? card.getBoundingClientRect().width + 20 : 400;
    el.scrollBy({ left: dir * w * 2, behavior: "smooth" });
  };

  return (
    <section id={id} className="relative overflow-hidden bg-ink-900 py-24 text-white">
      <div className="wrap flex flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex max-w-[720px] flex-col gap-4">
            <p className="kicker text-teal-400">{kicker}</p>
            <h2 className="text-[clamp(30px,4.2vw,50px)] leading-[1.05] font-bold tracking-[-0.025em] text-balance">{title}</h2>
            <p className="max-w-[600px] text-[17px] leading-relaxed text-ink-300">{intro}</p>
          </div>
          <div className="flex items-center gap-3">
            <RailButton label="Previous projects" disabled={edge.start} onClick={() => step(-1)}>
              <ArrowLeft className="size-5" aria-hidden />
            </RailButton>
            <RailButton label="Next projects" disabled={edge.end} onClick={() => step(1)}>
              <ArrowRight className="size-5" aria-hidden />
            </RailButton>
          </div>
        </div>
      </div>

      {/* The rail lines up with .wrap on the left and bleeds off the right edge */}
      <ul
        ref={rail}
       
        className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ paddingInline: "max(16px, calc((100vw - 1188px) / 2 + 24px))", scrollPaddingInline: "max(16px, calc((100vw - 1188px) / 2 + 24px))" }}
      >
        {list.map((c, i) => (
          <li key={c.slug} className="w-[min(82vw,380px)] shrink-0 snap-start">
            <Link
              href={`/work/${c.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-ink-700 bg-ink-850 transition-colors duration-300 hover:border-teal-500/60"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-ink-800">
                <Img
                  src={c.cover}
                  alt={`${c.name}: ${c.tagline}`}
                  sizes="380px"
                  loading={i < 3 ? "eager" : "lazy"}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                />
                <span className="absolute top-4 left-4 rounded-full bg-ink-900/75 px-3 py-1 text-[11px] font-medium text-white backdrop-blur">
                  {c.industry}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-6">
                <h3 className="text-[20px] leading-tight font-semibold tracking-[-0.01em]">{c.name}</h3>
                <p className="line-clamp-2 text-[15px] leading-relaxed text-ink-300">{c.tagline}</p>
                {c.highlights?.[0] && (
                  <p className="mt-auto flex items-baseline gap-2.5 border-t border-ink-700 pt-4">
                    <strong className="text-[24px] font-bold tracking-[-0.02em] text-teal-400 tabular-nums">{c.highlights[0].value}</strong>
                    <span className="line-clamp-2 text-[13px] leading-snug text-ink-300">{c.highlights[0].label}</span>
                  </p>
                )}
              </div>
            </Link>
          </li>
        ))}
        <li className="w-[min(82vw,320px)] shrink-0 snap-start">
          <div className="flex h-full flex-col justify-between gap-6 rounded-[24px] bg-teal-500 p-7 text-ink-900">
            <p className="text-[26px] leading-tight font-bold tracking-[-0.02em]">Your device could be next.</p>
            <div className="flex flex-col items-start gap-3">
              <Button href="/work?type=hardware" variant="dark" size="md" arrow magnetic={false}>
                All hardware work
              </Button>
              <Link href="/contact?service=hardware" className="text-[15px] font-semibold underline underline-offset-4">
                Start a hardware project
              </Link>
            </div>
          </div>
        </li>
      </ul>
    </section>
  );
}

function RailButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "grid size-12 place-items-center rounded-full border border-ink-600 text-white transition-[background-color,border-color,opacity] duration-200 hover:border-teal-500 hover:bg-teal-500 hover:text-ink-900",
        disabled && "pointer-events-none opacity-35",
      )}
    >
      {children}
    </button>
  );
}
