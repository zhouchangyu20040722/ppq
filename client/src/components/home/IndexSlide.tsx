import { useLocation } from "wouter";
import type { Player } from "@/types/player";
import { Portrait } from "@/components/ui/Portrait";
import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/format";
import { sharedPortraitStyle, withViewTransition } from "@/lib/nav";

const BROKEN_EDGE = "polygon(0 0, 100% 0, 100% 82%, 0 100%)";

/**
 * One archived player, one full screen. The portrait bleeds off the left edge
 * and is clipped on a diagonal so it reads as a plate cut out of a book, never
 * as a rounded card. On hover the档案 gains a second, finer line of metadata.
 */
export function IndexSlide({
  player,
  layout,
}: {
  player: Player;
  layout: "rail" | "stack";
}) {
  const [, setLocation] = useLocation();
  const gold = player.honors.filter((h) => h.medal === "gold").length;
  const silver = player.honors.filter((h) => h.medal === "silver").length;
  const bronze = player.honors.filter((h) => h.medal === "bronze").length;

  const open = () =>
    withViewTransition(() => setLocation(`/player/${player.slug}`));

  return (
    <a
      href={`/player/${player.slug}`}
      onClick={(event) => {
        event.preventDefault();
        open();
      }}
      data-cursor="OPEN"
      aria-label={`${player.nameZh}（${player.nameEn}），${player.countryZh}，${player.gripZh}。打开个人档案。`}
      className={cn(
        "group relative block outline-offset-4 transition-colors",
        layout === "rail"
          ? "flex h-full w-screen shrink-0 items-stretch"
          : "border-b border-rule py-[var(--space-4)]",
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden bg-paper-deep/50",
          layout === "rail"
            ? "h-full w-[42vw] shrink-0"
            : "h-[58vw] w-full max-h-[26rem]",
        )}
        style={{ clipPath: layout === "rail" ? BROKEN_EDGE : "none" }}
      >
        <div
          className="h-full w-full transition-transform duration-700 [transition-timing-function:var(--ease-out)] group-hover:scale-[1.04]"
          style={sharedPortraitStyle(player.slug)}
        >
          <Portrait player={player} variant={layout === "rail" ? "card" : "thumb"} className="h-full w-full" />
        </div>
      </div>

      <div
        className={cn(
          "flex min-w-0 flex-col",
          layout === "rail"
            ? "flex-1 justify-center gap-[var(--space-3)] px-[var(--grid-gap)] py-[var(--space-4)]"
            : "mt-[var(--space-3)] gap-[var(--space-2)]",
        )}
      >
        <div className="flex items-baseline gap-3">
          <span className="numeric text-[length:var(--step--1)] tracking-[0.2em] text-vermilion">
            No.{String(player.index).padStart(2, "0")}
          </span>
          <span className="numeric text-[length:var(--step--2)] uppercase tracking-[0.2em] text-ink-mute">
            {player.countryCode} · {player.eraEn}
          </span>
        </div>

        <div>
          <h3
            className={cn(
              "font-[family-name:var(--font-serif-zh)] font-bold leading-[0.9] tracking-[-0.03em]",
              layout === "rail"
                ? "text-[length:var(--step-6)]"
                : "text-[length:var(--step-5)]",
            )}
          >
            {player.nameZh}
          </h3>
          <p className="mt-1 font-[family-name:var(--font-serif-en)] text-[length:var(--step-2)] italic text-ink-soft">
            {player.nameEn}
          </p>
        </div>

        <p className="max-w-[26ch] text-[length:var(--step-1)] leading-[1.5] text-ink">
          {player.tagline.zh}
        </p>

        <dl className="grid max-w-[32rem] grid-cols-2 gap-x-4 gap-y-1.5 text-[length:var(--step--1)] sm:grid-cols-4">
          <Cell label="握拍" value={player.gripZh} />
          <Cell label="身高" value={`${player.heightCm}cm`} />
          <Cell label="巅峰" value={`No.${player.worldRankPeak}`} />
          <Cell label="奖牌" value={`${gold}金 ${silver}银 ${bronze}铜`} />
        </dl>

        <p className="flex flex-wrap gap-1.5">
          {player.styleZh.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="border border-rule-strong px-1.5 py-0.5 text-[length:var(--step--2)] text-ink-soft"
            >
              {tag}
            </span>
          ))}
        </p>

        {/* Second, finer line of the archive — only on hover / focus. */}
        <p
          className={cn(
            "numeric flex flex-wrap gap-x-4 gap-y-1 text-[length:var(--step--2)] uppercase tracking-[0.14em] text-ink-mute",
            "opacity-0 transition-opacity duration-300 [transition-timing-function:var(--ease-out)]",
            "group-hover:opacity-100 group-focus-visible:opacity-100",
          )}
        >
          <span>B. {formatDate(player.birthDate)}</span>
          <span>FROM {player.careerStart}</span>
          <span>{player.honors.length} ENTRIES</span>
          <span className="text-vermilion">OPEN →</span>
        </p>
      </div>
    </a>
  );
}

function Cell({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-t border-rule pt-1">
      <dt className="text-[length:var(--step--2)] uppercase tracking-[0.1em] text-ink-mute">
        {label}
      </dt>
      <dd className="numeric text-ink">{value}</dd>
    </div>
  );
}
