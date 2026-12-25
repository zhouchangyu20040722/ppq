import type { Medal } from "@/types/player";
import { cn } from "@/lib/utils";

const LABEL: Record<Medal, { zh: string; en: string }> = {
  gold: { zh: "金牌", en: "Gold" },
  silver: { zh: "银牌", en: "Silver" },
  bronze: { zh: "铜牌", en: "Bronze" },
};

/**
 * Medal mark: filled / ring / half-filled, always paired with the word so the
 * medal is never conveyed by colour alone. Vermilion is the only accent, so
 * gold is solid vermilion, silver is an ink ring, bronze is half-filled ink.
 */
export function MedalMark({
  medal,
  className,
}: {
  medal: Medal;
  className?: string;
}) {
  const label = LABEL[medal];
  const id = `medal-${medal}`;

  return (
    <span
      className={cn("inline-flex items-center gap-2 whitespace-nowrap", className)}
    >
      <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4 shrink-0">
        {medal === "gold" && <circle cx="8" cy="8" r="7" fill="var(--vermilion)" />}
        {medal === "silver" && (
          <circle cx="8" cy="8" r="6.5" fill="none" stroke="var(--ink)" strokeWidth="1.5" />
        )}
        {medal === "bronze" && (
          <>
            <circle cx="8" cy="8" r="6.5" fill="none" stroke="var(--ink)" strokeWidth="1.2" />
            <path d="M8 1.5a6.5 6.5 0 0 1 0 13Z" fill="var(--ink)" />
          </>
        )}
      </svg>
      <span
        className={cn(
          "text-[length:var(--step--1)]",
          medal === "gold" ? "text-ink" : "text-ink-soft",
        )}
      >
        {label.zh}
        <span className="sr-only">{` (${label.en} medal, mark ${id})`}</span>
      </span>
    </span>
  );
}
