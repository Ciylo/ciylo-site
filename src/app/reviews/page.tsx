import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Testimonials } from "@/components/home/Testimonials";
import { ContactSection } from "@/components/home/ContactSection";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Client Reviews: PCB, Firmware & Product Development",
  description: `5-star client reviews for Ciylo's PCB layout, embedded firmware, CAD and product development work, with project budgets.`,
  alternates: { canonical: "/reviews" },
};


export default function ReviewsPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([["Reviews", "/reviews"]])} />
      <PageHero
        kicker="Client reviews"
        title="Five stars, project after project."
        accent={["Five", "stars,"]}
        lead="Reviews left by clients after PCB layout, firmware, CAD and full product builds. Budgets are as posted; project titles are shortened, and quotes credit the team rather than individuals."
      />
      <Testimonials />
      <ContactSection heading="Want to be our next 5-star review?" />
    </>
  );
}
