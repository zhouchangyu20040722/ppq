import { Link, useLocation } from "wouter";
import { site } from "@/data/site";
import { players } from "@/data/players";
import { withViewTransition } from "@/lib/nav";

/**
 * Colophon, not a link dump: sources, licence of the design, and the note that
 * every portrait is a placeholder until a licensed photograph is supplied.
 */
export function SiteFooter() {
  const [, setLocation] = useLocation();

  return (
    <footer className="border-t border-rule py-[var(--space-6)]">
      <div className="shell grid gap-[var(--space-4)] md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="font-[family-name:var(--font-serif-zh)] text-[length:var(--step-1)] font-bold">
            {site.titleZh}
            <span className="numeric ml-2 text-[length:var(--step--2)] uppercase tracking-[0.2em] text-ink-mute">
              {site.titleEn}
            </span>
          </p>
          <p className="mt-2 max-w-[34ch] text-[length:var(--step--1)] text-ink-soft">
            一份关于 40 毫米球与它的人的资料汇编。以王楚钦为核心，收录十二位运动员的公开赛事记录。
          </p>
        </div>

        <nav aria-label="档案人物" className="md:col-span-4">
          <p className="eyebrow">ENTRIES</p>
          <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-[length:var(--step--1)]">
            {players.slice(0, 8).map((player) => (
              <li key={player.slug}>
                <Link
                  href={`/player/${player.slug}`}
                  onClick={(event) => {
                    event.preventDefault();
                    withViewTransition(() => setLocation(`/player/${player.slug}`));
                  }}
                  className="text-ink-mute transition-colors hover:text-vermilion"
                >
                  No.{String(player.index).padStart(2, "0")} {player.nameZh}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <p className="eyebrow">COLOPHON</p>
          <ul className="mt-2 space-y-1 text-[length:var(--step--2)] leading-[1.7] text-ink-mute">
            <li>数据来源：ITTF / WTT / 国际奥委会公开赛事记录，未收录条目以【待核对】标注。</li>
            <li>肖像为可替换的抽象占位组件，不含任何真人照片。</li>
            <li>字体：Noto Serif SC · Noto Sans SC · Playfair Display · JetBrains Mono。</li>
            <li>本页仅为设计作品，非官方站点，与任何协会无关。</li>
          </ul>
          <p className="numeric mt-3 text-[length:var(--step--2)] uppercase tracking-[0.18em] text-ink-mute">
            40.00 MM · 2.7 G · EST. 2026
          </p>
        </div>
      </div>
    </footer>
  );
}
