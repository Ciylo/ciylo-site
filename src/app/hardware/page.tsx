import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { Img } from "@/components/ui/Img";
import { Button } from "@/components/ui/Button";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { HardwareRail } from "@/components/hardware/HardwareRail";
import { HardwareProof } from "@/components/hardware/HardwareProof";
import { Lab } from "@/components/home/Lab";
import { Testimonials } from "@/components/home/Testimonials";
import { ContactSection } from "@/components/home/ContactSection";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs, faqPage } from "@/lib/schema";
import { services } from "@/data/services";
import { freeOffers } from "@/data/usp";
import { hardwareFaqs } from "@/data/hardware-faq";

export const metadata: Metadata = {
  title: "Hardware Product Development: PCB Design, Firmware & Enclosures",
  description:
    "Ciylo takes electronic products from idea to factory-ready files: feasibility, schematics, PCB layout, embedded firmware, enclosures, certification-ready design and the app and cloud on top. Free hardware head start before you pay.",
  alternates: { canonical: "/hardware" },
};

const hardwareServices = services.filter((s) => s.group === "Hardware");
const headStart = freeOffers.tracks.find((t) => t.id === "hardware")!;

/** What a hardware buyer gets out of each phase, in the order they happen. */
const pipeline = [
  { n: "01", title: "Feasibility", out: "Block diagram, part picks, power budget, unit-cost estimate" },
  { n: "02", title: "Schematic & PCB", out: "Schematics, multi-layer layout, BOM, DFM-checked Gerbers" },
  { n: "03", title: "Firmware", out: "Drivers, RTOS app, low-power tuning, secure OTA" },
  { n: "04", title: "Enclosure", out: "CAD, exploded views, STEP files, IP-rated sealing" },
  { n: "05", title: "App & cloud", out: "BLE or Wi-Fi app, dashboard, device fleet backend" },
  { n: "06", title: "Hand-off", out: "Pre-compliance results, production files, EMS support" },
];

