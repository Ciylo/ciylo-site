import { SplitHeading } from "@/components/ui/SplitHeading";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

/**
 * Trust + engagement block for hardware buyers, modelled on what the strongest
 * engineering firms show (vendor rows like Cardinal Peak/Softeq, IP and
 * compliance statements like Softeq/Simplexity, engagement models like
 * Softeq/Cardinal Peak, but with starting prices, which almost none publish).
 */
const silicon = ["Espressif ESP32", "ST STM32", "Nordic nRF52 / nRF53", "u-blox GNSS", "Semtech LoRa", "Quectel LTE-M", "Microchip AVR", "TI power"];

const assurances = [
  { k: "You own everything", v: "Schematics, PCB layout, Gerbers, BOM, STEP files and firmware source transfer to you once the work is paid." },
  { k: "Designed for certification", v: "Layouts reviewed against FCC and CE/UKCA EMC rules, RoHS-compliant BOMs and IPC-A-610 Class 2 assembly notes. An accredited lab does the formal testing." },
  { k: "NDA before details", v: "We sign your NDA, or send our mutual one, before you share a single drawing." },
  { k: "Factory-ready output", v: "Gerbers, BOM, pick-and-place and STEP files, checked against your fab's design rules (JLCPCB, PCBWay or your EMS)." },
];

const models = [
  { name: "Feasibility sprint", price: "from $1,500", time: "1–2 weeks", desc: "Architecture, part selection, block diagram, power budget and a costed plan you can take anywhere." },
  { name: "Prototype build", price: "fixed price", time: "6–20 weeks", desc: "Schematic, PCB, firmware and enclosure to working units, quoted against a fixed scope. 40% to start, 60% on delivery." },
  { name: "Dedicated hardware team", price: "monthly", time: "ongoing", desc: "Electronics, firmware and mechanical engineers working as your in-house team, billed monthly, with weekly demos." },
];

export function HardwareProof({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <section className={dark ? "bg-ink-900 py-24 text-white" : "bg-white py-24"}>
      <div className="wrap flex flex-col gap-14">
        <div className="flex flex-col gap-5">
          <p className={dark ? "kicker text-ink-300" : "kicker text-teal-700"}>Silicon we design with</p>
          <ul className={`flex flex-wrap gap-x-8 gap-y-3 border-y py-5 font-mono text-[14px] ${dark ? "border-ink-700 text-ink-200" : "border-ink-150 text-ink-700"}`}>
            {silicon.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>

        <div className="grid gap-10 lg:grid-cols-[5fr_7fr]">
          <div className="flex flex-col gap-3">
            <p className={dark ? "kicker text-ink-300" : "kicker text-teal-700"}>Working with Ciylo</p>
            <SplitHeading text="Built to ship, and yours to keep." className="text-[clamp(28px,3.6vw,40px)] leading-[1.1] font-semibold tracking-[-0.02em]" />
          </div>
          <RevealGroup className={`grid gap-px overflow-hidden rounded-[18px] border sm:grid-cols-2 ${dark ? "border-ink-700 bg-ink-700" : "border-ink-150 bg-ink-150"}`}>
            {assurances.map((a) => (
              <RevealItem key={a.k} className={`flex flex-col gap-2 p-6 ${dark ? "bg-ink-900" : "bg-white"}`}>
                <strong className="text-[16px] font-semibold">{a.k}</strong>
                <span className={`text-[14px] leading-relaxed ${dark ? "text-ink-300" : "text-ink-600"}`}>{a.v}</span>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        <div className="flex flex-col gap-6">
          <p className={dark ? "kicker text-ink-300" : "kicker text-teal-700"}>Ways to engage</p>
          <RevealGroup className="grid gap-4 md:grid-cols-3">
            {models.map((m) => (
              <RevealItem key={m.name} className={`flex h-full flex-col gap-3 rounded-[18px] border p-6 ${dark ? "border-ink-700" : "border-ink-150 bg-ink-50"}`}>
                <div className="flex items-baseline justify-between gap-3">
                  <strong className="text-[18px] font-semibold">{m.name}</strong>
                  <span className={`font-mono text-[12px] ${dark ? "text-ink-300" : "text-ink-500"}`}>{m.time}</span>
                </div>
                <span className="font-mono text-[14px] text-teal-700">{m.price}</span>
                <span className={`text-[14px] leading-relaxed ${dark ? "text-ink-300" : "text-ink-600"}`}>{m.desc}</span>
              </RevealItem>
            ))}
          </RevealGroup>
          <div>
            <Button href="/contact?inquiry=new-project" arrow>
              Request a technical estimate
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
