import { TypedText, type TypedSegment } from "@/components/ui/TypedText";
import { site } from "@/data/site";

const stat = (i: number) => ({ text: `${site.stats[i].value}${site.stats[i].suffix}`, className: "text-teal-700 tabular-nums" });

// "In 7+ years we've shipped 300+ products for 80+ clients across 20+ industries."
const segments: TypedSegment[] = [
  { text: "In " },
  stat(0),
  { text: " years we've shipped " },
  stat(1),
  { text: " products for " },
  stat(2),
  { text: " clients across " },
  stat(3),
  { text: " industries." },
];

/** Statement line, typed out with a caret when it scrolls into view. */
export function Statement() {
  return (
    <section className="bg-white pt-24 pb-10 sm:pt-28">
      <div className="wrap">
        <p className="max-w-[1040px] text-[clamp(28px,4.2vw,48px)] leading-[1.22] font-medium tracking-[-0.02em] text-ink-900">
          <TypedText segments={segments} />
        </p>
      </div>
    </section>
  );
}