export default function HardwarePage() {
  return (
    <>
      <JsonLd data={[breadcrumbs([["Hardware", "/hardware"]]), faqPage(hardwareFaqs)]} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-ink-900 pt-36 pb-20 text-white sm:pt-40">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_60%_at_78%_40%,rgb(0_201_167/0.18),transparent_70%)]"
        />
        <div className="wrap grid items-center gap-14 lg:grid-cols-[6fr_5fr]">
          <div className="flex flex-col items-start gap-7">
            <p className="hero-in inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-[14px] font-medium text-ink-100">
              <span className="size-2 rounded-full bg-lime-400" aria-hidden />
              Ciylo Hardware Lab · Lahore
            </p>
            <SplitHeading
              as="h1"
              immediate
              delay={0.1}
              text="Hardware engineering that gets your device to the factory."
              accent={["factory."]}
              className="text-[clamp(40px,5.6vw,76px)] leading-[1.02] font-bold tracking-[-0.03em]"
            />
            <p className="hero-in max-w-[600px] text-[19px] leading-relaxed text-ink-200 [--hd:0.4s]">
              Feasibility, schematics, PCB layout, firmware and enclosures, plus the app and cloud the device talks to.
              One team carries your product from the first sketch to production files your manufacturer can build from.
            </p>
            <div className="hero-in flex flex-wrap gap-4 [--hd:0.55s]">
              <Button href="/contact?service=hardware" size="lg" flood>
                Get a free hardware head start
              </Button>
              <Button href="#hardware-work" variant="ghost-dark" size="lg" flood>
                See the work
              </Button>
            </div>
            <ul className="hero-in flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-ink-200 [--hd:0.7s]">
              {["NDA before details", "You own every file", "Designed for certification"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check className="size-4 text-teal-400" strokeWidth={2.5} aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Render collage */}
          <div className="hero-in relative grid grid-cols-2 gap-4 [--hd:0.3s]" aria-hidden>
            <div className="col-span-2 overflow-hidden rounded-[26px] border border-ink-700">
              <Img src="/images/work/mangocare/cover.webp" alt="" sizes="(min-width:1024px) 520px, 100vw" loading="eager" fetchPriority="high" className="aspect-[16/10] w-full object-cover" />
            </div>
            <div className="overflow-hidden rounded-[22px] border border-ink-700">
              <Img src="/images/work/rfid-pallet-tracker/cover.webp" alt="" sizes="260px" loading="eager" className="aspect-[4/3] w-full object-cover" />
            </div>
            <div className="overflow-hidden rounded-[22px] border border-ink-700">
              <Img src="/images/work/lorawan-fire-risk-monitoring/cover.webp" alt="" sizes="260px" loading="eager" className="aspect-[4/3] w-full object-cover" />
            </div>
            <div className="absolute -bottom-5 -left-4 rounded-2xl bg-white px-5 py-4 text-ink-900 shadow-pop sm:-left-8">
              <p className="text-[28px] leading-none font-bold tracking-[-0.02em] text-teal-700">~50%</p>
              <p className="mt-1 max-w-[180px] text-[13px] leading-snug text-ink-600">lower cost per band than the off-the-shelf estimate on MangoCare</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pipeline strip */}
      <section className="border-b border-ink-150 bg-white py-16">
        <div className="wrap flex flex-col gap-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="max-w-[640px] text-[clamp(26px,3.2vw,38px)] leading-[1.1] font-bold tracking-[-0.02em]">
              Six phases, one team. Take all of them, or only the one you&apos;re stuck on.
            </h2>
            <Link href="/#process" className="text-[15px] font-semibold text-teal-700 hover:text-teal-800">
              How a build moves →
            </Link>
          </div>
          <RevealGroup className="grid gap-px overflow-hidden rounded-[22px] border border-ink-150 bg-ink-150 sm:grid-cols-2 lg:grid-cols-6">
            {pipeline.map((p) => (
              <RevealItem key={p.n} className="flex flex-col gap-3 bg-white p-6">
                <span className="text-[13px] font-semibold text-teal-700 tabular-nums">{p.n}</span>
                <strong className="text-[18px] leading-tight font-semibold">{p.title}</strong>
                <span className="text-[14px] leading-relaxed text-ink-600">{p.out}</span>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <HardwareRail
        kicker="Selected hardware"
        title="Proof you can hold: boards, wearables and machines we've shipped."
        intro="Open any project for the architecture, firmware flow, specs and what came out of it."
      />

      {/* Capabilities */}
      <section className="bg-ink-50 py-24">
        <div className="wrap flex flex-col gap-10">
          <div className="flex max-w-[720px] flex-col gap-3">
            <p className="kicker text-teal-700">Capabilities</p>
            <h2 className="text-[clamp(30px,4vw,46px)] leading-[1.06] font-bold tracking-[-0.02em]">Every hardware discipline, under one roof.</h2>
          </div>
          <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {hardwareServices.map((s) => (
              <RevealItem key={s.id} className="h-full">
                <Link
                  href={`/services#${s.id}`}
                  className="group flex h-full flex-col gap-4 rounded-[22px] border border-ink-150 bg-white p-6 transition-[border-color,box-shadow] duration-300 hover:border-teal-500 hover:shadow-[0_24px_48px_-28px_rgb(17_16_19/0.35)]"
                >
                  <strong className="text-[19px] leading-tight font-semibold tracking-[-0.01em]">{s.name}</strong>
                  <span className="text-[15px] leading-relaxed text-ink-600">{s.short}</span>
                  <span className="mt-auto flex flex-wrap gap-1.5 pt-2">
                    {s.tags.slice(0, 4).map((t) => (
                      <span key={t} className="rounded-full bg-ink-75 px-2.5 py-1 text-[12px] font-medium text-ink-700">
                        {t}
                      </span>
                    ))}
                  </span>
                </Link>
              </RevealItem>
            ))}
            {/* Closes the 3-column grid (10 services + this 2-wide card) */}
            <RevealItem className="h-full sm:col-span-2">
              <div className="flex h-full flex-col justify-between gap-6 rounded-[22px] bg-ink-900 p-7 text-white sm:flex-row sm:items-end">
                <div className="flex max-w-[420px] flex-col gap-2">
                  <strong className="text-[24px] leading-tight font-bold tracking-[-0.02em]">Not sure which one you need?</strong>
                  <span className="text-[15px] leading-relaxed text-ink-300">
                    Send what you have, a sketch, a dev-kit demo or a stalled prototype. We&apos;ll tell you what it takes.
                  </span>
                </div>
                <Button href="/contact?service=hardware" size="md" flood magnetic={false} className="shrink-0">
                  Talk to an engineer
                </Button>
              </div>
            </RevealItem>
          </RevealGroup>
        </div>
      </section>

      {/* Free head start */}
      <section className="bg-white py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[5fr_6fr] lg:items-start">
          <div className="flex flex-col gap-5 lg:sticky lg:top-32">
            <p className="kicker text-teal-700">Free before you pay anything</p>
            <h2 className="text-[clamp(30px,4vw,46px)] leading-[1.06] font-bold tracking-[-0.02em]">{headStart.lead}, before any contract.</h2>
            <p className="text-[17px] leading-relaxed text-ink-600">{freeOffers.intro}</p>
            <p className="text-[15px] text-ink-600">
              <span className="text-ink-500">Paid work starts at: </span>
              <strong className="text-ink-900">{headStart.paid}</strong>
            </p>
            <div>
              <Button href="/contact?service=hardware" arrow flood>
                Claim your head start
              </Button>
            </div>
          </div>
          <ol className="flex flex-col gap-3">
            {headStart.steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[44px_1fr] gap-4 rounded-[20px] border border-ink-150 bg-ink-50 p-5">
                <span className="grid size-11 place-items-center rounded-full bg-ink-900 text-[15px] font-bold text-teal-400 tabular-nums">{i + 1}</span>
                <span className="flex flex-col gap-1">
                  <strong className="text-[17px] text-ink-900">{s.title}</strong>
                  <span className="text-[15px] leading-relaxed text-ink-600">{s.desc}</span>
                </span>
              </li>
            ))}
            <li className="pt-2 text-[15px] text-ink-600">
              {headStart.proof.text}{" "}
              <Link href={`/work/${headStart.proof.slug}`} className="font-semibold text-teal-700 hover:text-teal-800">
                See the case →
              </Link>
            </li>
          </ol>
        </div>
      </section>

      <Lab />
      <HardwareProof />
      <Testimonials limit={6} />

      {/* FAQ */}
      <section className="bg-white py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[4fr_7fr]">
          <div className="flex flex-col gap-3">
            <p className="kicker text-teal-700">Questions hardware teams ask</p>
            <h2 className="text-[clamp(30px,4vw,44px)] leading-[1.06] font-bold tracking-[-0.02em]">Before you send the first drawing.</h2>
          </div>
          <div className="flex flex-col divide-y divide-ink-150 border-y border-ink-150">
            {hardwareFaqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[18px] font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden
                    className="grid size-8 shrink-0 place-items-center rounded-full bg-ink-75 text-[18px] transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-[680px] text-[16px] leading-relaxed text-ink-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ContactSection heading="Tell us about the device." />
    </>
  );
}
