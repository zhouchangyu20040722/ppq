import { motion } from "framer-motion";
import type { Honor } from "@/types/player";
import { MedalMark } from "@/components/ui/MedalMark";
import { EASE_OUT } from "@/lib/motion";

const MEDALS = ["gold", "silver", "bronze"] as const;

/** Live tally for the current filter. Counts animate; numbers stay tabular. */
export function MedalTally({ honors }: { honors: Honor[] }) {
  const counts = MEDALS.map((medal) => ({
    medal,
    count: honors.filter((h) => h.medal === medal).length,
  }));
  const milestones = honors.filter((h) => h.isMilestone).length;

  return (
    <div className="border border-rule p-4">
      <p className="eyebrow">TALLY · 汇总</p>
      <p className="mt-1 text-[length:var(--step--2)] text-ink-mute">
        随筛选实时变化
        <span className="sr-only">（Medal tally updates with the filter）</span>
      </p>

      <dl className="mt-3 space-y-1.5">
        {counts.map(({ medal, count }) => (
          <div key={medal} className="flex items-center justify-between gap-3">
            <dt>
              <MedalMark medal={medal} />
            </dt>
            <dd className="numeric text-[length:var(--step-1)] leading-none">
              <motion.span
                key={count}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: EASE_OUT }}
                className="inline-block"
              >
                {String(count).padStart(2, "0")}
              </motion.span>
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-3 border-t border-rule pt-2">
        <p className="flex items-center justify-between text-[length:var(--step--2)] text-ink-mute">
          <span>里程碑 / Milestones</span>
          <span className="numeric text-ink">{String(milestones).padStart(2, "0")}</span>
        </p>
        <p className="flex items-center justify-between text-[length:var(--step--2)] text-ink-mute">
          <span>条目 / Entries</span>
          <span className="numeric text-ink">{String(honors.length).padStart(2, "0")}</span>
        </p>
      </div>

      <div className="mt-3 flex h-1.5 overflow-hidden" aria-hidden="true">
        {counts.map(({ medal, count }) => {
          const total = Math.max(honors.length, 1);
          return (
            <motion.span
              key={medal}
              className="h-full"
              style={{
                backgroundColor:
                  medal === "gold"
                    ? "var(--vermilion)"
                    : medal === "silver"
                      ? "var(--ink)"
                      : "var(--ink-mute)",
                opacity: medal === "bronze" ? 0.45 : medal === "silver" ? 0.7 : 1,
              }}
              animate={{ width: `${(count / total) * 100}%` }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
            />
          );
        })}
      </div>
    </div>
  );
}
