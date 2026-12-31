import { cn } from "@/lib/cn";

/** Small inline SVG flags (emoji flags render as letters on Windows). 3:2 ratio, decorative. */
export function Flag({ code, className }: { code: "PK" | "US"; className?: string }) {
  const cls = cn("inline-block h-3 w-[18px] shrink-0 rounded-[2px]", className);
  if (code === "PK") {
    return (
      <svg viewBox="0 0 30 20" className={cls} aria-hidden>
        <rect width="30" height="20" fill="#fff" />
        <rect x="7.5" width="22.5" height="20" fill="#01411C" />
        <circle cx="19.5" cy="10" r="6" fill="#fff" />
        <circle cx="21" cy="8.6" r="5.2" fill="#01411C" />
        <polygon
          fill="#fff"
          points="22.6,5.6 23.2,7.4 25.1,7.4 23.6,8.5 24.1,10.3 22.6,9.2 21.1,10.3 21.6,8.5 20.1,7.4 22,7.4"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 30 20" className={cls} aria-hidden>
      <rect width="30" height="20" fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect key={i} y={(i * 20) / 13} width="30" height={20 / 13} fill="#B22234" />
      ))}
      <rect width="12" height={(7 * 20) / 13} fill="#3C3B6E" />
    </svg>
  );
}
