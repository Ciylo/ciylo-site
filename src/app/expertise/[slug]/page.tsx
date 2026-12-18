import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { expertise, getExpertise } from "@/data/expertise";
import { getWork } from "@/data/work";
import { PageHero } from "@/components/PageHero";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { WorkCard } from "@/components/work/WorkCard";
import { FaqSection } from "@/components/work/CaseSections";
import { contactHref } from "@/lib/contact";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs, faqPage } from "@/lib/schema";

const h2 = "text-[clamp(28px,3.6vw,40px)] font-semibold tracking-[-0.02em]";

export function generateStaticParams() {
  return expertise.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/expertise/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const e = getExpertise(slug);
  if (!e) return {};
  return {
    title: { absolute: `${e.seoTitle} | Ciylo` },
    description: e.seoDescription,
    alternates: { canonical: `/expertise/${e.slug}` },
  };
}

export default async function ExpertisePage({ params }: PageProps<"/expertise/[slug]">) {
  const { slug } = await params;
  const e = getExpertise(slug);
  if (!e) notFound();

  const cases = e.cases.map(getWork).filter((c) => c !== undefined);
  const cta = contactHref({ inquiry: "new-project" });
  const others = expertise.filter((x) => x.slug !== e.slug);

  return (
    <>
      <JsonLd data={breadcrumbs([["Expertise", "/expertise"], [e.name, `/expertise/${e.slug}`]])} />
      <JsonLd data={faqPage(e.faqs)} />
      <PageHero kicker={`Expertise · ${e.name}`} title={e.title} lead={e.lead}>
        <Reveal delay={0.45} className="flex flex-wrap gap-3 pt-2">
          <Button href={cta} arrow>
            Discuss your product
          </Button>
          <Button href="#work" variant="ghost-dark">
            See the work ↓
          </Button>
        </Reveal>
      </PageHero>

      <section className="bg-white py-20">
        <div className="wrap flex flex-col gap-10">
          <div className="flex max-w-[720px] flex-col gap-3">
            <p className="kicker text-teal-700">What we do</p>
            <SplitHeading text="What you get from one team" className={h2} />
          </div>
          <RevealGroup className="grid gap-px overflow-hidden rounded-[18px] border border-ink-150 bg-ink-150 sm:grid-cols-2 lg:grid-cols-3">
            {e.capabilities.map((c, i) => (
              <RevealItem key={c.title} className="flex flex-col gap-3 bg-white p-6">
                <span className="font-mono text-[12px] text-ink-500">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-[17px] leading-snug font-semibold">{c.title}</h3>
                <p className="text-[15px] leading-relaxed text-ink-600">{c.desc}</p>
              </RevealItem>
            ))}
          </RevealGroup>
          <div className="flex flex-col gap-3">
            <p className="kicker text-teal-700">Silicon, tools and standards</p>
            <ul className="flex flex-wrap gap-2">
              {e.parts.map((p) => (
                <li key={p} className="rounded-md border border-ink-150 bg-ink-50 px-2.5 py-1 font-mono text-[12px] text-ink-700">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {cases.length > 0 && (
        <section id="work" className="scroll-mt-24 bg-ink-50 py-20">
          <div className="wrap flex flex-col gap-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SplitHeading text="Shipped with this" className={h2} />
              <Link href="/work" className="text-sm font-semibold text-teal-700 hover:underline">
                More case studies →
              </Link>
            </div>
            <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {cases.slice(0, 6).map((c) => (
                <RevealItem key={c.slug} className="h-full">
                  <WorkCard c={c} />
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>
      )}

      <FaqSection faqs={e.faqs} />

      <section className="bg-white py-20">
        <div className="wrap flex flex-col gap-10">
          <div className="flex flex-col gap-4">
            <p className="kicker text-teal-700">Related expertise</p>
            <ul className="flex flex-wrap gap-2">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/expertise/${o.slug}`} className="inline-flex rounded-full border border-ink-150 px-4 py-2 text-sm font-medium text-ink-700 transition-colors hover:border-ink-900 hover:text-ink-900">
                    {o.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-[28px] bg-teal-500 p-8 text-ink-900 sm:p-10">
            <div className="flex flex-col gap-2">
              <p className="text-[clamp(24px,3vw,30px)] font-semibold tracking-[-0.02em]">Have a product in mind?</p>
              <p className="text-base text-ink-900/80">Send us the idea or the schematic. We reply within one working day, under NDA if you need it.</p>
            </div>
            <Button href={cta} variant="dark" arrow>
              Start the conversation
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
