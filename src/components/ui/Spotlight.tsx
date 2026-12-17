import type { ReactNode, CSSProperties } from "react";
import { cn } from "@/lib/cn";

/**
 * Former cursor-following highlight card. Now a plain wrapper; props are kept
 * so existing callers don't break, `color` is ignored.
 */
export function Spotlight({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  /** Ignored (kept for API compatibility) */
  color?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={cn("group/spot relative isolate overflow-hidden", className)} style={style}>
      {children}
    </div>
  );
}
