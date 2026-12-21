import { Bug, CalendarCheck, Cpu, Eye, Merge, PenLine, Receipt, Sheet, ShieldCheck, Watch, type LucideIcon } from "lucide-react";
import type { Problem } from "@/data/problems";

/** One icon per problem, shared by the home picker, case studies and the articles. */
export const problemIcons: Record<Problem["icon"], LucideIcon> = {
  sheet: Sheet, pen: PenLine, rent: Receipt, merge: Merge, shield: ShieldCheck,
  calendar: CalendarCheck, chip: Cpu, eye: Eye, watch: Watch, bug: Bug,
};
