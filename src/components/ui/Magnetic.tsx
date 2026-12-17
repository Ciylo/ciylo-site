import type { ReactNode } from "react";

/**
 * Former cursor-pull wrapper. Now a plain wrapper; props are kept so existing
 * callers don't break, `strength` is ignored.
 */
export function Magnetic({
  children,
  className,
}: {
  children: ReactNode;
  /** Ignored (kept for API compatibility) */
  strength?: number;
  className?: string;
}) {
  return <div className={className ?? "inline-flex"}>{children}</div>;
}
