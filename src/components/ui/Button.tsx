import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Magnetic } from "./Magnetic";

type Variant = "primary" | "dark" | "ghost-dark" | "outline" | "light";

const styles: Record<Variant, string> = {
  primary:
    "bg-teal-500 text-ink-900 hover:bg-teal-400 font-medium",
  dark: "bg-ink-900 text-white hover:bg-ink-750 font-medium",
  "ghost-dark": "bg-ink-750 text-white hover:bg-ink-700 font-medium",
  outline:
    "bg-white text-ink-900 border border-ink-200 hover:border-ink-900 font-medium",
  light: "bg-white text-ink-900 hover:bg-ink-100 font-medium",
};

/** Flood variant: the button keeps its base colour; the growing dot repaints it */
const floodStyles: Partial<Record<Variant, string>> = {
  primary: "isolate overflow-hidden !bg-teal-500 hover:text-white focus-visible:text-white delay-75",
  "ghost-dark": "isolate overflow-hidden !bg-ink-750 hover:text-ink-900 focus-visible:text-ink-900 delay-75",
  dark: "isolate overflow-hidden !bg-ink-900 hover:text-ink-900 focus-visible:text-ink-900 delay-75",
};
const floodDot: Partial<Record<Variant, string>> = { primary: "bg-ink-900", "ghost-dark": "bg-teal-500", dark: "bg-teal-500" };
const floodDotHover: Partial<Record<Variant, string>> = {
  primary: "group-hover:bg-teal-500 group-focus-visible:bg-teal-500",
  "ghost-dark": "group-hover:bg-ink-900 group-focus-visible:bg-ink-900",
  dark: "group-hover:bg-ink-900 group-focus-visible:bg-ink-900",
};

type Props = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  size?: "md" | "lg" | "xl";
  dot?: boolean;
  arrow?: boolean;
  magnetic?: boolean;
  /** "Let's talk" style: a dot that grows to flood the button on hover */
  flood?: boolean;
  className?: string;
  children: ReactNode;
};

export function Button({
  variant = "primary",
  size = "lg",
  dot,
  arrow,
  magnetic = true,
  flood = false,
  className,
  children,
  ...rest
}: Props) {
  const el = (
    <Link
      {...rest}
      className={cn(
        "group relative inline-flex items-center justify-center gap-2.5 rounded-full transition-[color,background-color,border-color] duration-200",
        size === "xl" ? "gap-3 px-10 py-5 text-[19px] !font-bold" : size === "lg" ? "px-7 py-4 text-base" : "px-5 py-3 text-[15px]",
        styles[variant],
        flood && floodStyles[variant],
        className,
      )}
    >
      {flood && (
        <span className={cn("relative shrink-0", size === "xl" ? "size-2.5" : "size-2")} aria-hidden>
          <span
            className={cn(
              // The dot must outgrow the button's full width to flood it edge to edge
              "absolute inset-0 -z-10 rounded-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
              size === "xl" ? "group-hover:scale-[110] group-focus-visible:scale-[110]" : "group-hover:scale-[80] group-focus-visible:scale-[80]",
              floodDot[variant],
            )}
          />
          <span
            className={cn(
              "absolute inset-0 rounded-full transition-colors duration-300",
              floodDot[variant],
              floodDotHover[variant],
            )}
          />
        </span>
      )}
      {dot && (
        <span
          className="size-2 rounded-full bg-teal-500"
          aria-hidden
        />
      )}
      <span>{children}</span>
      {arrow && (
        <span aria-hidden className="relative inline-block overflow-hidden">
          <span className="block transition-transform duration-300 group-hover:translate-x-full">
            →
          </span>
          <span className="absolute inset-0 -translate-x-full transition-transform duration-300 group-hover:translate-x-0">
            →
          </span>
        </span>
      )}
    </Link>
  );
  return magnetic ? <Magnetic>{el}</Magnetic> : el;
}

/** Text link with an animated underline and arrow. */
export function TextLink({
  className,
  children,
  ...rest
}: Omit<ComponentProps<typeof Link>, "className"> & {
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link
      {...rest}
      className={cn(
        "group inline-flex items-center gap-1.5 font-semibold text-teal-700 hover:text-teal-800",
        className,
      )}
    >
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1.5px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover:bg-[length:100%_1.5px]">
        {children}
      </span>
      <span
        aria-hidden
        className="transition-transform duration-300 group-hover:translate-x-1"
      >
        →
      </span>
    </Link>
  );
}
