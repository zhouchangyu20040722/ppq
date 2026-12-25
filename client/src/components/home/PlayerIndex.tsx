import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { players } from "@/data/players";
import { IndexSlide } from "./IndexSlide";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { pad2 } from "@/lib/format";

/**
 * The portrait index.
 *
 * Desktop: a pinned rail — the section is N×100vh tall, the inner viewport is
 * sticky, and vertical scroll is translated into horizontal travel. Wheel,
 * trackpad, scrollbar and arrow keys all drive the same `scrollY`, so there is
 * only one scroll system on the page.
 *
 * Mobile / reduced motion: the rail degrades to a vertical stack. The two
 * layouts are separate components so the scroll-linked rail is only ever
 * mounted together with the element its `useScroll` measures.
 */
export function PlayerIndex() {
  const reduced = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  if (isDesktop && !reduced) return <RailIndex />;
  return <StackIndex />;
}

function StackIndex() {
  return (
    <section
      id="index"
      aria-labelledby="index-title"
      className="border-t border-rule py-[var(--space-6)]"
    >
      <div className="shell">
        <IndexHeading />
        <ul className="mt-[var(--space-4)]">
          {players.map((player) => (
            <li key={player.slug}>
              <IndexSlide player={player} layout="stack" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function RailIndex() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0vw", `-${(players.length - 1) * 100}vw`],
  );

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = Math.min(
      players.length - 1,
      Math.max(0, Math.round(value * (players.length - 1))),
    );
    setActive((prev) => (prev === next ? prev : next));
  });

  const step = (direction: number) => {
    window.scrollBy({
      top: direction * window.innerHeight,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="index"
      aria-labelledby="index-title"
      ref={ref}
      className="relative border-t border-rule"
      style={{ height: `${players.length * 100}vh` }}
    >
      <div
        className="sticky top-0 flex h-[100svh] flex-col overflow-hidden"
        tabIndex={0}
        role="group"
        aria-roledescription="横向档案"
        aria-label="群像索引。使用左右方向键翻页，Tab 进入单张档案。"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            step(1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            step(-1);
          }
        }}
      >
        <div className="flex items-end justify-between gap-6 border-b border-rule pb-2 pt-[calc(var(--header-h)+var(--space-2))]">
          <div className="shell flex w-full items-end justify-between gap-6">
            <IndexHeading />
            <p className="numeric shrink-0 pb-1 text-[length:var(--step--1)] tracking-[0.2em] text-ink">
              {pad2(active + 1)}
              <span className="mx-1 text-ink-mute">/</span>
              <span className="text-ink-mute">{pad2(players.length)}</span>
              <span className="ml-4 hidden text-[length:var(--step--2)] uppercase text-ink-mute lg:inline">
                ← → TO ADVANCE
              </span>
            </p>
          </div>
        </div>

        <motion.div
          className="flex min-h-0 flex-1 will-change-transform"
          style={{ x }}
        >
          {players.map((player) => (
            <IndexSlide key={player.slug} player={player} layout="rail" />
          ))}
        </motion.div>

        <div aria-hidden="true" className="h-px w-full bg-rule">
          <motion.div
            className="h-px origin-left bg-vermilion"
            style={{ scaleX: scrollYProgress }}
          />
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        当前档案：{players[active]?.nameZh}，第 {active + 1} 位，共{" "}
        {players.length} 位。
      </p>
    </section>
  );
}

function IndexHeading() {
  return (
    <div>
      <p className="eyebrow">INDEX · {players.length} ARCHIVED ENTRIES</p>
      <h2
        id="index-title"
        className="mt-1 font-[family-name:var(--font-serif-zh)] text-[length:var(--step-2)] font-bold tracking-[-0.01em]"
      >
        群像
        <span className="ml-3 align-middle font-[family-name:var(--font-mono)] text-[length:var(--step--2)] uppercase tracking-[0.22em] text-ink-mute">
          The Index
        </span>
      </h2>
    </div>
  );
}
