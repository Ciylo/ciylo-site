/* eslint-disable @next/next/no-img-element */
import { partners } from "@/data/site";
import { cn } from "@/lib/cn";

/** International partner companies: logo, one line on what they do, link out. Cards are dark so the white logos read on any section. */
export function Partners({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <p className={cn("kicker", tone === "dark" ? "text-ink-300" : "text-teal-700")}>International partners</p>
      <ul className="grid gap-3 sm:grid-cols-2">
        {partners.map((p) => (
          <li key={p.name}>
            <a
              href={p.url}
              target="_blank"
              rel="noopener"
              className={cn(
                "group flex h-full flex-col gap-5 rounded-[18px] p-6 text-white transition-colors",
                tone === "dark" ? "bg-ink-800 hover:bg-ink-750" : "bg-ink-900 hover:bg-ink-850",
              )}
            >
              <span className="flex h-14 items-center">
                <img src={p.logo} alt="" width={p.w} height={p.h} loading="lazy" className="max-h-14 w-auto max-w-[150px]" />
              </span>
              <span className="flex flex-col gap-1.5">
                <span className="text-[17px] font-semibold tracking-[-0.01em]">{p.name}</span>
                <span className="text-[14px] leading-snug text-ink-200">{p.desc}</span>
                <span className="pt-1 font-mono text-[12px] text-teal-400">
                  {p.host} <span aria-hidden className="inline-block transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
