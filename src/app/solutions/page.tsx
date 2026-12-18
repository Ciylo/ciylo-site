import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { DiagramThumb } from "@/components/diagram/DiagramThumb";
import { diagrams } from "@/data/diagrams";
import { Tilt } from "@/components/ui/Tilt";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { ContactSection } from "@/components/home/ContactSection";
import { solutions } from "@/data/solutions";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Packaged offerings from Ciylo, built on hardware and software we've engineered before: remote site monitoring, wearable health monitoring and a self-service kiosk platform.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([["Solutions", "/solutions"]])} />
      <PageHero
        kicker="Solutions · Packaged"
        title="Proven building blocks, shipped as one package."
        accent={["one", "package."]}
        lead="Each solution bundles the hardware, firmware, app and cloud we've engineered before, so you start from a working base and tailor it to your operation."
      />
      <section className="bg-white py-20">
        <RevealGroup className="wrap grid gap-5 lg:grid-cols-3">
          {solutions.map((s, idx) => (
            <RevealItem key={s.slug} className="h-full">
              <Tilt className="h-full rounded-3xl" max={5}>
                <Link
                  href={`/solutions/${s.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl bg-ink-900 text-white shadow-[0_30px_60px_-40px_rgb(17_16_19/0.6)] transition-shadow duration-500 hover:shadow-[0_40px_80px_-30px_rgb(17_16_19/0.3)]"
                >
                  <div className="relative grid aspect-[4/3] place-items-center overflow-hidden border-b border-ink-700/70 px-5 pt-10 pb-4">
                    <DiagramThumb
                      diagram={diagrams[s.slug]}
                      className="relative"
                    />
                    <span className="absolute top-4 left-4 rounded-full bg-teal-500 px-3 py-1 font-semibold text-[11px] text-ink-900">
                      0{idx + 1}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-7">
                    <strong className="text-2xl tracking-[-0.02em]">
                      {s.name}
                    </strong>
                    <p className="text-[15px] leading-relaxed text-ink-200">
                      {s.short}
                    </p>
                    <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
                      {["Hardware", "Firmware", "App", "Cloud"].map((l) => (
                        <span
                          key={l}
                          className="rounded-full border border-ink-600 px-2.5 py-1 font-semibold text-[11px] text-ink-200"
                        >
                          {l}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </Tilt>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>
      <ContactSection heading="Need a solution we haven't packaged yet?" />
    </>
  );
}
