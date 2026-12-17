"use client";

import { AnimatePresence, motion, LayoutGroup } from "motion/react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { work } from "@/data/work";
import { services } from "@/data/services";
import { WorkCard } from "./WorkCard";
import { cn } from "@/lib/cn";

type Kind = "all" | "hardware" | "software";
const KINDS: { id: Kind; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "hardware", label: "Hardware" },
  { id: "software", label: "Software" },
];

/** Technology filters, grouped like the vendor/technology facets on top engineering portfolios. */
const TECH_GROUPS: { label: string; items: string[] }[] = [
  { label: "Silicon", items: ["ESP32", "STM32", "Nordic nRF", "AVR / ATmega"] },
  { label: "Connectivity", items: ["BLE", "Wi-Fi", "LoRa", "Zigbee", "Cellular LTE-M", "GNSS", "RFID"] },
  { label: "Power & motion", items: ["Battery & BMS", "Wireless charging", "Motor control"] },
];

export function WorkGrid() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const kind = (params.get("type") as Kind) || "all";
  const industry = params.get("industry") ?? "All";
  const service = params.get("service") ?? "All";
  const tech = params.get("tech") ?? "All";

  const set = (patch: Record<string, string>) => {
    const next = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(patch)) {
      if (v === "All" || v === "all") next.delete(k);
      else next.set(k, v);
    }
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const ofKind = work.filter((c) => kind === "all" || c.kind === kind);
  const industries = Array.from(new Set(ofKind.map((c) => c.industry)));
  const serviceFilters = services.filter((s) => ofKind.some((c) => c.services.includes(s.id)));
  const techCount = (t: string) => ofKind.filter((c) => c.hw?.tech.includes(t)).length;

  const list = ofKind.filter(
    (c) =>
      (industry === "All" || c.industry === industry) &&
      (service === "All" || c.services.includes(service)) &&
      (tech === "All" || c.hw?.tech.includes(tech)),
  );

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-5">
        <LayoutGroup id="kind">
          <div className="inline-flex self-start rounded-full border border-ink-150 bg-ink-50 p-1" role="group" aria-label="Type of work">
            {KINDS.map((k) => (
              <button
                key={k.id}
                onClick={() => set({ type: k.id, industry: "All", tech: k.id === "software" ? "All" : tech })}
                aria-pressed={kind === k.id}
                className={cn("relative rounded-full px-5 py-2 text-sm font-medium transition-colors", kind === k.id ? "text-white" : "text-ink-600 hover:text-ink-900")}
              >
                {kind === k.id && <motion.span layoutId="kind-pill" className="absolute inset-0 rounded-full bg-ink-900" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                <span className="relative">
                  {k.label} <span className="font-mono text-[11px] opacity-60">{k.id === "all" ? work.length : work.filter((c) => c.kind === k.id).length}</span>
                </span>
              </button>
            ))}
          </div>
        </LayoutGroup>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by industry">
          {["All", ...industries].map((i) => (
            <button
              key={i}
              onClick={() => set({ industry: i })}
              aria-pressed={industry === i}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-[13px] transition-colors",
                industry === i ? "border-ink-900 bg-ink-900 text-white" : "border-ink-150 bg-white text-ink-700 hover:border-ink-900",
              )}
            >
              {i === "All" ? "All industries" : i}
            </button>
          ))}
        </div>

        {kind !== "software" && (
          <div className="flex flex-col gap-2.5 rounded-[16px] border border-ink-150 bg-ink-50 p-4">
            {TECH_GROUPS.map((g) => (
              <div key={g.label} className="flex flex-wrap items-center gap-2">
                <span className="w-[120px] shrink-0 font-mono text-[11px] tracking-wide text-ink-500 uppercase">{g.label}</span>
                {g.items
                  .filter((t) => techCount(t) > 0)
                  .map((t) => (
                    <button
                      key={t}
                      onClick={() => set({ tech: tech === t ? "All" : t, type: kind === "all" ? "hardware" : kind })}
                      aria-pressed={tech === t}
                      className={cn(
                        "rounded-md border px-2.5 py-1 font-mono text-[12px] transition-colors",
                        tech === t ? "border-ink-900 bg-ink-900 text-white" : "border-ink-150 bg-white text-ink-700 hover:border-ink-900",
                      )}
                    >
                      {t} <span className="opacity-50">{techCount(t)}</span>
                    </button>
                  ))}
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="svc" className="text-sm text-ink-500">
            Service
          </label>
          <select id="svc" value={service} onChange={(e) => set({ service: e.target.value })} className="rounded-full border border-ink-150 bg-white px-4 py-2 text-sm">
            <option value="All">All services</option>
            {serviceFilters.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          <span className="text-sm text-ink-500" aria-live="polite">
            {list.length} {list.length === 1 ? "project" : "projects"}
          </span>
        </div>
      </div>

      <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((c) => (
            <motion.div
              key={c.slug}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <WorkCard c={c} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      {list.length === 0 && (
        <p className="rounded-2xl bg-ink-50 p-8 text-center text-ink-500">
          No published case studies match yet.{" "}
          <button className="font-semibold text-teal-700 underline" onClick={() => router.replace(pathname, { scroll: false })}>
            Clear filters
          </button>
        </p>
      )}
    </div>
  );
}
