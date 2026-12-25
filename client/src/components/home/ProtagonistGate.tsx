import { useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";
import { useReducedMotion } from "framer-motion";
import { playerBySlug } from "@/data/players";
import { withViewTransition } from "@/lib/nav";

/**
 * The protagonist gate: a full-bleed ink block whose only light is a
 * `mix-blend-mode: difference` spot that follows the pointer. It exists to do
 * exactly one thing — send you to Wang Chuqin's page.
 */
export function ProtagonistGate() {
  const [, setLocation] = useLocation();
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 0.5, y: 0.5 });
  const player = playerBySlug("wang-chuqin");

  useEffect(() => {
    const node = ref.current;
    if (!node || reduced) return;
    let frame = 0;
    let next = { x: 0.5, y: 0.5 };

    const apply = () => {
      frame = 0;
      setSpot(next);
    };

    const onMove = (event: PointerEvent) => {
      const rect = node.getBoundingClientRect();
      next = {
        x: (event.clientX - rect.left) / rect.width,
        y: (event.clientY - rect.top) / rect.height,
      };
      if (!frame) frame = requestAnimationFrame(apply);
    };

    node.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      node.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduced]);

  const go = () => withViewTransition(() => setLocation("/player/wang-chuqin"));

  return (
    <section
      ref={ref}
      aria-labelledby="gate-title"
      className="relative isolate overflow-hidden bg-ink py-[var(--space-8)] text-paper"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: `radial-gradient(38rem 38rem at ${spot.x * 100}% ${spot.y * 100}%, rgba(255,255,255,0.92), transparent 62%)`,
          mixBlendMode: "difference",
        }}
      />

      <div className="shell relative z-10 flex flex-col gap-[var(--space-5)] lg:flex-row lg:items-end lg:justify-between">
        <div className="flex items-start gap-[var(--space-4)]">
          <p
            aria-hidden="true"
            className="vertical-rl font-[family-name:var(--font-serif-zh)] text-[length:var(--step-6)] font-bold leading-[0.9] tracking-[0.06em]"
          >
            王楚钦
          </p>
          <div className="flex flex-col gap-2 pt-2">
            <p className="numeric text-[length:var(--step--2)] uppercase tracking-[0.24em] text-paper/60">
              ARCHIVE No.01 · CHN · LEFT SHAKEHAND
            </p>
            <h2
              id="gate-title"
              className="font-[family-name:var(--font-serif-en)] text-[length:var(--step-3)] italic leading-none"
            >
              WANG CHUQIN
            </h2>
            <p className="max-w-[30ch] text-[length:var(--step-1)] leading-[1.5] text-paper/80">
              左手横板，把旋转打成语言。
            </p>
            <p className="max-w-[34ch] text-[length:var(--step--1)] text-paper/55">
              {player?.honors.length ?? 0} 条档案 · 2 枚奥运金牌 · 2025 世乒赛男单冠军
            </p>
          </div>
        </div>

        <div className="flex flex-col items-start gap-3">
          <p className="max-w-[36ch] text-[length:var(--step--1)] leading-[1.7] text-paper/60">
            三次转折：东京的团体拼图、巴黎的双面、多哈的闭环。数据、奖牌墙与一条真实球路，都在他的页面里。
          </p>
          <button
            type="button"
            onClick={go}
            data-cursor="ENTER"
            className="tap group flex items-center gap-4 border-b border-paper/40 pb-2 text-[length:var(--step-1)] tracking-[0.02em] transition-colors hover:border-vermilion hover:text-vermilion"
          >
            进入王楚钦的档案
            <span className="numeric text-[length:var(--step--1)] uppercase tracking-[0.2em]">
              OPEN →
            </span>
          </button>
          <p className="numeric text-[length:var(--step--2)] uppercase tracking-[0.18em] text-paper/40">
            MOVE THE POINTER · THE LIGHT IS THE BALL
          </p>
        </div>
      </div>
    </section>
  );
}
