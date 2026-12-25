import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** A 1px integral rule with an optional vermilion tick naming the section. */
export function Rule({
  tick,
  className,
  tone = "ink",
}: {
  tick?: string;
  className?: string;
  tone?: "ink" | "paper";
}) {
  return (
    <div
      className={cn(
        "relative flex items-center gap-3",
        tone === "ink" ? "text-ink-mute" : "text-paper/50",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "h-px flex-1",
          tone === "ink" ? "bg-rule" : "bg-[var(--paper-inverse-rule)]",
        )}
      />
      {tick && (
        <span className="numeric shrink-0 text-[length:var(--step--2)] uppercase tracking-[0.24em]">
          {tick}
        </span>
      )}
    </div>
  );
}

/** Section header: mono eyebrow, bilingual title, optional vertical anchor. */
export function SectionHeading({
  eyebrowZh,
  eyebrowEn,
  titleZh,
  titleEn,
  lead,
  children,
  vertical,
  align = "start",
  className,
}: {
  eyebrowZh: string;
  eyebrowEn: string;
  titleZh: ReactNode;
  titleEn?: string;
  lead?: ReactNode;
  children?: ReactNode;
  vertical?: string;
  align?: "start" | "between";
  className?: string;
}) {
  return (
    <header
      className={cn(
        "flex flex-col gap-[var(--space-3)]",
        align === "between" && "lg:flex-row lg:items-end lg:justify-between",
        className,
      )}
    >
      <div className="max-w-[46ch]">
        <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1">
          <span>{eyebrowZh}</span>
          <span aria-hidden="true" className="text-rule-strong">
            /
          </span>
          <span>{eyebrowEn}</span>
        </p>
        <h2 className="mt-[var(--space-2)] text-[length:var(--step-4)] leading-[0.95]">
          {titleZh}
        </h2>
        {titleEn && (
          <p className="mt-2 font-[family-name:var(--font-serif-en)] text-[length:var(--step-1)] italic text-ink-mute">
            {titleEn}
          </p>
        )}
        {lead && (
          <div className="mt-[var(--space-2)] max-w-[var(--measure)] text-[length:var(--step-0)] text-ink-soft">
            {lead}
          </div>
        )}
      </div>

      {children && <div className="shrink-0">{children}</div>}

      {vertical && (
        <p
          aria-hidden="true"
          className="vertical-rl hidden self-start font-[family-name:var(--font-serif-zh)] text-[length:var(--step-2)] tracking-[0.3em] text-ink/15 lg:block"
        >
          {vertical}
        </p>
      )}
    </header>
  );
}
