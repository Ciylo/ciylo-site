import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Testimonials } from "@/components/home/Testimonials";
import { ContactSection } from "@/components/home/ContactSection";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs } from "@/lib/schema";
import { reviews, reviewTotals } from "@/data/reviews";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Client Reviews: PCB, Firmware & Product Development",
  description: `${reviewTotals.count} verified 5-star client reviews for Ciylo's PCB layout, embedded firmware, CAD and product development work, with project budgets.`,
  alternates: { canonical: "/reviews" },
};

const aggregate = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  aggregateRating: { "@type": "AggregateRating", ratingValue: 5, bestRating: 5, reviewCount: reviewTotals.count },
  review: reviews.map((r) => ({
    "@type": "Review",
    name: r.project,
    reviewBody: r.quote,
    reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 },
    author: { "@type": "Organization", name: "Verified client" },
  })),
};

export default function ReviewsPage() {
  return (
    <>
      <JsonLd data={[breadcrumbs([["Reviews", "/reviews"]]), aggregate]} />
      <PageHero
        kicker={`Reviews · ${reviewTotals.count} verified`}
        title="Every review is 5 stars. Here they all are."
        accent={["5", "stars."]}
        lead="Reviews left by clients after PCB layout, firmware, CAD and full product builds. Project titles and budgets are shown as the clients posted them."
      />
      <Testimonials />
      <ContactSection heading="Want to be our next 5-star review?" />
    </>
  );
}
