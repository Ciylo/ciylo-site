import { CountUp } from "@/components/ui/CountUp";
import { site } from "@/data/site";

type Token = { text: string } | { stat: number };

// "In 7+ years we've shipped 300+ products for 80+ clients across 20+ industries."
const tokens: Token[] = [
  { text: "In" },
  { stat: 0 },
  { text: "years" },
  { text: "we've" },
  { text: "shipped" },
  { stat: 1 },
  { text: "products" },
  { text: "for" },
  { stat: 2 },
  { text: "clients" },
  { text: "across" },
  { stat: 3 },
  { text: "industries." },
];

/** Statement line with the key numbers counting up. */
export function Statement() {
  const n = tokens.length;

  return (
    <section className="bg-white pt-24 pb-10 sm:pt-28">
      <div className="wrap">
        <p className="max-w-[1040px] text-[clamp(28px,4.2vw,48px)] leading-[1.22] font-medium tracking-[-0.02em] text-ink-900">
          {tokens.map((t, i) => {
            const content =
              "stat" in t ? (
                <CountUp
                  to={site.stats[t.stat].value}
                  suffix={site.stats[t.stat].suffix}
                  className="text-teal-700 tabular-nums"
                />
              ) : (
                t.text
              );
            return (
              <span key={i}>
                {content}
                {i < n - 1 ? " " : null}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
