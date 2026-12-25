import type { ReactNode } from "react";
import { players } from "@/data/players";
import { dataWall } from "@/data/site";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";

const maxSpin = Math.max(...players.map((p) => p.stats.spinRpm));
const maxSpeed = Math.max(...players.map((p) => p.stats.forehandKmh));

/**
 * The data wall. Charts are hand-drawn SVG — no chart library, no borrowed
 * palette: ink bars at 18% and one vermilion bar for the archive maximum.
 */
export function DataWall() {
  return (
    <section
      aria-labelledby="data-title"
      className="border-t border-rule py-[var(--space-7)]"
    >
      <div className="shell">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">MEASURE · 数据墙</p>
            <h2 id="data-title" className="mt-2 text-[length:var(--step-4)] leading-[0.95]">
              四个数字
            </h2>
          </div>
          <p className="max-w-[36ch] text-[length:var(--step--1)] text-ink-mute">
            转速与球速为公开转播遥测的量级估算（±8%），金牌与里程碑由档案自动汇总。
          </p>
        </div>

        <dl className="mt-[var(--space-5)] grid gap-x-[var(--grid-gap)] gap-y-[var(--space-4)] sm:grid-cols-2 lg:grid-cols-4">
          {dataWall.map((figure, i) => (
            <Reveal key={figure.labelEn} delay={i * 0.06} className="border-t border-ink pt-3">
              <dd className="numeric whitespace-nowrap text-[length:var(--step-4)] leading-[0.9] tracking-[-0.03em]">
                <CountUp value={figure.value} suffix={figure.suffix} />
              </dd>
              <dt className="mt-2 text-[length:var(--step-0)] text-ink">{figure.labelZh}</dt>
              <p className="text-[length:var(--step--2)] uppercase tracking-[0.16em] text-ink-mute">
                {figure.labelEn}
              </p>
              <p className="mt-2 text-[length:var(--step--1)] leading-[1.6] text-ink-soft">
                {figure.captionZh}
              </p>
            </Reveal>
          ))}
        </dl>

        <div className="mt-[var(--space-6)] grid gap-[var(--space-5)] lg:grid-cols-2">
          <Figure
            titleZh="转速谱 / 档案内十二人"
            titleEn="Spin spectrum across the archive"
            captionZh={`最高 ${maxSpin} rpm · 最低 ${Math.min(...players.map((p) => p.stats.spinRpm))} rpm`}
            captionEn="Bars are drawn from the archive's own figures; the vermilion bar is the maximum."
          >
            <svg
              viewBox="0 0 480 150"
              role="img"
              aria-label="档案内十二位运动员的转速条形图，数值区间 5200 至 6300 转每分钟。"
              className="h-auto w-full"
            >
              {players.map((player, i) => {
                const height = (player.stats.spinRpm / maxSpin) * 110;
                const x = i * 40 + 8;
                const isMax = player.stats.spinRpm === maxSpin;
                return (
                  <g key={player.slug}>
                    <rect
                      x={x}
                      y={120 - height}
                      width="24"
                      height={height}
                      fill={isMax ? "var(--vermilion)" : "var(--ink)"}
                      opacity={isMax ? 1 : 0.18}
                    />
                    <text
                      x={x + 12}
                      y={134}
                      textAnchor="middle"
                      className="fill-current text-ink-mute"
                      style={{ font: "9px var(--font-mono)", letterSpacing: "0.05em" }}
                    >
                      {player.initials}
                    </text>
                  </g>
                );
              })}
              <line x1="0" y1="120" x2="480" y2="120" stroke="var(--rule-strong)" strokeWidth="1" />
            </svg>
          </Figure>

          <Figure
            titleZh="正手球速 / 横向刻度"
            titleEn="Forehand speed ladder"
            captionZh={`最快 ${maxSpeed} km/h · 从底线到底线不足 0.35 秒`}
            captionEn="One dot per athlete on a shared scale — an honest, low-ink chart."
          >
            <svg
              viewBox="0 0 480 150"
              role="img"
              aria-label="档案内十二位运动员的正手球速分布，区间 86 至 104 公里每小时。"
              className="h-auto w-full"
            >
              {[0, 1, 2, 3, 4].map((tick) => {
                const x = (tick / 4) * 460 + 10;
                return (
                  <g key={tick}>
                    <line
                      x1={x}
                      y1="30"
                      x2={x}
                      y2="120"
                      stroke="var(--rule)"
                      strokeWidth="1"
                    />
                    <text
                      x={x}
                      y="138"
                      textAnchor="middle"
                      className="fill-current text-ink-mute"
                      style={{ font: "9px var(--font-mono)" }}
                    >
                      {Math.round(80 + tick * 8)}
                    </text>
                  </g>
                );
              })}
              {players.map((player, i) => {
                const x =
                  ((player.stats.forehandKmh - 80) / 32) * 460 + 10;
                const y = 40 + (i % 4) * 22;
                const isMax = player.stats.forehandKmh === maxSpeed;
                return (
                  <circle
                    key={player.slug}
                    cx={x}
                    cy={y}
                    r={isMax ? 5 : 3.5}
                    fill={isMax ? "var(--vermilion)" : "var(--ink)"}
                    opacity={isMax ? 1 : 0.35}
                  />
                );
              })}
            </svg>
          </Figure>
        </div>
      </div>
    </section>
  );
}

function Figure({
  titleZh,
  titleEn,
  captionZh,
  captionEn,
  children,
}: {
  titleZh: string;
  titleEn: string;
  captionZh: string;
  captionEn: string;
  children: ReactNode;
}) {
  return (
    <figure className="border-t border-rule pt-3">
      <figcaption>
        <p className="text-[length:var(--step-0)] font-medium text-ink">{titleZh}</p>
        <p className="numeric text-[length:var(--step--2)] uppercase tracking-[0.16em] text-ink-mute">
          {titleEn}
        </p>
      </figcaption>
      <div className="mt-3">{children}</div>
      <p className="mt-2 text-[length:var(--step--1)] text-ink-soft">{captionZh}</p>
      <p className="text-[length:var(--step--2)] text-ink-mute">{captionEn}</p>
    </figure>
  );
}
