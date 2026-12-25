import { useLocation } from "wouter";
import type { Player } from "@/types/player";
import { playerBySlug, playerNeighbours } from "@/data/players";
import { withViewTransition } from "@/lib/nav";
import { Portrait } from "@/components/ui/Portrait";
import { sharedPortraitStyle } from "@/lib/nav";
import { cn } from "@/lib/utils";

const KIND_LABEL: Record<string, { zh: string; en: string }> = {
  rival: { zh: "对手", en: "Rival" },
  partner: { zh: "搭档", en: "Partner" },
  lineage: { zh: "继承", en: "Lineage" },
};

/**
 * Narrative exits. Three typed relations (rival / partner / lineage) plus the
 * archive's own next/previous order — every exit is a person, never a dead end.
 */
export function RelationNav({ player }: { player: Player }) {
  const [, setLocation] = useLocation();
  const { prev, next } = playerNeighbours(player.slug);

  const go = (slug: string) =>
    withViewTransition(() => setLocation(`/player/${slug}`));

  return (
    <section
      aria-labelledby="relations-title"
      className="border-t border-rule py-[var(--space-6)]"
    >
      <div className="shell">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">ECHO · 叙事关联</p>
            <h2
              id="relations-title"
              className="mt-2 text-[length:var(--step-3)] leading-none"
            >
              谁影响了谁
            </h2>
          </div>
          <p className="numeric hidden text-[length:var(--step--2)] uppercase tracking-[0.18em] text-ink-mute sm:block">
            RIVAL · PARTNER · LINEAGE
          </p>
        </div>

        <ul className="mt-[var(--space-4)] grid gap-[var(--grid-gap)] sm:grid-cols-3">
          {player.relations.map((relation) => {
            const target = playerBySlug(relation.slug);
            if (!target) return null;
            const kind = KIND_LABEL[relation.kind] ?? KIND_LABEL.rival;
            return (
              <li key={`${relation.kind}-${relation.slug}`}>
                <button
                  type="button"
                  onClick={() => go(target.slug)}
                  data-cursor="OPEN"
                  className="group flex w-full items-center gap-3 border-t border-ink pt-3 text-left"
                >
                  <div
                    className="h-20 w-16 shrink-0 overflow-hidden bg-paper-deep/60"
                    style={sharedPortraitStyle(target.slug)}
                  >
                    <Portrait player={target} variant="thumb" className="h-full w-full" />
                  </div>
                  <div className="min-w-0">
                    <p className="numeric text-[length:var(--step--2)] uppercase tracking-[0.2em] text-vermilion">
                      {kind.zh} / {kind.en}
                    </p>
                    <p className="mt-1 truncate text-[length:var(--step-1)]">
                      {target.nameZh}
                    </p>
                    <p className="truncate text-[length:var(--step--1)] text-ink-mute">
                      {relation.labelZh}
                      <span className="ml-1">· {target.nameEn}</span>
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="ml-auto self-start text-[length:var(--step-1)] text-ink-mute transition-transform duration-300 [transition-timing-function:var(--ease-out)] group-hover:translate-x-1 group-hover:text-vermilion"
                  >
                    →
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <nav
          aria-label="档案前后顺序"
          className="mt-[var(--space-5)] grid grid-cols-2 border-t border-rule"
        >
          <button
            type="button"
            onClick={() => go(prev.slug)}
            data-cursor="PREV"
            className={cn(
              "group flex flex-col gap-1 border-r border-rule py-[var(--space-3)] pr-4 text-left",
              "transition-colors hover:text-vermilion",
            )}
          >
            <span className="numeric text-[length:var(--step--2)] uppercase tracking-[0.2em] text-ink-mute">
              ← 上一位 / PREVIOUS
            </span>
            <span className="text-[length:var(--step-2)]">
              {prev.nameZh}
              <span className="ml-2 font-[family-name:var(--font-serif-en)] text-[length:var(--step-1)] italic text-ink-mute">
                {prev.nameEn}
              </span>
            </span>
          </button>
          <button
            type="button"
            onClick={() => go(next.slug)}
            data-cursor="NEXT"
            className="group flex flex-col items-end gap-1 py-[var(--space-3)] pl-4 text-right transition-colors hover:text-vermilion"
          >
            <span className="numeric text-[length:var(--step--2)] uppercase tracking-[0.2em] text-ink-mute">
              下一位 / NEXT →
            </span>
            <span className="text-[length:var(--step-2)]">
              <span className="mr-2 font-[family-name:var(--font-serif-en)] text-[length:var(--step-1)] italic text-ink-mute">
                {next.nameEn}
              </span>
              {next.nameZh}
            </span>
          </button>
        </nav>
      </div>
    </section>
  );
}
