import { useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";
import { playerBySlug } from "@/data/players";
import { PlayerHero } from "@/components/player/PlayerHero";
import { Identity } from "@/components/player/Identity";
import { StatPanel } from "@/components/player/StatPanel";
import { HonorWall } from "@/components/player/HonorWall";
import { RallyCanvas } from "@/components/player/RallyCanvas";
import { QuoteBlock } from "@/components/player/QuoteBlock";
import { RelationNav } from "@/components/player/RelationNav";
import NotFound from "@/pages/NotFound";
import { pad2 } from "@/lib/format";

const CHAPTERS = [
  { id: "identity", zh: "人物定性", en: "Identity" },
  { id: "stats", zh: "数据面板", en: "Measure" },
  { id: "honors", zh: "奖牌档案墙", en: "Archive" },
  { id: "moment", zh: "名场面", en: "Moment" },
  { id: "quote", zh: "语录", en: "Voice" },
  { id: "relations", zh: "叙事关联", en: "Echo" },
] as const;

/** Sticky chapter readout: mono type, one line, driven by an observer. */
function ChapterBar({ active }: { active: number }) {
  const { scrollYProgress } = useScroll();
  const chapter = CHAPTERS[active] ?? CHAPTERS[0];

  return (
    <div className="fixed inset-x-0 top-[var(--header-h)] z-40 border-b border-rule bg-paper/85 backdrop-blur-[2px]">
      <div className="shell flex h-8 items-center justify-between gap-4">
        <p className="numeric flex items-center gap-2 text-[length:var(--step--2)] uppercase tracking-[0.2em] text-ink-mute">
          <span className="text-vermilion">{pad2(active + 1)}</span>
          <span aria-hidden="true">/</span>
          <span>{pad2(CHAPTERS.length)}</span>
          <span className="ml-2 text-ink">
            {chapter.zh}
            <span className="ml-2 text-ink-mute">{chapter.en}</span>
          </span>
        </p>
        <p className="numeric hidden text-[length:var(--step--2)] uppercase tracking-[0.2em] text-ink-mute sm:block">
          READING PROGRESS
        </p>
      </div>
      <motion.div
        aria-hidden="true"
        className="h-px origin-left bg-vermilion"
        style={{ scaleX: scrollYProgress }}
      />
    </div>
  );
}

export default function PlayerPage({ slug }: { slug: string }) {
  const player = playerBySlug(slug);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!player) return;
    const targets = CHAPTERS.map((chapter) =>
      document.getElementById(chapter.id),
    ).filter((node): node is HTMLElement => Boolean(node));
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (!visible) return;
        const index = CHAPTERS.findIndex((c) => c.id === visible.target.id);
        if (index >= 0) setActive(index);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 },
    );

    targets.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [player]);

  if (!player) return <NotFound />;

  const [primaryQuote, secondQuote] = player.quotes;
  const momentQuote = secondQuote ?? primaryQuote;

  return (
    <article>
      <ChapterBar active={active} />

      <PlayerHero player={player} />

      <div data-chapter="identity">
        <Identity player={player} />
      </div>

      <div data-chapter="stats">
        <section
          id="stats"
          aria-label="数据面板"
          className="border-b border-rule py-[var(--space-6)]"
        >
          <div className="shell">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow">MEASURE · 数据面板</p>
                <h2 className="mt-2 text-[length:var(--step-3)] leading-none">
                  四个数字
                  <span className="numeric ml-3 align-middle text-[length:var(--step--2)] uppercase tracking-[0.2em] text-ink-mute">
                    Four numbers
                  </span>
                </h2>
              </div>
              <p className="numeric text-[length:var(--step--2)] uppercase tracking-[0.18em] text-ink-mute">
                ±8% TELEMETRY
              </p>
            </div>
            <div className="mt-[var(--space-4)]">
              <StatPanel stats={player.stats} playerName={player.nameZh} />
            </div>
          </div>
        </section>
      </div>

      <HonorWall player={player} />

      <section
        id="moment"
        aria-labelledby="moment-title"
        className="border-b border-rule py-[var(--space-6)]"
      >
        <div className="shell grid gap-[var(--space-4)] lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">SIGNATURE · 名场面</p>
            <h2
              id="moment-title"
              className="mt-2 text-[length:var(--step-3)] leading-none"
            >
              这一分为什么重要
            </h2>
            <p className="mt-3 text-[length:var(--step-0)] leading-[1.8] text-ink">
              不用视频。用一条画出来的球路来说明一件事：旋转改变的不是速度，而是落点。
              球在台面反弹之后仍然带着侧旋继续横向漂移，对手判断的是它原来的方向。
            </p>
            {momentQuote && (
              <p className="mt-3 max-w-[36ch] text-[length:var(--step--1)] italic text-ink-mute">
                「{momentQuote.zh}」
                <span className="ml-1">{momentQuote.en}</span>
              </p>
            )}
          </div>
          <div className="lg:col-span-8">
            <RallyCanvas />
          </div>
        </div>
      </section>

      {primaryQuote && (
        <div id="quote" data-chapter="quote">
          <QuoteBlock
            quote={primaryQuote}
            nameZh={player.nameZh}
            nameEn={player.nameEn}
          />
        </div>
      )}

      <div id="relations" data-chapter="relations">
        <RelationNav player={player} />
      </div>
    </article>
  );
}
