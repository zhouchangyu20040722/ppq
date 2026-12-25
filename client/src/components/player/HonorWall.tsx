import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { HonorCategory, Player } from "@/types/player";
import { FilterChip } from "@/components/ui/FilterChip";
import { MedalMark } from "@/components/ui/MedalMark";
import { HonorRow } from "./HonorRow";
import { MedalTally } from "./MedalTally";
import { readSession, writeSession } from "@/lib/nav";
import { cn } from "@/lib/utils";

type Filter = HonorCategory | "all";

const FILTERS: { key: Filter; zh: string; en: string }[] = [
  { key: "all", zh: "全部", en: "All" },
  { key: "olympic", zh: "奥运会", en: "Olympic" },
  { key: "worlds", zh: "世乒赛", en: "Worlds" },
  { key: "worldcup", zh: "世界杯", en: "World Cup" },
  { key: "wtt", zh: "WTT", en: "WTT" },
  { key: "asiangames", zh: "亚运会", en: "Asian Games" },
  { key: "other", zh: "其他", en: "Other" },
];

/**
 * The medal archive. Filter chips are `aria-pressed` buttons; reordering is a
 * framer-motion layout animation (FLIP), and the chosen filter is remembered
 * for the session so a trip to a partner's page and back keeps the view.
 */
export function HonorWall({ player }: { player: Player }) {
  const storageKey = `honor-filter:${player.slug}`;
  const [filter, setFilter] = useState<Filter>(() =>
    readSession<Filter>(storageKey, "all"),
  );

  const counts = useMemo(() => {
    const map = new Map<Filter, number>([["all", player.honors.length]]);
    for (const honor of player.honors) {
      map.set(honor.category, (map.get(honor.category) ?? 0) + 1);
    }
    return map;
  }, [player]);

  const visible = useMemo(() => {
    const list =
      filter === "all"
        ? [...player.honors]
        : player.honors.filter((honor) => honor.category === filter);
    return list.sort(
      (a, b) => b.year - a.year || (b.month ?? 0) - (a.month ?? 0),
    );
  }, [player, filter]);

  const choose = (next: Filter) => {
    setFilter(next);
    writeSession(storageKey, next);
  };

  return (
    <section
      id="honors"
      aria-labelledby="honors-title"
      className="border-b border-rule py-[var(--space-6)]"
    >
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">ARCHIVE · 获奖情况</p>
            <h2 id="honors-title" className="mt-2 text-[length:var(--step-4)] leading-none">
              奖牌档案墙
            </h2>
            <p className="mt-2 max-w-[44ch] text-[length:var(--step--1)] text-ink-soft">
              {player.honors.length} 条公开纪录，按年份倒序。里程碑条目放大 1.5
              倍并破版，作为节奏重音。
            </p>
          </div>

          {/* Legend: the medals are decoded in words, never by colour alone. */}
          <div className="flex items-center gap-4 border border-rule px-3 py-2">
            <MedalMark medal="gold" />
            <MedalMark medal="silver" />
            <MedalMark medal="bronze" />
            <span className="text-[length:var(--step--2)] text-ink-mute">
              实心 / 空心 / 半实心
              <span className="sr-only">（filled, ring, half-filled）</span>
            </span>
          </div>
        </div>

        <div
          role="group"
          aria-label="按赛事类型筛选奖项"
          className="mt-[var(--space-4)] flex flex-wrap items-center gap-x-1 gap-y-2 border-y border-rule py-2"
        >
          {FILTERS.map((item) => (
            <FilterChip
              key={item.key}
              active={filter === item.key}
              count={counts.get(item.key) ?? 0}
              onClick={() => choose(item.key)}
              aria-label={`${item.zh} ${item.en}`}
            >
              {item.zh}
            </FilterChip>
          ))}
          <p className="numeric ml-auto text-[length:var(--step--2)] uppercase tracking-[0.16em] text-ink-mute">
            {visible.length} ENTRIES SHOWN
          </p>
        </div>

        <div className="mt-[var(--space-4)] grid gap-[var(--space-5)] lg:grid-cols-12">
          <div className="relative lg:col-span-8">
            <span
              aria-hidden="true"
              className="absolute -left-px top-0 hidden h-full w-px bg-rule sm:block"
            />

            <AnimatePresence initial={false} mode="popLayout">
              {visible.length > 0 ? (
                <motion.ul layout className="sm:pl-4">
                  {visible.map((honor, i) => (
                    <HonorRow
                      key={`${honor.year}-${honor.month}-${honor.eventEn}-${honor.disciplineEn}-${honor.medal}`}
                      honor={honor}
                      index={i}
                      showYear={
                        i === 0 || visible[i - 1]?.year !== honor.year
                      }
                    />
                  ))}
                </motion.ul>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="border border-dashed border-rule-strong p-8"
                >
                  <p className="text-[length:var(--step-1)]">
                    这一栏暂时是空的。
                    <span className="text-ink-mute"> / Nothing filed under this heading.</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => choose("all")}
                    className="tap mt-3 -ml-2 px-2 text-[length:var(--step--1)] text-vermilion-deep underline decoration-vermilion decoration-1 underline-offset-4"
                  >
                    清除筛选，查看全部
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <aside className="lg:col-span-3 lg:col-start-10">
            <div className={cn("lg:sticky lg:top-[calc(var(--header-h)+1rem)]")}>
              <MedalTally honors={visible} />
              <p className="mt-2 text-[length:var(--step--2)] leading-[1.6] text-ink-mute">
                条目信息来自 ITTF / WTT / 国际奥委会公开纪录。标注 [待核对]
                的条目仍需官方资料确认。
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
