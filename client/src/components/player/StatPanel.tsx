import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type StatKind = "spin" | "speed" | "winrate" | "titles";

/**
 * Four numbers, four micro-graphics — each one drawn in SVG so it shares the
 * site's ink-and-vermilion palette instead of a library's default theme.
 */
export function StatPanel({
  stats,
  playerName,
}: {
  stats: { spinRpm: number; forehandKmh: number; winRatePct: number; titleCount: number };
  playerName: string;
}) {
  const items: {
    kind: StatKind;
    value: number;
    unit: string;
    labelZh: string;
    labelEn: string;
    noteZh: string;
  }[] = [
    {
      kind: "spin",
      value: stats.spinRpm,
      unit: "rpm",
      labelZh: "平均转速",
      labelEn: "Average spin",
      noteZh: "同等水平选手约 4,800–6,500 rpm",
    },
    {
      kind: "speed",
      value: stats.forehandKmh,
      unit: "km/h",
      labelZh: "正手球速",
      labelEn: "Forehand speed",
      noteZh: "球从底线到对侧底线不足 0.2 秒",
    },
    {
      kind: "winrate",
      value: stats.winRatePct,
      unit: "%",
      labelZh: "生涯胜率",
      labelEn: "Career win rate",
      noteZh: "按公开国际赛事单打场次统计 [待核对]",
    },
    {
      kind: "titles",
      value: stats.titleCount,
      unit: "",
      labelZh: "单打冠军",
      labelEn: "Singles titles",
      noteZh: "生涯累计，含世界杯与世乒赛",
    },
  ];

  return (
    <div className="grid gap-x-[var(--grid-gap)] gap-y-[var(--space-4)] sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <MicroStat key={item.kind} {...item} playerName={playerName} />
      ))}
    </div>
  );
}

function MicroStat({
  kind,
  value,
  unit,
  labelZh,
  labelEn,
  noteZh,
  playerName,
}: {
  kind: StatKind;
  value: number;
  unit: string;
  labelZh: string;
  labelEn: string;
  noteZh: string;
  playerName: string;
}) {
  return (
    <figure className="border-t border-ink pt-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p
            aria-hidden="true"
            className="numeric whitespace-nowrap text-[length:var(--step-4)] leading-[0.9] tracking-[-0.03em]"
          >
            {value.toLocaleString("en-US")}
            {unit && (
              <span className="ml-1 text-[length:var(--step--1)] tracking-normal text-ink-mute">
                {unit}
              </span>
            )}
          </p>
          <figcaption className="mt-2">
            <span className="text-[length:var(--step-0)]">{labelZh}</span>
            <span className="numeric ml-2 text-[length:var(--step--2)] uppercase tracking-[0.16em] text-ink-mute">
              {labelEn}
            </span>
          </figcaption>
        </div>
        <Graphic kind={kind} value={value} />
      </div>
      <p className="mt-2 text-[length:var(--step--2)] leading-[1.6] text-ink-mute">
        {noteZh}
      </p>
      <p className="sr-only">
        {playerName} 的{labelZh}为 {value}
        {unit}。{noteZh}
      </p>
    </figure>
  );
}

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

function Graphic({ kind, value }: { kind: StatKind; value: number }) {
  const reduced = useReducedMotion();

  if (kind === "spin") {
    // Concentric rings: spin is repetition, so the graphic is repeated circles.
    return (
      <svg viewBox="0 0 56 56" aria-hidden="true" className="h-14 w-14 shrink-0">
        {[26, 20, 14, 8].map((r, i) => (
          <circle
            key={r}
            cx="28"
            cy="28"
            r={r}
            fill="none"
            stroke={i === 0 ? "var(--vermilion)" : "var(--ink)"}
            strokeOpacity={i === 0 ? 0.9 : 0.22}
            strokeWidth="1"
          />
        ))}
        <circle cx="28" cy="28" r="3" fill="var(--vermilion)" />
      </svg>
    );
  }

  if (kind === "speed") {
    // Acceleration bars, skewed like a trajectory.
    return (
      <svg viewBox="0 0 56 56" aria-hidden="true" className="h-14 w-14 shrink-0">
        {[0, 1, 2, 3].map((i) => (
          <rect
            key={i}
            x={6 + i * 11}
            y={42 - i * 9}
            width="7"
            height={8 + i * 9}
            fill={i === 3 ? "var(--vermilion)" : "var(--ink)"}
            fillOpacity={i === 3 ? 1 : 0.2}
            transform={`skewX(-8)`}
          />
        ))}
      </svg>
    );
  }

  if (kind === "winrate") {
    const dash = 2 * Math.PI * 22;
    return (
      <svg viewBox="0 0 56 56" aria-hidden="true" className="h-14 w-14 shrink-0">
        <circle cx="28" cy="28" r="22" fill="none" stroke="var(--rule-strong)" strokeWidth="1.5" />
        <motion.circle
          cx="28"
          cy="28"
          r="22"
          fill="none"
          stroke="var(--vermilion)"
          strokeWidth="3"
          strokeDasharray={dash}
          initial={{ strokeDashoffset: reduced ? dash * (1 - value / 100) : dash }}
          whileInView={{ strokeDashoffset: dash * (1 - value / 100) }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, ease: EASE }}
          transform="rotate(-90 28 28)"
        />
      </svg>
    );
  }

  // Titles: a stack of marks, one per title (capped at 12).
  return (
    <svg viewBox="0 0 56 56" aria-hidden="true" className="h-14 w-14 shrink-0">
      {Array.from({ length: Math.min(12, Math.max(4, value)) }).map((_, i) => (
        <rect
          key={i}
          x={8 + (i % 4) * 11}
          y={44 - Math.floor(i / 4) * 11}
          width="7"
          height="7"
          fill={i % 4 === 0 ? "var(--vermilion)" : "var(--ink)"}
          fillOpacity={i % 4 === 0 ? 1 : 0.22}
        />
      ))}
    </svg>
  );
}

export function StatPanelSection({
  title,
  children,
}: {
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id="stats" aria-labelledby="stats-title" className="border-b border-rule py-[var(--space-6)]">
      <div className="shell">
        <div className="flex items-end justify-between gap-4">
          <p className="eyebrow">MEASURE · 数据面板</p>
          <p className="numeric text-[length:var(--step--2)] uppercase tracking-[0.18em] text-ink-mute">
            ±8% TELEMETRY MARGIN
          </p>
        </div>
        <h2 id="stats-title" className="mt-2 mb-[var(--space-4)] text-[length:var(--step-3)] leading-none">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
