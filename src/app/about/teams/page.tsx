import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CiylotronGrid } from "@/components/about/CiylotronGrid";
import { Moments } from "@/components/about/Moments";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Button } from "@/components/ui/Button";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { advisors, ciylotrons, disciplines, inDiscipline } from "@/data/team";
import { Cpu, Lock, Radio, Server, Smartphone } from "lucide-react";
import { site } from "@/data/site";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Teams · The Ciylotrons",
  description: `Meet the Ciylotrons: a ${site.teamSize}-person team of embedded, PCB, firmware, software, AI, QA, design and growth engineers at Ciylo's studio in Lahore.`,
  alternates: { canonical: "/about/teams" },
};

const advisorIcon = { cpu: Cpu, radio: Radio, server: Server, smartphone: Smartphone } as const;

const blurbs: Record<string, string> = {
  Hardware: "PCB design, embedded firmware and the lab bench.",
  Software: "Web, mobile, SaaS and the systems behind them.",
  AI: "LLMs, agents, vision and predictive models.",
  Design: "Product, UI/UX and brand that people remember.",
  Growth: "Delivery, business development and search.",
};

export default function TeamsPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([["About", "/about"], ["Teams", "/about/teams"]])} />
      <PageHero
        kicker={`About · ${site.teamSize} Ciylotrons`}
        title="Meet the teams."
        accent={["teams."]}
        lead="Five disciplines, one CiyloCore. Every Ciylotron owns a domain and has the creative freedom to lead beyond it."
      />
      <section className="bg-white pt-16">
        <RevealGroup className="wrap grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {disciplines.map((d) => (
            <RevealItem key={d} className="rounded-[20px] bg-ink-50 p-5">
              <p className="kicker text-teal-700">{d}</p>
              <p className="mt-2 text-3xl font-semibold tracking-[-0.02em]">{ciylotrons.filter((p) => inDiscipline(p, d)).length}</p>
              <p className="mt-1 text-[13px] leading-snug text-ink-500">{blurbs[d]}</p>
            </RevealItem>
          ))}
          <RevealItem>
            <a href="#advisors" className="group block h-full rounded-[20px] bg-ink-900 p-5 text-white transition-colors hover:bg-ink-800">
              <p className="kicker text-teal-400">Advisors</p>
              <p className="mt-2 text-3xl font-semibold tracking-[-0.02em]">{advisors.length}</p>
              <p className="mt-1 text-[13px] leading-snug text-ink-200">
                Senior engineers with 10+ years each <span aria-hidden className="inline-block transition-transform group-hover:translate-y-0.5">↓</span>
              </p>
            </a>
          </RevealItem>
        </RevealGroup>
      </section>

      {/* Senior advisors: under NDA with their employers, so no names or photos */}
      <section id="advisors" className="scroll-mt-24 bg-white pt-16">
        <div className="wrap flex flex-col gap-8">
          <div className="grid gap-4 lg:grid-cols-[5fr_7fr] lg:items-end">
            <div className="flex flex-col gap-3">
              <p className="kicker text-teal-700">Senior advisors</p>
              <SplitHeading
                text="A decade and more in the room."
                className="text-[clamp(28px,3.6vw,40px)] leading-[1.08] font-semibold tracking-[-0.02em]"
              />
            </div>
            <p className="max-w-[560px] text-[15px] leading-relaxed text-ink-500">
              Four senior engineers review our hardware and software architecture at the points where mistakes cost the most.
              They work under NDA with their own employers, so we keep their names and photos private.
            </p>
          </div>
          <RevealGroup className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {advisors.map((a) => {
              const Icon = advisorIcon[a.icon];
              return (
                <RevealItem key={a.title} className="flex flex-col gap-4 rounded-[22px] border border-ink-100 bg-ink-50 p-6">
                  <div className="flex items-center justify-between">
                    <span aria-hidden className="grid size-12 place-items-center rounded-2xl bg-ink-900 text-teal-400">
                      <Icon className="size-5" strokeWidth={1.75} />
                    </span>
                    <span className="kicker text-ink-500">{a.area}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-lg leading-snug font-semibold tracking-[-0.01em]">{a.title}</h3>
                    <p className="font-mono text-[12px] text-teal-700">{a.years}</p>
                  </div>
                  <p className="text-[14px] leading-relaxed text-ink-600">{a.focus}</p>
                  <ul className="flex flex-wrap gap-1.5">
                    {a.skills.map((k) => (
                      <li key={k} className="rounded-full border border-ink-150 bg-white px-2.5 py-1 text-[12px] font-medium text-ink-700">
                        {k}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-auto flex items-center gap-1.5 border-t border-ink-150 pt-4 text-[12px] text-ink-500">
                    <Lock aria-hidden className="size-3.5" /> Name withheld under NDA
                  </p>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="wrap flex flex-col gap-6">
          <p className="text-sm text-ink-500">
            Showing {ciylotrons.length} of {site.teamSize} Ciylotrons. A ★ marks a Performer or Employee of the Month.
          </p>
          <CiylotronGrid />
        </div>
      </section>
      <section className="overflow-hidden bg-ink-900 py-24 text-white">
        <div className="wrap flex flex-col gap-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SplitHeading text="Off the clock" className="text-[clamp(28px,3.6vw,42px)] font-semibold tracking-[-0.02em]" />
            <Button href="/careers" arrow size="md">
              Join the team
            </Button>
          </div>
          <Moments limit={6} />
        </div>
      </section>
    </>
  );
}
