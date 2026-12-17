import type { FlowStep } from "@/data/hardware";
import { cn } from "@/lib/cn";

/**
 * Firmware / control flow chart, redrawn from the original diagrams.
 * The main path runs top to bottom; a decision's "no" branch sits to the right
 * and says where it loops back to. Pure HTML/CSS so it reflows on phones.
 */
export function FirmwareFlow({ steps, accent }: { steps: FlowStep[]; accent: string }) {
  const label = (id?: string) => steps.find((s) => s.id === id)?.label;
  return (
    <ol className="relative mx-auto flex max-w-[760px] flex-col">
      {steps.map((s, i) => {
        const last = i === steps.length - 1;
        return (
          <li key={s.id} className="relative grid grid-cols-[1fr] gap-3 pb-7 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] sm:gap-6">
            {!last && <span aria-hidden className="absolute top-[52px] bottom-0 left-[27px] w-px bg-ink-600" />}
            <div className="flex items-start gap-4">
              <span
                className={cn(
                  "relative z-10 grid size-14 shrink-0 place-items-center font-mono text-[12px] font-medium",
                  s.kind === "decision" ? "rotate-45 rounded-[10px] border" : "rounded-full border",
                  s.kind === "start" || s.kind === "end" ? "text-ink-900" : "bg-ink-850 text-ink-200",
                )}
                style={
                  s.kind === "start" || s.kind === "end"
                    ? { background: accent, borderColor: accent }
                    : { borderColor: s.kind === "decision" ? accent : "var(--color-ink-600)" }
                }
              >
                <span className={s.kind === "decision" ? "-rotate-45" : ""}>{s.kind === "decision" ? "?" : String(i + 1).padStart(2, "0")}</span>
              </span>
              <div className="flex min-w-0 flex-col gap-1 pt-2">
                <strong className="text-[16px] leading-snug font-semibold text-white">{s.label}</strong>
                {s.note && <span className="font-mono text-[12px] text-ink-400">{s.note}</span>}
                {s.kind === "decision" && <span className="font-mono text-[11px] tracking-wide uppercase" style={{ color: accent }}>Yes ↓</span>}
                {s.kind === "end" && s.to && <span className="font-mono text-[12px] text-ink-400">↺ back to “{label(s.to)}”</span>}
              </div>
            </div>
            {s.no ? (
              <div className="ml-[72px] flex items-center gap-3 self-center sm:ml-0">
                <span aria-hidden className="hidden h-px w-8 shrink-0 bg-ink-600 sm:block" />
                <div className="flex flex-col gap-0.5 rounded-[12px] border border-dashed border-ink-600 px-4 py-3">
                  <span className="font-mono text-[11px] tracking-wide text-ink-400 uppercase">No →</span>
                  <span className="text-[14px] text-ink-200">{s.no.label}</span>
                  {s.no.to && <span className="font-mono text-[12px] text-ink-400">↺ {label(s.no.to)}</span>}
                </div>
              </div>
            ) : (
              <span className="hidden sm:block" />
            )}
          </li>
        );
      })}
    </ol>
  );
}
