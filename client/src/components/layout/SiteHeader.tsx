import { useLocation, Link } from "wouter";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { site } from "@/data/site";
import { SoundToggle } from "./SoundToggle";
import { withViewTransition } from "@/lib/nav";

/** Fixed masthead: wordmark, two destinations, sound switch, scroll progress. */
export function SiteHeader() {
  const [location, setLocation] = useLocation();

  const go = (href: string) => {
    if (href !== location) withViewTransition(() => setLocation(href));
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-rule bg-paper/85 backdrop-blur-[2px]">
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-vermilion"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      />
      <div className="shell flex h-[var(--header-h)] items-center justify-between gap-4">
        <Link
          href="/"
          onClick={(e) => {
            e.preventDefault();
            go("/");
          }}
          className="tap group flex items-center gap-3 pr-2"
          data-cursor="INDEX"
        >
          <span
            aria-hidden="true"
            className="inline-block size-3 shrink-0 rounded-full border border-ink"
          >
            <span className="mx-auto block size-1 translate-y-1/2 rounded-full bg-vermilion" />
          </span>
          <span className="font-[family-name:var(--font-serif-zh)] text-[length:var(--step-0)] font-bold tracking-[0.02em]">
            {site.titleZh}
          </span>
          <span className="numeric hidden text-[length:var(--step--2)] uppercase tracking-[0.22em] text-ink-mute sm:inline">
            {site.titleEn}
          </span>
        </Link>

        <nav aria-label="主导航" className="flex items-center gap-1 sm:gap-2">
          {site.nav.map((item) => {
            const active =
              item.href === "/"
                ? location === "/"
                : location.startsWith(item.href);
            return (
              <button
                key={item.href}
                type="button"
                onClick={() => go(item.href)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "tap relative px-2 text-[length:var(--step--1)] tracking-[0.04em] transition-colors",
                  active ? "text-ink" : "text-ink-mute hover:text-ink",
                )}
                data-cursor="OPEN"
              >
                {item.labelZh}
                <span className="sr-only">{` — ${item.labelEn}`}</span>
                {active && (
                  <motion.span
                    layoutId="header-active"
                    aria-hidden="true"
                    className="absolute inset-x-1 bottom-1.5 h-px bg-vermilion"
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
              </button>
            );
          })}
          <span
            aria-hidden="true"
            className="mx-1 hidden h-4 w-px bg-rule sm:block"
          />
          <SoundToggle />
        </nav>
      </div>
    </header>
  );
}
