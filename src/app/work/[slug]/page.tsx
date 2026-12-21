import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { work, getWork } from "@/data/work";
import { getService } from "@/data/services";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Img } from "@/components/ui/Img";
import { Button } from "@/components/ui/Button";
import { CoverParallax } from "@/components/work/CoverParallax";
import { WorkCard } from "@/components/work/WorkCard";
import { cn } from "@/lib/cn";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs, caseStudy, faqPage } from "@/lib/schema";
import { HardwareCase } from "@/components/hardware/HardwareCase";
import { ProblemSolved } from "@/components/problems/ProblemSolved";
import { ResultsBand, ArchitectureSection, DecisionsSection, TimelineSection, OutcomeSection, FaqSection } from "@/components/work/CaseSections";

export function generateStaticParams() {
  return work.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getWork(slug);
  if (!c) return {};
  return {
    title: c.hw?.seoTitle ?? c.sw?.seoTitle ?? `${c.name}: ${c.tagline}`,
    description: c.hw?.seoDescription ?? c.sw?.seoDescription ?? c.summary,
    alternates: { canonical: `/work/${c.slug}` },
    openGraph: { images: [{ url: c.cover }] },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const c = getWork(slug);
  if (!c) notFound();

  if (c.kind === "hardware" && c.hw) {
    return (
      <>
        <JsonLd data={[breadcrumbs([["Work", "/work"], [c.name, `/work/${c.slug}`]]), caseStudy(c), faqPage(c.hw.faqs)]} />
        <HardwareCase c={c} />
      </>
    );
  }

  const idx = work.indexOf(c);
  const next = work[(idx + 1) % work.length];
  const related = work.filter((w) => w.slug !== c.slug && w.services.some((s) => c.services.includes(s))).slice(0, 3);
  const phoneScreens = c.slug === "i-hospice";

  return (
    <>
      <JsonLd data={[breadcrumbs([["Work", "/work"], [c.name, `/work/${c.slug}`]]), caseStudy(c), ...(c.sw ? [faqPage(c.sw.faqs)] : [])]} />
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-ink-900 pt-40 pb-28 text-white sm:pt-44 sm:pb-32">
        <div className="wrap flex flex-col gap-6">
          <Reveal immediate>
            <Link href="/work" className="kicker inline-flex items-center gap-2 text-ink-300 hover:text-teal-400">
              ← All work
            </Link>
          </Reveal>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div className="flex max-w-[780px] flex-col gap-4">
              <Reveal immediate delay={0.05}>
                <p className="kicker text-teal-500">
                  {c.industry} · {c.platforms.join(" · ")}
                </p>
              </Reveal>
              <SplitHeading
                as="h1"
                immediate
                text={c.name}
                className="text-[clamp(44px,8vw,96px)] leading-[0.95] font-semibold tracking-[-0.02em]"
              />
              <Reveal immediate delay={0.25}>
                <p className="text-[clamp(20px,2.4vw,28px)] leading-snug font-semibold text-ink-200">{c.tagline}</p>
              </Reveal>
              {(c.status || c.url) && (
                <Reveal immediate delay={0.3} className="flex flex-wrap items-center gap-3 text-sm">
                  {c.status && (
                    <span className="inline-flex items-center gap-2 rounded-full border border-ink-600 px-3.5 py-1.5 text-ink-200">
                      <span className={cn("size-2 rounded-full", c.status === "Live" ? "bg-teal-500" : "bg-ink-400")} aria-hidden />
                      {c.status}
                    </span>
                  )}
                  {c.url && (
                    <a href={c.url} target="_blank" rel="noopener noreferrer" className="text-ink-200 underline decoration-ink-600 underline-offset-4 hover:text-teal-400">
                      {c.url.replace(/^https?:\/\//, "")} ↗
                    </a>
                  )}
                </Reveal>
              )}
            </div>
            <Reveal immediate delay={0.35} className="flex flex-wrap gap-2">
              {c.services.map((id) => {
                const s = getService(id);
                return s ? (
                  <Link
                    key={id}
                    href={`/services#${id}`}
                    className="rounded-full border border-ink-600 px-3.5 py-1.5 text-[13px] text-ink-200 transition-colors hover:border-teal-500 hover:text-teal-400"
                  >
                    {s.name}
                  </Link>
                ) : null;
              })}
            </Reveal>
          </div>
        </div>
      </section>

      <div className="relative z-10 bg-white pb-6">
        <CoverParallax c={c} />
      </div>

      {/* Overview */}
      <section className="bg-white py-20">
        <div className="wrap grid gap-12 lg:grid-cols-[4fr_8fr]">
          <Reveal className="flex flex-col gap-3">
            <p className="kicker text-teal-700">Overview</p>
            {c.logo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={c.logo} alt={`${c.name} logo`} className="h-10 w-auto self-start" />
            )}
          </Reveal>
          <div className="flex flex-col gap-10">
            <Reveal>
              <p className="text-[clamp(20px,2.2vw,26px)] leading-[1.45] font-medium tracking-[-0.01em] text-pretty">{c.intro}</p>
            </Reveal>
            <div className="grid gap-8 sm:grid-cols-2">
              <Reveal className="flex flex-col gap-3 border-t border-ink-150 pt-5">
                <p className="kicker text-ink-500">The challenge</p>
                <p className="text-[15px] leading-relaxed text-ink-600">{c.challenge}</p>
              </Reveal>
              <Reveal delay={0.1} className="flex flex-col gap-3 border-t border-ink-150 pt-5">
                <p className="kicker text-ink-500">What we built</p>
                <p className="text-[15px] leading-relaxed text-ink-600">{c.approach}</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <ProblemSolved slug={c.slug} />

      {c.highlights && <ResultsBand items={c.highlights} accent={c.accent} />}

      {/* Features */}
      <section className="bg-ink-50 py-20">
        <div className="wrap flex flex-col gap-10">
          <SplitHeading
            text="Core features"
            className="text-[clamp(28px,3.6vw,40px)] font-semibold tracking-[-0.02em]"
          />
          <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.features.map((f, i) => (
              <RevealItem
                key={f.title}
                className="group flex flex-col gap-3 rounded-[22px] border border-ink-100 bg-white p-6 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgb(17_16_19/0.35)]"
              >
                <span className="font-semibold text-xs" style={{ color: c.accent }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <strong className="text-lg tracking-[-0.01em]">{f.title}</strong>
                <span className="text-[15px] leading-relaxed text-ink-600">{f.desc}</span>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Screens */}
      <section className="bg-white py-20">
        <div className="wrap flex flex-col gap-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SplitHeading
              text="Inside the product"
              className="text-[clamp(28px,3.6vw,40px)] font-semibold tracking-[-0.02em]"
            />
            {c.screens.length > 0 && <p className="text-sm text-ink-500">{c.screens.length} screens</p>}
          </div>
          <div className={cn("grid gap-5", phoneScreens ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5" : "sm:grid-cols-2")}>
            {c.screens.map((s, i) => {
              const wide = !phoneScreens && i % 5 === 0;
              return (
                <Reveal key={s.src + i} delay={(i % 2) * 0.08} className={cn(wide && "sm:col-span-2")}>
                  <figure className="group flex flex-col gap-3">
                    <div
                      className={cn(
                        "relative overflow-hidden rounded-[22px]",
                        phoneScreens ? "aspect-[375/812] bg-ink-75" : wide ? "aspect-[16/9]" : "aspect-[4/3]",
                        !phoneScreens && (c.stage === "dark" && c.coverFit === "contain" ? "bg-ink-850" : "bg-ink-75"),
                      )}
                    >
                      <Img
                        src={s.src}
                        alt={`${c.name}: ${s.title}`}
                        sizes={phoneScreens ? "240px" : wide ? "(min-width: 1188px) 1140px, 100vw" : "(min-width: 640px) 560px, 100vw"}
                        className={cn(
                          "absolute inset-0 h-full w-full transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]",
                          phoneScreens ? "object-cover object-top" : c.coverFit === "cover" ? "object-cover object-top" : "object-contain",
                        )}
                      />
                    </div>
                    <figcaption className="flex flex-col gap-1 px-1">
                      <strong className="text-[15px]">{s.title}</strong>
                      {s.desc && <span className="text-sm leading-normal text-ink-500">{s.desc}</span>}
                    </figcaption>
                  </figure>
                </Reveal>
              );
            })}
            {c.screens.length < 2 && (
              <div className={cn("grid min-h-[220px] place-items-center rounded-[22px] border-2 border-dashed border-ink-150 p-8 text-center sm:col-span-2")}>
                <p className="flex flex-col gap-1">
                  <strong className="text-[15px]">More screens coming soon</strong>
                  <span className="text-sm text-ink-500">Product screens for {c.name} are being prepared.</span>
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {c.sw && (
        <>
          <ArchitectureSection diagram={c.sw.architecture} />
          <DecisionsSection items={c.sw.decisions} />
          <TimelineSection items={c.sw.timeline} accent={c.accent} title="From first workshop to launch" />
          <OutcomeSection outcome={c.sw.outcome} deliverables={c.sw.deliverables} stack={c.sw.stack} accent={c.accent} />
          <FaqSection faqs={c.sw.faqs} />
        </>
      )}

      {/* Related + next */}
      {related.length > 0 && (
        <section className="bg-ink-50 py-20">
          <div className="wrap flex flex-col gap-8">
            <SplitHeading
              text="Related work"
              className="text-[clamp(28px,3.6vw,40px)] font-semibold tracking-[-0.02em]"
            />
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
        <Link
          href={`/work/${next.slug}`}
          className="group wrap flex flex-wrap items-center justify-between gap-6 border-t border-ink-150 py-14"
        >
          <span className="flex flex-col gap-2">
            <span className="kicker text-ink-500">Next case study</span>
            <span className="text-[clamp(32px,5vw,64px)] leading-none font-semibold tracking-[-0.02em] transition-colors group-hover:text-teal-700">
              {next.name}
            </span>
          </span>
          <span className="grid size-16 place-items-center rounded-full bg-ink-900 text-2xl text-teal-500 transition-transform duration-500 group-hover:translate-x-2 group-hover:-rotate-45">
            →
          </span>
        </Link>
      </section>

      <section className="bg-white pb-20">
        <div className="wrap">
          <div className="relative flex flex-wrap items-center justify-between gap-6 overflow-hidden rounded-[28px] bg-teal-500 p-8 text-ink-900 sm:p-10">
            <div className="flex flex-col gap-2">
              <p className="text-[clamp(24px,3vw,30px)] font-semibold tracking-[-0.02em]">Building something like {c.name}?</p>
              <p className="text-base text-ink-900/80">The first consultation is free, and so is a working proof of concept. We reply within one working day.</p>
            </div>
            <Button href="/contact" variant="dark" arrow>
              Get a free consultation
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
