import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/**
 * The only button in the system: ink block or hairline ghost. No shadows, no
 * rounded corners beyond 2px, a 44px hit area always.
 */
export function Button({
  variant = "solid",
  cursor,
  className,
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "solid" | "ghost";
  cursor?: string;
}) {
  return (
    <button
      type="button"
      data-cursor={cursor}
      className={cn(
        "tap inline-flex items-center justify-center gap-2 px-5 py-3 text-[length:var(--step-0)] tracking-[0.02em]",
        "transition-colors duration-200 [transition-timing-function:var(--ease-out)]",
        variant === "solid"
          ? "bg-ink text-paper hover:bg-vermilion"
          : "border border-rule-strong text-ink hover:border-vermilion hover:text-vermilion",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
