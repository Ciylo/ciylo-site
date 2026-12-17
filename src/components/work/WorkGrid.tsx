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

export function WorkGrid() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const kind = (params.get("type") as Kind) || "all";
  const industry = params.get("industry") ?? "All";
  const service = params.get("service") ?? "All";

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

  const list = ofKind.filter(
    (c) =>
      (industry === "All" || c.industry === industry) &&
      (service === "All" || c.services.includes(service)),
  );

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-5">
        <LayoutGroup id="kind">
          <div className="inline-flex self-start rounded-full border border-ink-150 bg-ink-50 p-1" role="group" aria-label="Type of work">
            {KINDS.map((k) => (
              <button
                key={k.id}
                onClick={() => set({ type: k.id, industry: "All" })}
                aria-pressed={kind === k.id}
                className={cn("relative rounded-full px-5 py-2 text-sm font-medium transition-colors", kind === k.id ? "text-white" : "text-ink-600 hover:text-ink-900")}
              >
                {kind === k.id && <motion.span layoutId="kind-pill" className="absolute inset-0 rounded-full bg-ink-900" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                <span className="relative">{k.label}</span>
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
