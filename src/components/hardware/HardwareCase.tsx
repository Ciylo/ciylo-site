import Link from "next/link";
import type { CaseStudy } from "@/data/work";
import { work } from "@/data/work";
import { getService } from "@/data/services";
import { reviews, formatBudget, type Review } from "@/data/reviews";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Img } from "@/components/ui/Img";
import { Button } from "@/components/ui/Button";
import { CoverParallax } from "@/components/work/CoverParallax";
import { WorkCard } from "@/components/work/WorkCard";
import { FlowDiagram } from "@/components/diagram/FlowDiagram";
import { Board3D } from "./Board3D";
import { FirmwareFlow } from "./FirmwareFlow";
import { cn } from "@/lib/cn";

/** Pick the client review that best matches this project's disciplines. */
export function matchReview(c: CaseStudy): Review {
  const hw = c.hw!;
  const want = new Set<Review["tags"][number]>(["pcb"]);
  if (c.services.includes("embedded") || c.services.includes("iot")) want.add("firmware");
  if (hw.tech.some((t) => ["BLE", "Wi-Fi", "LoRa", "Zigbee", "Cellular LTE-M"].includes(t))) want.add("iot");
  if (hw.tech.includes("Motor control") || c.services.includes("robotics") || c.services.includes("kiosks")) want.add("machines");
  if (c.industry === "Wearables & Health") want.add("wearable");
  if (hw.tech.includes("GNSS")) want.add("gps");
  if (c.services.includes("mechanical")) want.add("mechanical");
  // deterministic spread so neighbouring projects don't all show the same quote
  const h = [...c.slug].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7);
  const scored = reviews
    .filter((r) => r.quote.length > 60)
    .map((r, i) => ({ r, s: r.tags.filter((t) => want.has(t)).length * 10 + ((h + i * 7) % 9) }));
  scored.sort((a, b) => b.s - a.s);
  return scored[0].r;
}

const mcuOf = (c: CaseStudy) =>
  c.hw!.specs.find((s) => /^(MCU|SoC|Main SoC|Microcontroller|Processor|Controller|Main MCU|Main controller)/i.test(s.label))?.value.split(",")[0];

