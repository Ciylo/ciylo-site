import Link from "next/link";
import { reviews, reviewTotals, formatBudget } from "@/data/reviews";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";

function Stars() {
  return (
    <span className="font-mono text-[13px] tracking-[0.15em] text-ink-900" role="img" aria-label="5 out of 5 stars">
      ★★★★★
    </span>
  );
}

/**
 * Verified client reviews (src/data/reviews.ts), one card per review with the
 * project title and budget, the way review platforms present them.
 * `limit` shows the strongest few on the home page; /reviews shows all.
 */
export function Testimonials({ limit }: { limit?: number }) {
  const list = limit ? [...reviews].sort((a, b) => b.quote.length - a.quote.length).slice(0, limit) : reviews;
  return (
    <section id="reviews" className="relative overflow-hidden bg-ink-50 py-24">
      <div className="wrap flex flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex max-w-[680px] flex-col gap-3">
            <p className="kicker text-teal-700">Verified client reviews</p>
            <SplitHeading text="What clients say after the build." className="text-[clamp(30px,4vw,44px)] leading-[1.08] font-semibold tracking-[-0.02em]" />
          </div>
          <dl className="flex gap-8">
            <div className="flex flex-col">
              <dt className="font-mono text-[11px] tracking-wide text-ink-500 uppercase">Average</dt>
              <dd className="text-[28px] font-semibold">{reviewTotals.average.toFixed(1)} / 5</dd>
            </div>
            <div className="flex flex-col">
              <dt className="font-mono text-[11px] tracking-wide text-ink-500 uppercase">Reviews</dt>
              <dd className="text-[28px] font-semibold">{reviewTotals.count}</dd>
            </div>
            <div className="flex flex-col">
              <dt className="font-mono text-[11px] tracking-wide text-ink-500 uppercase">Reviewed budget</dt>
              <dd className="text-[28px] font-semibold">${Math.round(reviewTotals.budget / 1000)}k+</dd>
            </div>
          </dl>
        </div>
        <RevealGroup className="columns-1 gap-4 md:columns-2 lg:columns-3 [&>*]:mb-4">
          {list.map((r) => (
            <RevealItem key={r.id} className="break-inside-avoid">
              <figure className="flex flex-col gap-4 rounded-[18px] border border-ink-150 bg-white p-6">
                <div className="flex items-center justify-between gap-3">
                  <Stars />
                  <span className="font-mono text-[12px] text-ink-500">{formatBudget(r.budget)}</span>
                </div>
                <blockquote className="text-[16px] leading-relaxed text-ink-800">“{r.quote}”</blockquote>
                <figcaption className="border-t border-ink-150 pt-4 text-[13px] leading-snug text-ink-500">
                  <span className="font-mono text-[11px] tracking-wide uppercase">Project</span>
                  <br />
                  <span className="text-ink-800">{r.project}</span>
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </RevealGroup>
        {limit && (
          <Link href="/reviews" className="self-start border-b border-ink-900 pb-0.5 text-[15px] font-medium hover:text-teal-700">
            Read all {reviewTotals.count} reviews →
          </Link>
        )}
      </div>
    </section>
  );
}
