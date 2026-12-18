import { Img } from "@/components/ui/Img";
import { cn } from "@/lib/cn";
import { Tilt } from "@/components/ui/Tilt";
import type { Ciylotron } from "@/data/team";

/** Portrait card: background-removed cutout on a flat neutral studio grey. */
export function CiylotronCard({
  p,
  className,
  compact,
}: {
  p: Ciylotron;
  className?: string;
  compact?: boolean;
}) {
  return (
    <Tilt className={cn("rounded-[22px]", className)} max={compact ? 0 : 8} glare={!compact}>
      <figure className="group relative h-full overflow-hidden rounded-[22px] bg-ink-75 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgb(17_16_19/0.4)]">
        <div
          className={cn(
            "relative aspect-[4/5] overflow-hidden bg-ink-100",
          )}
        >
          <Img
            src={`/images/team/${p.image ?? p.slug}.webp`}
            alt={`${p.name}, ${p.role.replace("\n", "")} at Ciylo`}
            sizes={
              compact
                ? "220px"
                : "(min-width: 1024px) 280px, (min-width: 640px) 33vw, 50vw"
            }
            className={cn(
              "absolute transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]",
              p.portrait === "photo"
                ? "inset-0 h-full w-full object-cover object-top"
                : "bottom-0 left-1/2 h-[92%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom",
            )}
          />
          <span className="absolute top-3 left-3 rounded-full bg-white/80 px-2.5 py-1 font-semibold text-[10px] tracking-wide text-ink-900 uppercase backdrop-blur">
            {p.discipline}
          </span>
          {p.honours && p.honours.length > 0 && (
            <span
              title={p.honours.join(" · ")}
              className="absolute top-3 right-3 grid size-7 place-items-center rounded-full bg-ink-900 text-[13px] text-teal-400"
              aria-label={p.honours.join(", ")}
            >
              ★
            </span>
          )}
        </div>
        <figcaption
          className={cn(
            "flex flex-col gap-0.5",
            compact ? "px-3.5 py-3" : "px-4 py-3.5",
          )}
        >
          <span
            className={cn(
              "font-bold tracking-[-0.01em]",
              compact ? "text-[15px]" : "text-base",
            )}
          >
            {p.name}
          </span>
          <span className="text-[13px] whitespace-pre-line text-ink-500">{p.role}</span>
        </figcaption>
      </figure>
    </Tilt>
  );
}