export function HardwareCase({ c }: { c: CaseStudy }) {
  const hw = c.hw!;
  const idx = work.indexOf(c);
  const next = work.slice(idx + 1).concat(work).find((w) => w.kind === "hardware" && w.slug !== c.slug)!;
  const related = work
    .filter((w) => w.slug !== c.slug && w.kind === "hardware")
    .map((w) => ({ w, s: (w.industry === c.industry ? 3 : 0) + w.hw!.tech.filter((t) => hw.tech.includes(t)).length }))
    .sort((a, b) => b.s - a.s)
    .slice(0, 3)
    .map((x) => x.w);
  const review = matchReview(c);
  const mcu = mcuOf(c);
  const weeks = hw.timeline.at(-1)?.when.match(/(\d+)\D*$/)?.[1];

  const facts = [
    { k: "Industry", v: c.industry },
    { k: "Core silicon", v: mcu ?? hw.stack[0] },
    { k: "Scope", v: c.platforms.join(" · ") },
    { k: "Delivery", v: weeks ? `${weeks} weeks, concept to pilot units` : "Concept to pilot units" },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-ink-900 pt-40 pb-28 text-white sm:pt-44 sm:pb-32">
        <div className="wrap flex flex-col gap-6">
          <Reveal>
            <Link href="/work?type=hardware" className="kicker inline-flex items-center gap-2 text-ink-300 hover:text-teal-400">
              ← Hardware work
            </Link>
          </Reveal>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div className="flex max-w-[820px] flex-col gap-4">
              <Reveal delay={0.05}>
                <p className="kicker text-teal-500">
                  {c.industry} · Hardware
                </p>
              </Reveal>
              <SplitHeading as="h1" immediate text={c.name} className="text-[clamp(42px,7vw,84px)] leading-[0.98] font-semibold tracking-[-0.02em]" />
              <Reveal delay={0.25}>
                <p className="text-[clamp(19px,2.2vw,26px)] leading-snug text-ink-200">{c.tagline}</p>
              </Reveal>
            </div>
            <Reveal delay={0.35} className="flex max-w-[420px] flex-wrap gap-2">
              {hw.tech.map((t) => (
                <Link
                  key={t}
                  href={`/work?type=hardware&tech=${encodeURIComponent(t)}`}
                  className="rounded-full border border-ink-600 px-3 py-1 font-mono text-[12px] text-ink-200 transition-colors hover:border-teal-500 hover:text-teal-400"
                >
                  {t}
                </Link>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <div className="relative z-10 bg-white pb-6">
        <CoverParallax c={c} />
      </div>

      {/* Project facts */}
      <section className="bg-white pt-10">
        <div className="wrap">
        <dl className="grid gap-px overflow-hidden rounded-[18px] border border-ink-150 bg-ink-150 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.k} className="flex flex-col gap-1.5 bg-white p-5">
              <dt className="font-mono text-[11px] tracking-wide text-ink-500 uppercase">{f.k}</dt>
              <dd className="text-[15px] leading-snug font-medium text-ink-900">{f.v}</dd>
            </div>
          ))}
        </dl>
        </div>
      </section>

      {/* Overview */}
      <section className="bg-white py-20">
        <div className="wrap grid gap-12 lg:grid-cols-[4fr_8fr]">
          <Reveal className="flex flex-col gap-4">
            <p className="kicker text-teal-700">Overview</p>
            <div className="flex flex-wrap gap-2">
              {c.services.map((id) => {
                const s = getService(id);
                return s ? (
                  <Link key={id} href={`/services#${id}`} className="rounded-full border border-ink-150 px-3 py-1 text-[13px] text-ink-600 transition-colors hover:border-ink-900 hover:text-ink-900">
                    {s.name}
                  </Link>
                ) : null;
              })}
            </div>
          </Reveal>
          <div className="flex flex-col gap-10">
            <Reveal>
              <p className="text-[clamp(19px,2vw,24px)] leading-[1.5] text-pretty text-ink-800">{c.intro}</p>
            </Reveal>
            <div className="grid gap-8 sm:grid-cols-2">
              <Reveal className="flex flex-col gap-3 border-t border-ink-150 pt-5">
                <p className="font-mono text-[12px] tracking-wide text-ink-500 uppercase">01 · The challenge</p>
                <p className="text-[15px] leading-relaxed text-ink-600">{c.challenge}</p>
              </Reveal>
              <Reveal delay={0.1} className="flex flex-col gap-3 border-t border-ink-150 pt-5">
                <p className="font-mono text-[12px] tracking-wide text-ink-500 uppercase">02 · What we built</p>
                <p className="text-[15px] leading-relaxed text-ink-600">{c.approach}</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      {c.highlights && (
        <section className="bg-ink-900 py-16 text-white">
          <div className="wrap flex flex-col gap-8">
            <p className="kicker text-ink-300">Results</p>
            <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {c.highlights.map((h) => (
                <RevealItem key={h.label} className="flex flex-col gap-2 border-l border-ink-700 pl-5">
                  <span className="text-[clamp(34px,3.8vw,48px)] leading-none font-semibold tracking-[-0.02em]" style={{ color: c.accent }}>
                    {h.value}
                  </span>
                  <span className="text-sm leading-snug text-ink-300">{h.label}</span>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>
      )}

      {/* 3D board + specs */}
      <section className="bg-white py-20">
        <div className="wrap grid items-start gap-10 lg:grid-cols-[7fr_5fr]">
          <Reveal className="flex flex-col gap-4">
            <div className="flex items-end justify-between gap-4">
              <SplitHeading text="The board, in 3D" className="text-[clamp(26px,3.2vw,36px)] font-semibold tracking-[-0.02em]" />
              <span className="font-mono text-[12px] text-ink-500">
                {hw.board.w} × {hw.board.h} mm
              </span>
            </div>
            <Board3D spec={hw.board} code={hw.code} poster={hw.topView} name={c.name} />
            <p className="text-sm text-ink-500">Interactive model of the main PCB, generated from the layout&apos;s part list. Colours are this product&apos;s production soldermask.</p>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col gap-4">
            <p className="kicker text-teal-700">Key specifications</p>
            <dl className="divide-y divide-ink-150 border-y border-ink-150">
              {hw.specs.map((s) => (
                <div key={s.label} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 py-3">
                  <dt className="font-mono text-[12px] leading-relaxed tracking-wide text-ink-500 uppercase">{s.label}</dt>
                  <dd className="text-[14px] leading-relaxed text-ink-800">{s.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Architecture */}
      <section className="bg-ink-900 py-20 text-white">
        <div className="wrap flex flex-col gap-8">
          <p className="kicker text-ink-300">System architecture</p>
          <Reveal>
            <FlowDiagram diagram={hw.architecture} />
          </Reveal>
        </div>
      </section>

      {/* Firmware flow */}
      <section className="border-t border-ink-800 bg-ink-900 py-20 text-white">
        <div className="wrap grid gap-12 lg:grid-cols-[4fr_8fr]">
          <div className="flex flex-col gap-3 lg:sticky lg:top-28 lg:self-start">
            <p className="kicker text-ink-300">Firmware</p>
            <SplitHeading text={hw.firmware.title} className="text-[clamp(26px,3.2vw,36px)] font-semibold tracking-[-0.02em]" />
            <p className="text-ink-300">{hw.firmware.caption}</p>
          </div>
          <FirmwareFlow steps={hw.firmware.steps} accent={c.accent} />
        </div>
      </section>

      {/* Engineering decisions */}
      <section className="bg-ink-50 py-20">
        <div className="wrap flex flex-col gap-10">
          <div className="flex max-w-[720px] flex-col gap-3">
            <p className="kicker text-teal-700">Engineering decisions</p>
            <SplitHeading text="The calls that shaped the product" className="text-[clamp(26px,3.2vw,36px)] font-semibold tracking-[-0.02em]" />
          </div>
          <RevealGroup className="grid gap-px overflow-hidden rounded-[18px] border border-ink-150 bg-ink-150 sm:grid-cols-2 lg:grid-cols-3">
            {c.features.map((f, i) => (
              <RevealItem key={f.title} className="flex flex-col gap-3 bg-white p-6">
                <span className="font-mono text-[12px] text-ink-500">{String(i + 1).padStart(2, "0")}</span>
                <strong className="text-[17px] leading-snug font-semibold">{f.title}</strong>
                <span className="text-[15px] leading-relaxed text-ink-600">{f.desc}</span>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Gallery: renders, recoloured photos, blueprints, app screens */}
      <section className="bg-white py-20">
        <div className="wrap flex flex-col gap-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SplitHeading text="Inside the build" className="text-[clamp(26px,3.2vw,36px)] font-semibold tracking-[-0.02em]" />
            <p className="font-mono text-[12px] text-ink-500">{hw.gallery.length + 1} {hw.gallery.length ? "views" : "view"}</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Reveal className="sm:col-span-2">
              <figure className="flex flex-col gap-3">
                <div className="relative aspect-[16/9] overflow-hidden rounded-[20px] bg-ink-850">
                  <Img src={hw.detailView} alt={`${c.name}: close-up of the assembled board`} sizes="(min-width: 1188px) 1140px, 100vw" className="absolute inset-0 h-full w-full object-cover" />
                </div>
                <figcaption className="flex flex-col gap-1 px-1">
                  <strong className="text-[15px]">Assembled board, close-up</strong>
                  <span className="text-sm text-ink-500">Component placement and routing on the production layout.</span>
                </figcaption>
              </figure>
            </Reveal>
            {hw.gallery.map((g, i) => (
              <Reveal key={g.src} delay={(i % 2) * 0.08}>
                <figure className="flex flex-col gap-3">
                  <div className={cn("relative overflow-hidden rounded-[20px]", g.kind === "screen" ? "grid aspect-[4/3] place-items-center bg-ink-75 py-6" : "aspect-[4/3] bg-ink-850")}>
                    {g.kind === "screen" ? (
                      <div className="relative h-full overflow-hidden rounded-[22px] border-[6px] border-ink-900 bg-white shadow-[0_30px_60px_-30px_rgb(17_16_19/0.5)]" style={{ aspectRatio: "9 / 19" }}>
                        <Img src={g.src} alt={`${c.name}: ${g.title}`} sizes="240px" className="absolute inset-0 h-full w-full object-cover object-top" />
                      </div>
                    ) : (
                      <Img src={g.src} alt={`${c.name}: ${g.title}`} sizes="(min-width: 640px) 560px, 100vw" className={cn("absolute inset-0 h-full w-full", g.kind === "drawing" ? "object-contain" : "object-cover")} />
                    )}
                  </div>
                  <figcaption className="flex flex-col gap-1 px-1">
                    <strong className="text-[15px]">{g.title}</strong>
                    <span className="text-sm leading-normal text-ink-500">{g.desc}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-ink-50 py-20">
        <div className="wrap flex flex-col gap-10">
          <div className="flex max-w-[720px] flex-col gap-3">
            <p className="kicker text-teal-700">How it was delivered</p>
            <SplitHeading text="From first sketch to working units" className="text-[clamp(26px,3.2vw,36px)] font-semibold tracking-[-0.02em]" />
          </div>
          <RevealGroup className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {hw.timeline.map((t, i) => (
              <RevealItem key={t.phase} className="flex flex-col gap-2 border-t-2 pt-4" style={{ borderColor: i === hw.timeline.length - 1 ? c.accent : "var(--color-ink-900)" }}>
                <span className="font-mono text-[12px] text-ink-500">{t.when}</span>
                <strong className="text-[16px] leading-snug font-semibold">{t.phase}</strong>
                <span className="text-[14px] leading-relaxed text-ink-600">{t.desc}</span>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Outcome + review + deliverables */}
      <section className="bg-white py-20">
        <div className="wrap grid gap-12 lg:grid-cols-[7fr_5fr]">
          <div className="flex flex-col gap-8">
            <Reveal className="flex flex-col gap-3">
              <p className="kicker text-teal-700">The outcome</p>
              <p className="text-[clamp(19px,2vw,24px)] leading-[1.5] text-pretty text-ink-800">{hw.outcome}</p>
            </Reveal>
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
          </div>
          <Reveal delay={0.15} className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <p className="kicker text-teal-700">What the client received</p>
              <ul className="flex flex-col divide-y divide-ink-150 border-y border-ink-150">
                {hw.deliverables.map((d) => (
                  <li key={d} className="flex gap-3 py-3 text-[15px] text-ink-700">
                    <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full" style={{ background: c.accent }} />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-3">
              <p className="kicker text-teal-700">Built with</p>
              <div className="flex flex-wrap gap-2">
                {hw.stack.map((s) => (
                  <span key={s} className="rounded-md border border-ink-150 bg-ink-50 px-2.5 py-1 font-mono text-[12px] text-ink-700">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-ink-50 py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[4fr_8fr]">
          <div className="flex flex-col gap-3">
            <p className="kicker text-teal-700">Questions clients ask</p>
            <SplitHeading text="Building something similar?" className="text-[clamp(26px,3.2vw,36px)] font-semibold tracking-[-0.02em]" />
          </div>
          <div className="flex flex-col divide-y divide-ink-150 border-y border-ink-150">
            {hw.faqs.map((f) => (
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

      {related.length > 0 && (
        <section className="bg-white py-20">
          <div className="wrap flex flex-col gap-8">
            <SplitHeading text="Related hardware" className="text-[clamp(26px,3.2vw,36px)] font-semibold tracking-[-0.02em]" />
            <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <RevealItem key={r.slug} className="h-full">
                  <WorkCard c={r} />
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>
      )}

      <section className="bg-white">
        <Link href={`/work/${next.slug}`} className="group wrap flex flex-wrap items-center justify-between gap-6 border-t border-ink-150 py-14">
          <span className="flex flex-col gap-2">
            <span className="kicker text-ink-500">Next hardware case study</span>
            <span className="text-[clamp(30px,4.6vw,58px)] leading-none font-semibold tracking-[-0.02em] transition-colors group-hover:text-teal-700">{next.name}</span>
          </span>
          <span className="grid size-14 place-items-center rounded-full bg-ink-900 text-xl text-white transition-transform duration-500 group-hover:translate-x-2">→</span>
        </Link>
      </section>

      <section className="bg-white pb-20">
        <div className="wrap">
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-[24px] bg-ink-900 p-8 text-white sm:p-10">
            <div className="flex flex-col gap-2">
              <p className="text-[clamp(22px,2.8vw,28px)] font-semibold tracking-[-0.01em]">Have a product like the {c.name}?</p>
              <p className="text-base text-ink-300">Send us your brief under NDA. An engineer replies within one working day with a first technical view.</p>
            </div>
            <Button href="/contact" arrow>
              Request a technical estimate
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
