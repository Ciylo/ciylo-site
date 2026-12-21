"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Bug, CalendarCheck, Cpu, Eye, Merge, PenLine, Receipt, Sheet, ShieldCheck, Watch, type LucideIcon } from "lucide-react";
import { problems, type Problem } from "@/data/problems";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { cn } from "@/lib/cn";

const icons: Record<Problem["icon"], LucideIcon> = {
  sheet: Sheet, pen: PenLine, rent: Receipt, merge: Merge, shield: ShieldCheck,
  calendar: CalendarCheck, chip: Cpu, eye: Eye, watch: Watch, bug: Bug,
};

/** The four results we lead with, before anyone picks a problem. */
const headline = [
  { value: "Days → minutes", label: "Reporting for 400+ schools", slug: "rtbdata" },
  { value: "99.6%", label: "Handwritten prescriptions read correctly", slug: "fireside-pharmacy" },
  { value: "$700k+", label: "Sales through a platform we built", slug: "fireside-pharmacy" },
  { value: "~50%", label: "Lower cost per wearable we designed", slug: "mangocare" },
];

const ROTATE_MS = 7000;

/**
 * Problems & Impact. Plain language for non-technical visitors: pick a problem,
 * see what it cost the customer, what we did and what changed. Rotates until touched.
 */
export function ProblemsImpact() {
  const reduce = useReducedMotionSafe();
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const p = problems[i];
  const Icon = icons[p.icon];

  useEffect(() => {
    if (!auto || reduce) return;
    const t = setTimeout(() => setI((n) => (n + 1) % problems.length), ROTATE_MS);
    return () => clearTimeout(t);
  }, [i, auto, reduce]);

  const pick = (n: number) => {
    setAuto(false);
    setI(n);
  };

  return (
    <section id="impact" className="bg-white pt-6 pb-20 font-display">
      <div className="wrap flex flex-col gap-10">
        {/* Headline results */}
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[24px] border border-ink-150 bg-ink-150 lg:grid-cols-4">
          {headline.map((h) => (
            <Link key={h.label} href={`/work/${h.slug}`} className="group flex flex-col gap-2 bg-white p-5 transition-colors hover:bg-teal-50 sm:p-7">
              <span className="text-[clamp(26px,3.4vw,42px)] leading-none font-bold tracking-[-0.02em] text-ink-900">{h.value}</span>
              <span className="text-[15px] leading-snug text-ink-600">{h.label}</span>
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <p className="kicker text-teal-700">Problems we solve</p>
          <h2 className="max-w-[760px] text-[clamp(30px,4vw,46px)] leading-[1.08] font-bold tracking-[-0.02em] text-ink-900">
            Real problems, for real customers. Here&apos;s what changed.
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          {/* Problem picker: a scrolling chip row on phones, a list on desktop */}
          <div role="tablist" aria-label="Problems we solve" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0">
            {problems.map((q, n) => {
              const QIcon = icons[q.icon];
              const active = n === i;
              return (
                <button
                  key={q.id}
                  role="tab"
                  aria-selected={active}
                  aria-controls="impact-panel"
                  onClick={() => pick(n)}
                  className={cn(
                    "relative flex shrink-0 items-center gap-3 overflow-hidden rounded-2xl px-4 py-3 text-left text-[16px] font-medium transition-colors",
                    active ? "bg-ink-900 text-white" : "bg-ink-50 text-ink-700 hover:bg-ink-100 lg:bg-transparent",
                  )}
                >
                  <QIcon className={cn("size-5 shrink-0", active ? "text-teal-400" : "text-ink-500")} strokeWidth={1.8} aria-hidden />
                  <span className="whitespace-nowrap lg:whitespace-normal">{q.label}</span>
                  {active && auto && !reduce && (
                    <motion.span
                      key={i}
                      className="absolute bottom-0 left-0 h-[3px] bg-teal-500"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: ROTATE_MS / 1000, ease: "linear" }}
                      aria-hidden
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* The story: before, what we did, after, and the number that proves it */}
          <div id="impact-panel" role="tabpanel" className="relative min-h-[460px] overflow-hidden rounded-[28px] bg-ink-900 text-white">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={p.id}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-full flex-col gap-8 p-6 sm:p-10"
              >
                <div className="flex flex-wrap items-start justify-between gap-6">
                  <div className="flex flex-col gap-2">
                    <span className="text-[clamp(44px,6.4vw,80px)] leading-[0.95] font-bold tracking-[-0.03em] text-teal-400">{p.metric.value}</span>
                    <span className="max-w-[360px] text-[17px] text-ink-200">{p.metric.label}</span>
                  </div>
                  <span className="grid size-16 place-items-center rounded-2xl bg-white/8 text-teal-400">
                    <Icon className="size-8" strokeWidth={1.6} aria-hidden />
                  </span>
                </div>

                <div className="grid gap-6 border-t border-white/10 pt-6 sm:grid-cols-3">
                  <div className="flex flex-col gap-2">
                    <span className="text-[13px] font-semibold tracking-wide text-ink-400 uppercase">Before</span>
                    <p className="text-[15px] leading-relaxed text-ink-200">{p.before}</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <span className="text-[13px] font-semibold tracking-wide text-ink-400 uppercase">What we did</span>
                    <p className="text-[15px] leading-relaxed text-ink-200">{p.did}</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <span className="text-[13px] font-semibold tracking-wide text-teal-400 uppercase">After</span>
                    <ul className="flex flex-col gap-2">
                      {p.after.map((a) => (
                        <li key={a} className="flex gap-2 text-[15px] leading-snug text-white">
                          <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-teal-400" aria-hidden />
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-2">
                  <span className="text-sm text-ink-400">Where we did it:</span>
                  {p.cases.map((c) => (
                    <Link key={c.slug} href={`/work/${c.slug}`} className="rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-medium text-white transition-colors hover:bg-teal-500 hover:text-ink-900">
                      {c.name} →
                    </Link>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
