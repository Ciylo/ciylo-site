import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/PageHero";
import { WorkGrid } from "@/components/work/WorkGrid";
import { WorkCard } from "@/components/work/WorkCard";
import { ContactSection } from "@/components/home/ContactSection";
import { HardwareProof } from "@/components/hardware/HardwareProof";
import { Testimonials } from "@/components/home/Testimonials";
import { work } from "@/data/work";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Case Studies: Custom Electronics, IoT Hardware, AI & SaaS",
  description:
    "Hardware case studies (PCB design, embedded firmware, BLE, LoRaWAN, LTE-M, RFID, wearables, enclosures) plus AI and SaaS platforms built by Ciylo.",
  alternates: { canonical: "/work" },
};

function StaticGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {work.map((c) => (
        <WorkCard key={c.slug} c={c} />
      ))}
    </div>
  );
}

export default function WorkPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([["Work", "/work"]])} />
      <PageHero
        kicker="Case studies"
        title="Devices, firmware and platforms built for real use."
        accent={["real", "use."]}
        lead="Circuit boards, firmware, enclosures, apps and AI systems Ciylotrons have engineered for clients across the US, UK, Europe and the Middle East. A selection of what we can show publicly."
      />
      <section className="bg-white py-20">
        <div className="wrap">
          <h2 className="sr-only">All case studies</h2>
          <Suspense fallback={<StaticGrid />}>
            <WorkGrid />
          </Suspense>
        </div>
      </section>
      <HardwareProof tone="dark" />
      <Testimonials limit={6} />
      <ContactSection heading="Have a product like these in mind?" />
    </>
  );
}
