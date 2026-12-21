"use client";

import Link from "next/link";
import { AnimatePresence, motion, LayoutGroup } from "motion/react";
import { useState } from "react";
import {
  Activity, Bot, BrainCircuit, Building2, Calculator, CircuitBoard, Cloud, Code, Compass, Cpu, Database, Factory, FileSearch,
  HeartPulse, History, LifeBuoy, Monitor, Palette, Plug, Rocket, ShieldCheck, ShoppingCart, Smartphone, Sparkles, Stethoscope,
  Target, Users, Wifi, Workflow, Wrench, BadgeCheck, Box, Handshake, type LucideIcon,
} from "lucide-react";
import { services, type ServiceGroup } from "@/data/services";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { cn } from "@/lib/cn";

type Filter = "All" | ServiceGroup;
const filters: Filter[] = ["All", "Hardware", "Software", "Consulting", "Advisory"];
const label = (f: Filter) => (f === "Consulting" ? "Strategy" : f);

/** One colour per group, so the grid reads as four layers at a glance. */
const groupColor: Record<ServiceGroup, string> = {
  Hardware: "#7cc61a",
  Software: "#00b394",
  Consulting: "#2f8fd6",
  Advisory: "#e0902b",
};

/** Big icon + short, plain name for every service (full names live on /services). */
const tile: Record<string, { icon: LucideIcon; name: string }> = {
  embedded: { icon: Cpu, name: "Embedded Firmware" },
  wearables: { icon: HeartPulse, name: "Medical Wearables" },
  hardware: { icon: CircuitBoard, name: "PCB & Hardware" },
  "edge-ai": { icon: BrainCircuit, name: "Edge AI" },
  iot: { icon: Wifi, name: "IoT & Automation" },
  mechanical: { icon: Box, name: "Enclosures & CAD" },
  robotics: { icon: Bot, name: "Robotics" },
  kiosks: { icon: Monitor, name: "Kiosks" },
  manufacturing: { icon: Factory, name: "Manufacturing" },
  certification: { icon: BadgeCheck, name: "Certification" },
  "ai-agents": { icon: Users, name: "AI Agents" },
  ai: { icon: Sparkles, name: "AI in Your Product" },
  software: { icon: Code, name: "Web Apps & SaaS" },
  mobile: { icon: Smartphone, name: "Mobile Apps" },
  modernization: { icon: History, name: "Legacy Modernization" },
  "prototype-rescue": { icon: LifeBuoy, name: "Prototype Rescue" },
  automation: { icon: Workflow, name: "Workflow Automation" },
  healthcare: { icon: Stethoscope, name: "Healthcare & HIPAA" },
  ecommerce: { icon: ShoppingCart, name: "E-commerce & Payments" },
  "erp-crm": { icon: Building2, name: "CRMs & ERPs" },
  cloud: { icon: Cloud, name: "Cloud & DevOps" },
  data: { icon: Database, name: "Data & Dashboards" },
  integrations: { icon: Plug, name: "Integrations" },
  cybersecurity: { icon: ShieldCheck, name: "Cyber Security" },
  "product-development": { icon: Rocket, name: "End-to-End Product" },
  consulting: { icon: Palette, name: "UI/UX Design" },
  support: { icon: Wrench, name: "Ongoing Support" },
  "dedicated-team": { icon: Handshake, name: "Dedicated Developers" },
  "product-market-fit": { icon: Target, name: "Product–Market Fit" },
  "product-rescue": { icon: Activity, name: "Product Rescue" },
  "due-diligence": { icon: FileSearch, name: "Due Diligence" },
  feasibility: { icon: Calculator, name: "Feasibility & Estimate" },
};
const fallback = { icon: Compass, name: "" };

/**
 * "What we build": every service as a big icon and a short name, colour-coded by layer.
 * Fits one screen on desktop; details live on /services.
 */
export function ServicesBento() {
  const reduce = useReducedMotionSafe();
  const [filter, setFilter] = useState<Filter>("All");
  const list = services.filter((s) => filter === "All" || s.group === filter);

  return (
    <section id="services" className="bg-ink-50 py-14 font-display">
      <div className="wrap flex flex-col gap-7">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="flex flex-col gap-3">
            <p className="kicker text-teal-700">What we build</p>
            <h2 className="text-[clamp(28px,3.4vw,42px)] leading-[1.08] font-bold tracking-[-0.02em] text-ink-900">
              Pick one layer, or hand us the whole stack.
            </h2>
          </div>
          <LayoutGroup id="services-filter">
            <div role="tablist" aria-label="Filter services" className="flex flex-wrap gap-1 rounded-full bg-white p-1 shadow-[0_1px_0_rgb(17_16_19/0.06)]">
              {filters.map((f) => (
                <button
                  key={f}
                  role="tab"
                  aria-selected={filter === f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "relative flex items-center gap-2 rounded-full px-4 py-2.5 text-[15px] transition-colors",
                    filter === f ? "font-semibold text-white" : "font-medium text-ink-600 hover:text-ink-900",
                  )}
                >
                  {filter === f && (
                    <motion.span layoutId="services-pill" className="absolute inset-0 rounded-full bg-ink-900" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                  )}
                  {f !== "All" && <span className="relative size-2.5 rounded-full" style={{ backgroundColor: groupColor[f] }} aria-hidden />}
                  <span className="relative">{label(f)}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>
        </div>

        <motion.ul layout={!reduce} className="grid grid-cols-2 gap-3 min-[480px]:grid-cols-3 md:grid-cols-5 lg:grid-cols-8">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((s) => {
              const t = tile[s.id] ?? { ...fallback, name: s.name };
              const Icon = t.icon;
              const color = groupColor[s.group];
              return (
                <motion.li
                  key={s.id}
                  layout={!reduce}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    href={`/services#${s.id}`}
                    title={s.short}
                    className="group flex h-full min-h-[112px] flex-col items-start justify-between gap-3 rounded-[20px] bg-white p-4 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgb(17_16_19/0.4)]"
                  >
                    <span className="grid size-12 place-items-center rounded-2xl" style={{ backgroundColor: `${color}1f`, color }}>
                      <Icon className="size-7" strokeWidth={1.7} aria-hidden />
                    </span>
                    <span className="text-[16px] leading-tight font-semibold text-ink-900">{t.name}</span>
                  </Link>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-[16px] text-ink-600">
            Not sure which layer you need? <span className="font-semibold text-ink-900">The first consultation is free.</span>
          </p>
          <div className="flex flex-wrap gap-4 text-[15px] font-semibold">
            <Link href="/services" className="text-ink-900 underline decoration-ink-300 underline-offset-4 hover:decoration-ink-900">
              All services
            </Link>
            <Link href="/contact" className="text-teal-700 underline decoration-teal-300 underline-offset-4 hover:text-teal-800">
              Get a free consultation →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
