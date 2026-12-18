import type { Metadata } from "next";
import Link from "next/link";
import { expertise } from "@/data/expertise";
import { PageHero } from "@/components/PageHero";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Embedded and IoT expertise",
  description: "ESP32, nRF52, STM32, LoRaWAN, cellular, RFID, PCB design, battery and wireless charging: the platforms Ciylo designs products on, with case studies.",
  alternates: { canonical: "/expertise" },
};

export default function ExpertiseIndex() {
  return (
    <>
      <JsonLd data={breadcrumbs([["Expertise", "/expertise"]])} />
      <PageHero
        kicker="Expertise"
        title="The platforms we build products on"
        lead="Each page covers what we design with a platform, the parts and tools we use, answers to the questions buyers ask, and the case studies that prove it."
      />
      <section className="bg-white py-20">
        <div className="wrap">
          <RevealGroup className="grid gap-px overflow-hidden rounded-[18px] border border-ink-150 bg-ink-150 sm:grid-cols-2 lg:grid-cols-3">
            {expertise.map((e) => (
              <RevealItem key={e.slug} className="bg-white">
                <Link href={`/expertise/${e.slug}`} className="group flex h-full flex-col gap-3 p-6 transition-colors hover:bg-ink-50">
                  <h2 className="text-[19px] leading-snug font-semibold">{e.name}</h2>
                  <p className="text-[15px] leading-relaxed text-ink-600">{e.lead}</p>
                  <span className="mt-auto pt-2 text-sm font-semibold text-teal-700 transition-transform group-hover:translate-x-1">Explore →</span>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>
    </>
  );
}
