"use client";

import { Img } from "@/components/ui/Img";
import { moments, type Moment } from "@/data/culture";
import { cn } from "@/lib/cn";

function Tile({ m, fill }: { m: Moment; fill?: boolean }) {
  return (
    <figure className={cn("group relative overflow-hidden rounded-[22px] bg-ink-800", fill && "flex-1")}>
      <Img
        src={m.src}
        alt={m.caption}
        sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
        className={cn(
          "w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105",
          m.tall ? "aspect-[3/4]" : "aspect-[4/3]",
          // The last tile of a column stretches (cropping, not distorting) so every column ends level
          fill && "h-full min-h-full",
        )}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-900/85 via-ink-900/0 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
      <figcaption className="absolute inset-x-4 bottom-4 flex flex-col gap-1 text-white">
        <span className="kicker text-teal-400">{m.tag}</span>
        <span className="text-lg leading-snug font-bold tracking-[-0.01em]">{m.caption}</span>
      </figcaption>
    </figure>
  );
}

// Tile height in column widths (plus the 16px gap, roughly 0.04 of a column)
const h = (m: Moment) => (m.tall ? 4 / 3 : 3 / 4) + 0.04;

/** Put each tile in the currently shortest column, keeping the overall order. */
function distribute(items: Moment[], n: number) {
  const cols: Moment[][] = Array.from({ length: n }, () => []);
  const heights = new Array(n).fill(0);
  for (const m of items) {
    const k = heights.indexOf(Math.min(...heights));
    cols[k].push(m);
    heights[k] += h(m);
  }
  return cols;
}

function Columns({ items, n, className }: { items: Moment[]; n: number; className: string }) {
  return (
    <div className={cn("grid gap-4", n === 2 ? "grid-cols-2" : "grid-cols-3", className)}>
      {distribute(items, n).map((col, k) => (
        <div key={k} className="flex flex-col gap-4">
          {col.map((m, i) => (
            <Tile key={m.src} m={m} fill={i === col.length - 1} />
          ))}
        </div>
      ))}
    </div>
  );
}

/** Masonry of culture moments: one column on phones, balanced 2 or 3 columns above. */
export function Moments({ limit }: { limit?: number }) {
  const items = limit ? moments.slice(0, limit) : moments;
  return (
    <>
      <div className="flex flex-col gap-4 sm:hidden">
        {items.map((m) => (
          <Tile key={m.src} m={m} />
        ))}
      </div>
      <Columns items={items} n={2} className="hidden sm:grid lg:hidden" />
      <Columns items={items} n={3} className="hidden lg:grid" />
    </>
  );
}
