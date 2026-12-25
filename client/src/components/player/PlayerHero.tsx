import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { Player } from "@/types/player";
import { Portrait } from "@/components/ui/Portrait";
import { Rule } from "@/components/ui/Section";
import { sharedPortraitStyle } from "@/lib/nav";
import { formatDate } from "@/lib/format";
import { EASE_OUT } from "@/lib/motion";

/**
 * Sticky hero: the portrait is fixed to the viewport while the information
 * column keeps flowing past it. The portrait drifts a few pixels and scales
 * 1 → 1.06 over the whole section; the en dash numbers are the archive's facts.
 */
export function PlayerHero({ player }: { player: Player }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 1.07]);
  const y = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -32]);

  return (
    <section
      ref={ref}
      aria-labelledby="player-title"
      className="relative border-b border-rule pt-[var(--header-h)]"
    >
      <div className="grid lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[var(--header-h)]">
            <motion.div
              style={{ scale, y, ...sharedPortraitStyle(player.slug) }}
              className="relative aspect-[4/5] w-full overflow-hidden lg:aspect-auto lg:h-[calc(100svh-var(--header-h))]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, ease: EASE_OUT }}
            >
              <Portrait player={player} variant="hero" priority className="h-full w-full" />
            </motion.div>
            <div className="hidden items-center justify-between px-[var(--shell-pad)] py-3 lg:flex">
              <p className="numeric text-[length:var(--step--2)] uppercase tracking-[0.2em] text-ink-mute">
                PLATE {String(player.index).padStart(2, "0")} / 12
              </p>
              <p className="numeric text-[length:var(--step--2)] uppercase tracking-[0.2em] text-ink-mute">
                {player.countryEn}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center gap-[var(--space-4)] px-[var(--shell-pad)] py-[var(--space-5)] lg:col-span-7 lg:min-h-[110svh] lg:py-[var(--space-7)] lg:pl-[var(--grid-gap)]">
          <p className="eyebrow">
            {player.nameEn} · {player.countryEn} · {player.eraEn}
          </p>

          <div>
            <h1
              id="player-title"
              className="text-[length:var(--step-6)] leading-[0.86] tracking-[-0.04em]"
            >
              {player.nameZh}
            </h1>
            <p className="mt-3 font-[family-name:var(--font-serif-en)] text-[length:var(--step-3)] italic leading-none text-ink-soft">
              {player.nameEn}
            </p>
          </div>

          <p className="max-w-[26ch] border-l border-vermilion pl-4 text-[length:var(--step-2)] leading-[1.35] font-[family-name:var(--font-serif-zh)]">
            {player.tagline.zh}
          </p>
          <p className="max-w-[34ch] text-[length:var(--step--1)] italic text-ink-mute">
            {player.tagline.en}
          </p>

          <Rule tick="FACTS" className="max-w-[34rem]" />

          <dl className="grid max-w-[38rem] grid-cols-2 gap-x-6 gap-y-3 text-[length:var(--step--1)] sm:grid-cols-3">
            <Fact label="出生 / Born" value={formatDate(player.birthDate)} />
            <Fact label="籍贯 / From" value={player.birthplaceZh} />
            <Fact label="握拍 / Grip" value={player.gripZh} />
            <Fact label="身高 / Height" value={`${player.heightCm} cm`} mono />
            <Fact label="生涯自 / Since" value={String(player.careerStart)} mono />
            <Fact label="巅峰排名 / Peak" value={`#${player.worldRankPeak}`} mono />
            <div className="col-span-2 sm:col-span-3">
              <dt className="text-ink-mute">打法 / Style</dt>
              <dd className="mt-1 flex flex-wrap gap-1.5">
                {player.styleZh.map((style, i) => (
                  <span
                    key={style}
                    className="border border-rule-strong px-2 py-0.5 text-[length:var(--step--2)]"
                    title={player.styleEn[i]}
                  >
                    {style}
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          <p className="numeric text-[length:var(--step--2)] uppercase tracking-[0.2em] text-ink-mute">
            SCROLL — 档案正文 ↓
          </p>
        </div>
      </div>
    </section>
  );
}

function Fact({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="border-t border-rule pt-1.5">
      <dt className="text-[length:var(--step--2)] uppercase tracking-[0.12em] text-ink-mute">
        {label}
      </dt>
      <dd className={mono ? "numeric text-ink" : "text-ink"}>{value}</dd>
    </div>
  );
}
