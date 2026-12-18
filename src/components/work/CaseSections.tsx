import type { ReactNode } from "react";
import type { Diagram } from "@/data/diagrams";
import { formatBudget, type Review } from "@/data/reviews";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { FlowDiagram } from "@/components/diagram/FlowDiagram";

/** Sections shared by hardware and software case studies, so both read as one template. */

const h2 = "text-[clamp(26px,3.2vw,36px)] font-semibold tracking-[-0.02em]";

export function ResultsBand({ items, accent }: { items: { value: string; label: string }[]; accent: string }) {
  return (
    <section className="bg-ink-900 py-16 text-white">
      <div className="wrap flex flex-col gap-8">
        <p className="kicker text-ink-300">Results</p>
        <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((h) => (
            <RevealItem key={h.label} className="flex flex-col gap-2 border-l border-ink-700 pl-5">
              <span className="text-[clamp(34px,3.8vw,48px)] leading-none font-semibold tracking-[-0.02em]" style={{ color: accent }}>
                {h.value}
              </span>
              <span className="text-sm leading-snug text-ink-300">{h.label}</span>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

export function ArchitectureSection({ diagram, children }: { diagram: Diagram; children?: ReactNode }) {
  return (
    <section className="bg-ink-900 py-20 text-white">
      <div className="wrap flex flex-col gap-8">
        <p className="kicker text-ink-300">System architecture</p>
        <Reveal>
          <FlowDiagram diagram={diagram} />
        </Reveal>
        {children}
      </div>
    </section>
  );
}

export function DecisionsSection({ items }: { items: { title: string; desc: string }[] }) {
  return (
    <section className="bg-ink-50 py-20">
      <div className="wrap flex flex-col gap-10">
        <div className="flex max-w-[720px] flex-col gap-3">
          <p className="kicker text-teal-700">Engineering decisions</p>
          <SplitHeading text="The calls that shaped the product" className={h2} />
        </div>
        <RevealGroup className="grid gap-px overflow-hidden rounded-[18px] border border-ink-150 bg-ink-150 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((f, i) => (
            <RevealItem key={f.title} className="flex flex-col gap-3 bg-white p-6">
              <span className="font-mono text-[12px] text-ink-500">{String(i + 1).padStart(2, "0")}</span>
              <strong className="text-[17px] leading-snug font-semibold">{f.title}</strong>
              <span className="text-[15px] leading-relaxed text-ink-600">{f.desc}</span>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

export function TimelineSection({ items, accent, title }: { items: { phase: string; when: string; desc: string }[]; accent: string; title: string }) {
  return (
    <section className="bg-ink-50 py-20">
      <div className="wrap flex flex-col gap-10">
        <div className="flex max-w-[720px] flex-col gap-3">
          <p className="kicker text-teal-700">How it was delivered</p>
          <SplitHeading text={title} className={h2} />
        </div>
        <RevealGroup className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {items.map((t, i) => (
            <RevealItem key={t.phase} className="flex flex-col gap-2 border-t-2 pt-4" style={{ borderColor: i === items.length - 1 ? accent : "var(--color-ink-900)" }}>
              <span className="font-mono text-[12px] text-ink-500">{t.when}</span>
              <strong className="text-[16px] leading-snug font-semibold">{t.phase}</strong>
              <span className="text-[14px] leading-relaxed text-ink-600">{t.desc}</span>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

export function OutcomeSection({
  outcome,
  review,
  deliverables,
  stack,
  accent,
}: {
  outcome: string;
  review?: Review;
  deliverables: string[];
  stack: string[];
  accent: string;
}) {
  return (
    <section className="bg-white py-20">
      <div className="wrap grid gap-12 lg:grid-cols-[7fr_5fr]">
        <div className="flex flex-col gap-8">
          <Reveal className="flex flex-col gap-3">
            <p className="kicker text-teal-700">The outcome</p>
            <p className="text-[clamp(19px,2vw,24px)] leading-[1.5] text-pretty text-ink-800">{outcome}</p>
          </Reveal>
          {review && (
            <Reveal delay={0.1}>
              <figure className="flex flex-col gap-4 rounded-[18px] border border-ink-150 bg-ink-50 p-6 sm:p-8">
                <span className="flex gap-0.5 text-ink-900" role="img" aria-label="5 out of 5 stars">
                  {"★★★★★"}
                </span>
                <blockquote className="text-[17px] leading-relaxed text-ink-800">“{review.quote}”</blockquote>
                <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-ink-150 pt-4 text-sm text-ink-500">
                  <span>Verified review from a client on a similar build · {review.project}</span>
                  <span className="font-mono text-[12px]">Budget {formatBudget(review.budget)}</span>
                </figcaption>
              </figure>
            </Reveal>
          )}
        </div>
        <Reveal delay={0.15} className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <p className="kicker text-teal-700">What the client received</p>
            <ul className="flex flex-col divide-y divide-ink-150 border-y border-ink-150">
              {deliverables.map((d) => (
                <li key={d} className="flex gap-3 py-3 text-[15px] text-ink-700">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full" style={{ background: accent }} />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <p className="kicker text-teal-700">Built with</p>
            <div className="flex flex-wrap gap-2">
              {stack.map((s) => (
                <span key={s} className="rounded-md border border-ink-150 bg-ink-50 px-2.5 py-1 font-mono text-[12px] text-ink-700">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function FaqSection({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <section className="bg-ink-50 py-20">
      <div className="wrap grid gap-10 lg:grid-cols-[4fr_8fr]">
        <div className="flex flex-col gap-3">
          <p className="kicker text-teal-700">Questions clients ask</p>
          <SplitHeading text="Building something similar?" className={h2} />
        </div>
        <div className="flex flex-col divide-y divide-ink-150 border-y border-ink-150">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[17px] font-medium">
                {f.q}
                <span aria-hidden className="mt-1 font-mono text-ink-500 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-[640px] text-[15px] leading-relaxed text-ink-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
