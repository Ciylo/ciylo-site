import Link from "next/link";
import { Check } from "lucide-react";
import { freeOffers } from "@/data/usp";
import { Button } from "@/components/ui/Button";

/** "Free before you pay anything": the software PoC and hardware head start, side by side. */
export function FreeOffer({ id = "free" }: { id?: string }) {
  return (
    <section id={id} className="bg-white py-20 font-display">
      <div className="wrap flex flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex max-w-[680px] flex-col gap-3">
            <p className="kicker text-teal-700">Free before you pay anything</p>
            <h2 className="text-[clamp(30px,4vw,46px)] leading-[1.08] font-bold tracking-[-0.02em] text-ink-900">
              See it working before you pay for the build.
            </h2>
            <p className="text-[17px] leading-relaxed text-ink-600">{freeOffers.intro}</p>
          </div>
          <Button href="/contact" arrow flood>
            Get a free consultation
          </Button>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {[...freeOffers.tracks].sort((a, b) => Number(b.id === "hardware") - Number(a.id === "hardware")).map((t) => (
            <div key={t.id} className="flex flex-col gap-6 rounded-[28px] border border-ink-150 bg-ink-50 p-6 sm:p-8">
              <div className="flex flex-col gap-1">
                <span className="text-[14px] font-semibold tracking-wide text-ink-500 uppercase">{t.name}</span>
                <span className="text-[26px] font-bold tracking-[-0.02em] text-ink-900">{t.lead}</span>
              </div>
              <ol className="flex flex-col gap-4">
                {t.steps.map((s) => (
                  <li key={s.title} className="grid grid-cols-[28px_1fr] gap-3">
                    <span className="grid size-7 place-items-center rounded-full bg-teal-500 text-ink-900">
                      <Check className="size-4" strokeWidth={2.5} aria-hidden />
                    </span>
                    <span className="flex flex-col gap-0.5">
                      <strong className="text-[16px] text-ink-900">{s.title}</strong>
                      <span className="text-[15px] leading-relaxed text-ink-600">{s.desc}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <div className="mt-auto flex flex-col gap-3 border-t border-ink-150 pt-5 text-[15px]">
                <p>
                  <span className="text-ink-500">Paid work starts at: </span>
                  <strong className="text-ink-900">{t.paid}</strong>
                </p>
                <Link href={`/work/${t.proof.slug}`} className="text-ink-600 hover:text-teal-700">
                  {t.proof.text} <span className="font-semibold text-teal-700">See the case →</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
