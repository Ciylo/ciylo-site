"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Img } from "@/components/ui/Img";
import { Button } from "@/components/ui/Button";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { cn } from "@/lib/cn";

// Durations line up with the engagement cards in HardwareProof (sprint 1–2 wk, prototype 6–20 wk)
const steps = [
  {
    title: "Discovery",
    time: "1–2 weeks",
    desc: "We sit down with your team, map the users, the constraints and the hard technical risks, then price the build line by line.",
    gets: ["Requirements doc", "Block diagram", "Costed plan"],
    img: "/images/office/meeting.webp",
    alt: "Ciylo meeting room with a whiteboard table",
  },
  {
    title: "Design",
    time: "2–4 weeks",
    desc: "Architecture, UI/UX and hardware specs are drawn up side by side, so the app is designed around what the board can actually report.",
    gets: ["Figma prototype", "System architecture", "Schematic and BOM"],
    img: "/images/office/shakeel-desk.webp",
    alt: "A Ciylotron designing at his desk",
  },
  {
    title: "Development",
    time: "6–20 weeks",
    desc: "Boards, firmware, models and apps are built in parallel in two-week sprints, with a working demo at the end of each one.",
    gets: ["Demo every sprint", "Source in your repo", "Board revisions"],
    img: "/images/lab/embedded-desk.webp",
    alt: "Firmware engineer at the embedded bench",
  },
  {
    title: "QA & Testing",
    time: "2–4 weeks",
    desc: "Bench, field and user acceptance testing against the acceptance criteria we agreed in Discovery, not a moving target.",
    gets: ["Test reports", "Pre-compliance results", "UAT sign-off"],
    img: "/images/lab/pcb-probe.webp",
    alt: "Probing a circuit board on the bench",
  },
  {
    title: "Launch",
    time: "1–2 weeks",
    desc: "Go-live, App Store and Play releases, and a clean production hand-off to your factory or EMS partner.",
    gets: ["Store releases", "Production files", "Runbooks"],
    img: "/images/office/dev-floor.webp",
    alt: "The Ciylo development floor",
  },
  {
    title: "Support",
    time: "Ongoing",
    desc: "Maintenance, OTA firmware updates, monitoring and the next version, by the same Ciylotrons who built the first one.",
    gets: ["OTA updates", "Monitoring", "Version 2 roadmap"],
    img: "/images/office/hassan-desk.webp",
    alt: "A Ciylotron at his desk working on a release",
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * How a build moves. Desktop: a sticky photo panel that follows the stage in view
 * (Apple/Stripe-style scrollytelling). Mobile: each stage carries its own photo.
 */
export function Process() {
  const listRef = useRef<HTMLOListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const reduce = useReducedMotionSafe();

  // The stage crossing the middle of the viewport is the active one
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    itemRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 0.5", "end 0.5"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const fill = useTransform(reduce ? scrollYProgress : smooth, [0, 1], ["0%", "100%"]);

  const s = steps[active];

  return (
    <section id="process" className="relative bg-ink-50 py-24 sm:py-28">
      <div className="wrap flex flex-col gap-14">
        <div className="grid gap-6 lg:grid-cols-[6fr_5fr] lg:items-end">
          <div className="flex flex-col gap-3">
            <p className="kicker text-teal-700">How a build moves</p>
            <SplitHeading
              text="Six stages. One team. Zero hand-offs."
              className="text-[clamp(34px,5vw,60px)] leading-[1.02] font-semibold tracking-[-0.03em]"
            />
          </div>
          <p className="max-w-[460px] text-[17px] leading-relaxed text-ink-500">
            Hardware and software Ciylotrons move through the same six stages together, so nothing waits on a hand-off.
            You can check progress at any point.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          {/* Sticky photo panel (desktop) */}
          <div className="hidden lg:block">
            <div className="sticky top-28 h-[min(620px,calc(100vh-160px))] overflow-hidden rounded-[28px] bg-ink-900">
              {steps.map((st, i) => (
                <Img
                  key={st.img}
                  src={st.img}
                  alt={i === active ? st.alt : ""}
                  aria-hidden={i !== active}
                  sizes="(min-width: 1188px) 560px, 46vw"
                  className={cn(
                    "absolute inset-0 h-full w-full object-cover transition-[opacity,scale] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
                    i === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0",
                  )}
                />
              ))}
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink-900/90 via-ink-900/10 to-ink-900/30" />

              <div className="absolute inset-x-0 top-0 flex items-center justify-between p-6 font-mono text-[13px] text-white">
                <span className="rounded-full bg-ink-900/60 px-3 py-1 backdrop-blur">Stage {pad(active + 1)} / {pad(steps.length)}</span>
                <span className="rounded-full bg-ink-900/60 px-3 py-1 backdrop-blur">{s.time}</span>
              </div>

              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-5 p-7 text-white">
                <p key={s.title} className="hero-in text-[clamp(36px,3.6vw,52px)] leading-none font-semibold tracking-[-0.03em]">
                  {s.title}
                </p>
                <div aria-hidden className="grid grid-cols-6 gap-1.5">
                  {steps.map((st, i) => (
                    <span
                      key={st.title}
                      className={cn("h-1 rounded-full transition-colors duration-500", i <= active ? "bg-teal-500" : "bg-white/25")}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Stages */}
          <div className="relative">
            <div aria-hidden className="absolute top-0 bottom-0 left-0 w-px bg-ink-150" />
            <motion.div aria-hidden style={{ height: fill }} className="absolute top-0 left-0 w-px bg-teal-500" />
            <ol ref={listRef} className="flex flex-col">
              {steps.map((st, i) => (
                <li
                  key={st.title}
                  ref={(el) => {
                    itemRefs.current[i] = el;
                  }}
                  data-i={i}
                  className="relative flex flex-col justify-center gap-4 py-10 pl-8 sm:pl-10 lg:min-h-[56vh] lg:py-14"
                >
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-[52px] left-[-4px] size-[9px] rounded-full border transition-colors duration-300 lg:top-1/2 lg:-translate-y-1/2",
                      i <= active ? "border-teal-500 bg-teal-500" : "border-ink-200 bg-ink-50",
                    )}
                  />
                  <div className="flex items-baseline justify-between gap-4 font-mono text-[13px]">
                    <span className={cn("transition-colors", i === active ? "text-teal-700" : "text-ink-500")}>{pad(i + 1)}</span>
                    <span className="text-ink-500">{st.time}</span>
                  </div>
                  <h3 className="text-[clamp(26px,2.8vw,36px)] leading-[1.05] font-semibold tracking-[-0.025em] text-ink-900">{st.title}</h3>
                  <p className="max-w-[480px] text-[17px] leading-relaxed text-ink-500">{st.desc}</p>
                  <div className="flex flex-col gap-2.5 pt-1">
                    <p className="kicker text-ink-500">You get</p>
                    <ul className="flex flex-wrap gap-2">
                      {st.gets.map((g) => (
                        <li key={g} className="rounded-full border border-ink-150 bg-white px-3.5 py-1.5 text-[14px] font-medium text-ink-900">
                          {g}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Img
                    src={st.img}
                    alt={st.alt}
                    sizes="(min-width: 600px) 560px, 92vw"
                    className="mt-3 aspect-[4/3] w-full max-w-[560px] rounded-[20px] object-cover lg:hidden"
                  />
                </li>
              ))}
            </ol>
          </div>
        </div>

        <Reveal>
          <div className="relative flex flex-wrap items-center justify-between gap-6 overflow-hidden rounded-[28px] bg-ink-900 p-8 text-white sm:p-10">
            <div className="relative flex max-w-[620px] flex-col gap-2">
              <p className="text-[clamp(22px,2.6vw,28px)] font-semibold tracking-[-0.02em]">Sensor to cloud, in a single contract.</p>
              <p className="text-[15px] text-ink-200">
                Prototype to production with the same Ciylotrons, one roadmap and one point of contact.
              </p>
            </div>
            <Button href="/contact" arrow className="relative">
              Get a quote
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
