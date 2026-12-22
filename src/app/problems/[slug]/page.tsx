import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Img } from "@/components/ui/Img";
import { Button } from "@/components/ui/Button";
import { ContactSection } from "@/components/home/ContactSection";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs, problemArticle } from "@/lib/schema";
import { problems, getProblem, problemsPublished } from "@/data/problems";
import { getWork, type CaseStudy } from "@/data/work";
import { problemIcons } from "@/components/problems/icons";

export function generateStaticParams() {
  return problems.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/problems/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProblem(slug);
  if (!p) return {};
  const cover = getWork(p.cases[0].slug)?.cover;
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/problems/${p.slug}` },
    openGraph: { type: "article", publishedTime: problemsPublished, ...(cover ? { images: [{ url: cover }] } : {}) },
  };
}

const dateLabel = new Date(problemsPublished).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

/**
 * One "Problems we've solved" article. Everything on it comes from site data:
 * the problem (src/data/problems.ts) and the case studies it names (challenge,
 * approach, outcome, results), so a new story needs no new copy beyond the problem entry.
 */
export default async function ProblemArticle({ params }: PageProps<"/problems/[slug]">) {
  const { slug } = await params;
  const p = getProblem(slug);
  if (!p) notFound();

  const Icon = problemIcons[p.icon];
  const cases = p.cases.map((c) => getWork(c.slug)).filter((c): c is CaseStudy => c !== undefined);
  const others = problems.filter((q) => q.id !== p.id).slice(0, 3);
  const outcome = (c: CaseStudy) => c.hw?.outcome ?? c.sw?.outcome;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbs([["Problems we've solved", "/problems"], [p.label, `/problems/${p.slug}`]]),
          problemArticle({ title: p.title, summary: p.summary, slug: p.slug, published: problemsPublished, image: cases[0]?.cover }),
        ]}
      />

      {/* Header */}
      <section className="bg-ink-900 pt-40 pb-16 text-white sm:pt-44">
        <div className="wrap flex max-w-[860px] flex-col gap-6">
          <Link href="/problems" className="kicker inline-flex items-center gap-2 self-start text-ink-300 hover:text-teal-400">
            ← Problems we&apos;ve solved
          </Link>
          <span className="inline-flex items-center gap-2.5 self-start rounded-full bg-white/8 px-4 py-2 text-[14px] font-medium text-teal-300">
            <Icon className="size-4" strokeWidth={1.8} aria-hidden />
            {p.label}
          </span>
          <h1 className="text-[clamp(34px,5vw,58px)] leading-[1.06] font-bold tracking-[-0.025em] text-balance">{p.title}</h1>
          <p className="text-[19px] leading-relaxed text-ink-200">{p.summary}</p>
          <p className="text-[14px] text-ink-400">
            The Ciylo team · <time dateTime={problemsPublished}>{dateLabel}</time>
          </p>
        </div>
      </section>

      <article className="bg-white py-16">
        <div className="wrap flex max-w-[860px] flex-col gap-14">
          {/* The number */}
          <div className="flex flex-wrap items-end gap-x-6 gap-y-2 rounded-[24px] bg-teal-50 p-7">
            <span className="text-[clamp(40px,6vw,64px)] leading-none font-bold tracking-[-0.03em] text-teal-800">{p.metric.value}</span>
            <span className="pb-1 text-[17px] text-ink-700">{p.metric.label}</span>
          </div>

          <section className="flex flex-col gap-5">
            <h2 className="text-[28px] font-bold tracking-[-0.02em]">The problem</h2>
            <p className="text-[18px] leading-[1.7] text-ink-700">{p.story.context}</p>
            <Points heading="Before Ciylo" items={p.story.before} dot="bg-ink-300" />
          </section>

          <section className="flex flex-col gap-5">
            <h2 className="text-[28px] font-bold tracking-[-0.02em]">What we did</h2>
            <p className="text-[18px] leading-[1.7] text-ink-700">{p.did}</p>
            <Points heading="Step by step" items={p.story.did} dot="bg-teal-500" />
          </section>

          <section className="flex flex-col gap-5">
            <h2 className="text-[28px] font-bold tracking-[-0.02em]">What changed</h2>
            <dl className="grid gap-px overflow-hidden rounded-[20px] border border-ink-150 bg-ink-150 sm:grid-cols-3">
              {p.story.impact.map((m) => (
                <div key={m.label} className="flex flex-col gap-1.5 bg-white p-5">
                  <dt className="order-2 text-[14px] leading-snug text-ink-500">{m.label}</dt>
                  <dd className="text-[26px] leading-tight font-bold tracking-[-0.02em] text-teal-800">{m.value}</dd>
                </div>
              ))}
            </dl>
            <ul className="flex flex-col gap-3">
              {p.after.map((a) => (
                <li key={a} className="flex gap-3 text-[18px] leading-relaxed text-ink-800">
                  <span className="mt-[11px] size-2 shrink-0 rounded-full bg-teal-500" aria-hidden />
                  {a}
                </li>
              ))}
            </ul>
          </section>

          {/* Where we did it: the case studies, in their own words */}
          <section className="flex flex-col gap-8">
            <h2 className="text-[28px] font-bold tracking-[-0.02em]">Where we did it</h2>
            {cases.map((c) => (
              <div key={c.slug} className="overflow-hidden rounded-[24px] border border-ink-150">
                <Link href={`/work/${c.slug}`} className="group relative block aspect-[16/8] overflow-hidden bg-ink-850">
                  <Img
                    src={c.cover}
                    alt={`${c.name}: ${c.tagline}`}
                    sizes="(min-width: 900px) 860px, 100vw"
                    className={
                      c.coverFit === "contain"
                        ? "absolute inset-0 h-full w-full object-contain p-4"
                        : "absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    }
                  />
                </Link>
                <div className="flex flex-col gap-6 p-6 sm:p-8">
                  <div className="flex flex-col gap-1">
                    <p className="kicker text-teal-700">
                      {c.industry} · {c.kind === "hardware" ? "Hardware" : "Software"}
                    </p>
                    <h3 className="text-[24px] font-bold tracking-[-0.015em]">
                      {c.name}
                      <span className="text-ink-500">: {c.tagline}</span>
                    </h3>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h4 className="text-[15px] font-semibold text-ink-900">The challenge</h4>
                    <p className="text-[16px] leading-[1.7] text-ink-600">{c.challenge}</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h4 className="text-[15px] font-semibold text-ink-900">What we built</h4>
                    <p className="text-[16px] leading-[1.7] text-ink-600">{c.approach}</p>
                  </div>
                  {outcome(c) && (
                    <div className="flex flex-col gap-2">
                      <h4 className="text-[15px] font-semibold text-ink-900">The outcome</h4>
                      <p className="text-[16px] leading-[1.7] text-ink-600">{outcome(c)}</p>
                    </div>
                  )}
                  {c.highlights && c.highlights.length > 0 && (
                    <dl className="grid gap-px overflow-hidden rounded-[16px] border border-ink-150 bg-ink-150 sm:grid-cols-3">
                      {c.highlights.slice(0, 3).map((h) => (
                        <div key={h.label} className="flex flex-col gap-1 bg-white p-4">
                          <dt className="order-2 text-[13px] leading-snug text-ink-500">{h.label}</dt>
                          <dd className="text-[22px] font-bold tracking-[-0.02em] text-ink-900">{h.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  <Link href={`/work/${c.slug}`} className="self-start text-[15px] font-semibold text-teal-700 hover:text-teal-800">
                    Read the {c.name} case study →
                  </Link>
                </div>
              </div>
            ))}
          </section>

          <div className="flex flex-col items-start gap-4 rounded-[24px] bg-ink-900 p-8 text-white">
            <p className="text-[24px] leading-tight font-bold tracking-[-0.02em]">Facing the same problem?</p>
            <p className="text-[16px] text-ink-300">The first consultation is free, and we sign your NDA before you share details.</p>
            <Button href="/contact" flood magnetic={false}>
              Get a free consultation
            </Button>
          </div>
        </div>
      </article>

      {/* More stories */}
      <section className="bg-ink-50 py-16">
        <div className="wrap flex flex-col gap-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-[28px] font-bold tracking-[-0.02em]">More problems we&apos;ve solved</h2>
            <Link href="/problems" className="text-[15px] font-semibold text-teal-700 hover:text-teal-800">
              All stories →
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {others.map((q) => (
              <Link
                key={q.id}
                href={`/problems/${q.slug}`}
                className="flex flex-col gap-3 rounded-[20px] border border-ink-150 bg-white p-6 transition-colors hover:border-teal-500"
              >
                <span className="text-[13px] font-semibold text-teal-700">{q.label}</span>
                <span className="text-[17px] leading-snug font-semibold text-ink-900">{q.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactSection heading="Tell us what's slowing you down." />
    </>
  );
}

function Points({ heading, items, dot }: { heading: string; items: string[]; dot: string }) {
  return (
    <div className="flex flex-col gap-3 rounded-[20px] bg-ink-50 p-6">
      <h3 className="text-[15px] font-semibold text-ink-900">{heading}</h3>
      <ul className="flex flex-col gap-2.5">
        {items.map((t) => (
          <li key={t} className="flex gap-3 text-[16px] leading-relaxed text-ink-700">
            <span className={`mt-[9px] size-1.5 shrink-0 rounded-full ${dot}`} aria-hidden />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
