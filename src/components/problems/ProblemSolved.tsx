import Link from "next/link";
import { problemsFor } from "@/data/problems";
import { problemIcons } from "./icons";

/**
 * "Problem we solved" band on a case study: every problem from src/data/problems.ts
 * that names this project, with before / what we did / after and a link to its article.
 * Renders nothing for projects no problem points at.
 */
export function ProblemSolved({ slug }: { slug: string }) {
  const list = problemsFor(slug);
  if (list.length === 0) return null;
  return (
    <section className="bg-white pb-20">
      <div className="wrap flex flex-col gap-5">
        <p className="kicker text-teal-700">{list.length > 1 ? "Problems we solved" : "Problem we solved"}</p>
        {list.map((p) => {
          const Icon = problemIcons[p.icon];
          return (
            <article key={p.id} className="flex flex-col gap-7 rounded-[28px] bg-ink-900 p-6 text-white sm:p-10">
              <div className="flex flex-wrap items-start justify-between gap-6">
                <div className="flex items-center gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/8 text-teal-400">
                    <Icon className="size-6" strokeWidth={1.7} aria-hidden />
                  </span>
                  <h2 className="text-[clamp(22px,2.6vw,30px)] leading-tight font-bold tracking-[-0.02em]">{p.label}</h2>
                </div>
                <div className="flex flex-col items-end text-right">
                  <span className="text-[clamp(28px,3.4vw,40px)] leading-none font-bold tracking-[-0.02em] text-teal-400">{p.metric.value}</span>
                  <span className="mt-1 max-w-[260px] text-[13px] text-ink-300">{p.metric.label}</span>
                </div>
              </div>
              <div className="grid gap-6 border-t border-white/10 pt-6 sm:grid-cols-3">
                <div className="flex flex-col gap-2">
                  <span className="text-[13px] font-semibold tracking-wide text-ink-400 uppercase">Before</span>
                  <p className="text-[15px] leading-relaxed text-ink-200">{p.before}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="text-[13px] font-semibold tracking-wide text-ink-400 uppercase">What we did</span>
                  <p className="text-[15px] leading-relaxed text-ink-200">{p.did}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="text-[13px] font-semibold tracking-wide text-teal-400 uppercase">After</span>
                  <ul className="flex flex-col gap-2">
                    {p.after.map((a) => (
                      <li key={a} className="flex gap-2 text-[15px] leading-snug">
                        <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-teal-400" aria-hidden />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <Link href={`/problems/${p.slug}`} className="self-start text-[15px] font-semibold text-teal-400 hover:text-teal-300">
                Read the full story →
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
