import { motion } from "framer-motion";
import type { Honor } from "@/types/player";
import { MedalMark } from "@/components/ui/MedalMark";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/lib/motion";

/**
 * One archive entry. Milestones are set 1.5× and are allowed to break the
 * right edge of the grid — that is the rhythm accent of the page.
 *
 * The hover annotation is duplicated for keyboard users through
 * `focus-within`, and the row itself is focusable so the note is never
 * mouse-only information.
 */
export function HonorRow({
  honor,
  showYear,
  index,
}: {
  honor: Honor;
  showYear: boolean;
  index: number;
}) {
  const milestone = honor.isMilestone;

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: EASE_OUT, delay: Math.min(index * 0.02, 0.2) }}
      tabIndex={0}
      className={cn(
        "group relative grid grid-cols-[3rem_1fr] items-start gap-x-4 border-b border-rule py-3 sm:grid-cols-[4.5rem_1fr_auto]",
        "focus-visible:bg-ink/[0.03]",
        milestone && "lg:-mr-[6%] lg:border-l-2 lg:border-l-vermilion lg:pl-4",
      )}
    >
      {/* The spine. */}
      <span
        aria-hidden="true"
        className="absolute -left-[13px] top-5 hidden h-px w-3 bg-rule-strong sm:block"
      />

      <p
        className={cn(
          "numeric col-start-1 text-[length:var(--step-2)] leading-none tracking-[-0.02em]",
          milestone ? "text-vermilion" : "text-ink",
          !showYear && "opacity-0",
        )}
        aria-hidden={!showYear}
      >
        {honor.year}
      </p>

      <div className="col-start-2">
        <h4
          className={cn(
            "leading-[1.3] text-ink",
            milestone
              ? "text-[length:var(--step-1)] lg:text-[length:var(--step-2)]"
              : "text-[length:var(--step-0)]",
          )}
        >
          {honor.eventZh}
          {honor.pendingVerification && (
            <span className="numeric ml-2 align-super text-[length:var(--step--2)] text-vermilion">
              [待核对]
            </span>
          )}
        </h4>
        <p className="font-[family-name:var(--font-serif-en)] text-[length:var(--step--1)] italic leading-snug text-ink-mute">
          {honor.eventEn}
        </p>

        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[length:var(--step--1)] text-ink-soft">
          <span className="border border-rule-strong px-1.5 py-px text-[length:var(--step--2)]">
            {honor.disciplineZh}
            <span className="sr-only">{` (${honor.disciplineEn})`}</span>
          </span>
          {honor.partner && (
            <span className="text-[length:var(--step--2)] text-ink-mute">
              搭档 / partner：
              <span className="text-ink-soft">{honor.partner.nameZh}</span>
            </span>
          )}
          {milestone && (
            <span className="numeric text-[length:var(--step--2)] uppercase tracking-[0.2em] text-vermilion">
              MILESTONE
            </span>
          )}
        </div>

        {/* Hover / focus annotation: a hairline and one line of copy. */}
        <div className="mt-1 grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 [transition-timing-function:var(--ease-out)] group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr]">
          <div className="overflow-hidden">
            <p className="flex items-center gap-2 pt-1 text-[length:var(--step--2)] text-vermilion-deep">
              <span className="h-px w-6 bg-vermilion" aria-hidden="true" />
              {honor.noteZh}
            </p>
            <p className="pl-8 text-[length:var(--step--2)] text-ink-mute">
              {honor.noteEn}
            </p>
          </div>
        </div>
      </div>

      <div className="col-span-2 col-start-1 mt-2 flex items-center justify-between sm:col-span-1 sm:col-start-3 sm:mt-0 sm:justify-end">
        <MedalMark medal={honor.medal} />
      </div>
    </motion.li>
  );
}
