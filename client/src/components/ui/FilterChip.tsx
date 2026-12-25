import { motion } from "framer-motion";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/**
 * Filter chip. `aria-pressed` carries the state, the count is real, and the
 * active indicator is a shared layout element so it slides between chips
 * instead of blinking on/off.
 */
export function FilterChip({
  active,
  count,
  children,
  className,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  active: boolean;
  count?: number;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cn(
        "tap relative isolate gap-2 px-3 text-[length:var(--step--1)] transition-colors",
        active ? "text-paper" : "text-ink-soft hover:text-ink",
        className,
      )}
      {...rest}
    >
      {active && (
        <motion.span
          layoutId="honor-filter-pill"
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-ink"
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        />
      )}
      <span>{children}</span>
      {typeof count === "number" && (
        <span
          className={cn(
            "numeric text-[length:var(--step--2)]",
            active ? "text-paper/60" : "text-ink-mute",
          )}
        >
          {count}
        </span>
      )}
    </button>
  );
}
