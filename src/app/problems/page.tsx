import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { ContactSection } from "@/components/home/ContactSection";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs } from "@/lib/schema";
import { problems } from "@/data/problems";
import { problemIcons } from "@/components/problems/icons";

export const metadata: Metadata = {
  title: "Problems We've Solved: Stories from Real Client Builds",
  description:
    "Real business problems and how Ciylo solved them: spreadsheets and manual reporting, handwritten paperwork, rented software, conflicting data, AI on sensitive data, costly hardware and insecure prototypes.",
  alternates: { canonical: "/problems" },
};

/** Blog index: one story per problem in src/data/problems.ts. Add a problem there and its story appears here. */
export default function ProblemsPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([["Problems we've solved", "/problems"]])} />
      <PageHero
        kicker="Problems we've solved"
        title="Real problems, for real customers. Here's how we solved them."
        accent={["solved", "them."]}
        lead="Each story starts with what the problem cost the customer, then what we built and what changed, with the project where we did it."
      />

      <section className="bg-ink-50 py-20">
        <div className="wrap">
          <RevealGroup className="grid gap-5 md:grid-cols-2">
            {problems.map((p) => {
              const Icon = problemIcons[p.icon];
              return (
                <RevealItem key={p.id} className="h-full">
                  <Link
                    href={`/problems/${p.slug}`}
                    className="group flex h-full flex-col gap-5 rounded-[24px] border border-ink-150 bg-white p-7 transition-[border-color,box-shadow] duration-300 hover:border-teal-500 hover:shadow-[0_24px_48px_-28px_rgb(17_16_19/0.35)]"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="inline-flex items-center gap-2.5 text-[14px] font-semibold text-teal-700">
                        <Icon className="size-5" strokeWidth={1.8} aria-hidden />
                        {p.label}
                      </span>
                      <span className="text-right">
                        <span className="block text-[24px] leading-none font-bold tracking-[-0.02em] text-ink-900">{p.metric.value}</span>
                        <span className="mt-1 block max-w-[180px] text-[12px] leading-snug text-ink-500">{p.metric.label}</span>
                      </span>
                    </div>
                    <h2 className="text-[22px] leading-snug font-bold tracking-[-0.015em] text-ink-900 group-hover:text-teal-800">{p.title}</h2>
                    <p className="text-[15px] leading-relaxed text-ink-600">{p.summary}</p>
                    <p className="mt-auto flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-ink-150 pt-4 text-[13px] text-ink-500">
                      Where we did it:
                      {p.cases.map((c) => (
                        <span key={c.slug} className="font-semibold text-ink-800">
                          {c.name}
                        </span>
                      ))}
                    </p>
                  </Link>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </section>

      <ContactSection heading="Got a problem like these?" />
    </>
  );
}
