import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SphereCanvas } from "./SphereCanvas";
import { KineticHeadline } from "@/components/motion/KineticHeadline";
import { site, heroStats } from "@/data/site";
import { EASE_OUT } from "@/lib/motion";
import { pad2 } from "@/lib/format";

/** Live telemetry: one RAF-throttled listener drives all three numbers. */
function HeroStatus() {
  const [state, setState] = useState({ progress: 0 });

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setState({
        progress: Math.min(
          1,
          window.scrollY / Math.max(1, window.innerHeight),
        ),
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const rotation = Math.round(heroStats.rotationRps + state.progress * 26);
  const bpm = Math.round(heroStats.rhythmBpm + state.progress * 18);

  return (
    <p
      className="numeric text-[length:var(--step--2)] uppercase tracking-[0.16em] text-ink-mute"
      aria-live="off"
    >
      <span aria-hidden="true">
        ROTATION {pad2(rotation)} RPS
        <span className="mx-2 text-rule-strong">·</span>
        RHYTHM {bpm} BPM
        <span className="mx-2 text-rule-strong">·</span>
        SCROLL {state.progress.toFixed(2)}
      </span>
      <span className="sr-only">
        当前状态：球体自转每秒 {rotation} 转，节拍每分钟 {bpm} 拍，已滚动页面
        {Math.round(state.progress * 100)}%。
      </span>
    </p>
  );
}

export function HomeHero() {
  const reduced = useReducedMotion();

  return (
    <section
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-clip pb-[var(--space-4)] pt-[calc(var(--header-h)+var(--space-4))]"
    >
      <SphereCanvas
        className="pointer-events-auto absolute inset-y-0 right-[-18%] z-0 h-full w-[115%] opacity-90 lg:right-[-6%] lg:w-[62%]"
      />

      <div className="shell relative z-10 flex flex-1 flex-col justify-between gap-[var(--space-5)]">
        <div className="flex items-start justify-between gap-6">
          <p className="eyebrow max-w-[22ch]">
            ARCHIVE 001
            <br />
            世界乒乓球人物档案
          </p>
          <p className="eyebrow hidden text-right sm:block">
            40.00 MM
            <br />
            2.7 G
          </p>
        </div>

        <div className="max-w-[min(100%,58rem)]">
          <h1
            id="hero-title"
            style={{ fontSize: "clamp(3rem, min(13vw, 24vh), 11rem)" }}
            className="leading-[0.84] tracking-[-0.045em]"
          >
            <KineticHeadline text="四十毫米" className="block text-ink" as="span" />
            <KineticHeadline
              text="宇宙"
              className="block pt-[0.02em] text-vermilion"
              as="span"
            />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: reduced ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.35 }}
            className="mt-[var(--space-2)] max-w-[38ch] font-[family-name:var(--font-serif-en)] text-[length:var(--step-2)] italic leading-[1.15] text-ink-soft"
          >
            {site.subtitleEn}
          </motion.p>
        </div>

        <div className="flex flex-col gap-[var(--space-3)] md:flex-row md:items-end md:justify-between">
          <div className="max-w-[40ch]">
            <p className="text-[length:var(--step-0)] text-ink-soft">
              一颗直径 40 毫米的球，是这项运动唯一的物理常量。以王楚钦为核心，
              收录十二位改变了这颗球的人。
            </p>
            <a
              href="#index"
              data-cursor="SCROLL"
              className="tap mt-[var(--space-2)] -ml-2 inline-flex items-center gap-2 px-2 text-[length:var(--step--1)] tracking-[0.14em] uppercase text-ink"
            >
              <span className="numeric">01</span>
              <span className="h-px w-10 bg-vermilion" aria-hidden="true" />
              进入群像
            </a>
          </div>
          <div className="flex flex-col items-start gap-2 md:items-end">
            <HeroStatus />
            <p className="numeric text-[length:var(--step--2)] uppercase tracking-[0.16em] text-ink-mute">
              DRAG THE BALL · SCROLL TO SPIN
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
