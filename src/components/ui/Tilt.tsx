import type { ReactNode, CSSProperties } from "react";
import { cn } from "@/lib/cn";

/**
 * Former 3D hover tilt. Now a plain wrapper: the tilt and glare read as a
 * template-site gimmick. Props are kept so existing callers don't break;
 * `max` and `glare` are ignored.
 */
export function Tilt({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  /** Ignored (kept for API compatibility) */
  max?: number;
  /** Ignored (kept for API compatibility) */
  glare?: boolean;
  style?: CSSProperties;
}) {
  return (
    <div className={cn("group/tilt relative", className)} style={style}>
      {children}
    </div>
  );
}
