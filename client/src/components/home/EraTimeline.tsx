import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { eraNodes } from "@/data/site";
import { sound } from "@/lib/sound";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";

/**
 * The time river, 1959 → 2026. Nodes light as they enter; the present-day
 * protagonist is a solid vermilion node and the only one that is always open.
 * Every lit node also emits one soft hit — only when sound has been switched on.
 */
export function EraTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.6"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      aria-labelledby="era-title"
      className="border-t border-rule py-[var(--space-7)]"
    >
      <div className="shell">
        <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow">ECHO · 1959 — 2026</p>
            <h2
              id="era-title"
              className="mt-2 text-[length:var(--step-4)] leading-[0.95]"
            >
              时间河
            </h2>
            <p className="mt-2 font-[family-name:var(--font-serif-en)] text-[length:var(--step-1)] italic text-ink-mute">
              A river of hands: every new champion echoes an older one.
            </p>
          </div>
          <p className="max-w-[34ch] text-[length:var(--step--1)] text-ink-soft">
            节点进入视口时点亮。朱红实心节点为当代核心人物王楚钦，默认展开。
            <span className="sr-only">
              （Timeline nodes illuminate as they enter the viewport. The solid vermilion
              node marks Wang Chuqin.）
            </span>
          </p>
        </div>

        <div ref={ref} className="relative mt-[var(--space-5)]">
          {/* The river itself: a hairline with a growing vermilion head. */}
          <div
            aria-hidden="true"
            className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-rule md:left-[9px]"
          >
            <motion.span
              className="absolute inset-x-0 top-0 block w-px origin-top bg-vermilion"
              style={{ scaleY: reduced ? 1 : scale, height: "100%" }}
            />
          </div>

          <ol className="space-y-0">
            {eraNodes.map((node, i) => (
              <motion.li
                key={`${node.year}-${node.titleEn}`}
                initial={{ opacity: 0.25 }}
                whileInView={{ opacity: 1 }}
                onViewportEnter={() => {
                  if (sound.isEnabled()) sound.hit(0.55);
                }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  "relative pl-8 md:pl-12",
                  node.spotlight
                    ? "my-[var(--space-3)] py-[var(--space-3)]"
                    : "py-[var(--space-2)]",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute left-0 top-[1.35rem] block size-[15px] rounded-full md:size-[19px]",
                    node.spotlight
                      ? "bg-vermilion"
                      : "border border-rule-strong bg-paper",
                  )}
                />
                <div
                  className={cn(
                    "flex flex-col gap-1 border-t border-rule pt-3 md:flex-row md:items-baseline md:gap-6",
                    node.spotlight && "border-vermilion/40",
                  )}
                >
                  <p
                    className={cn(
                      "numeric shrink-0 text-[length:var(--step-2)] tracking-[-0.02em] md:w-24",
                      node.spotlight ? "text-vermilion" : "text-ink",
                    )}
                  >
                    {node.year}
                  </p>
                  <div className="flex-1">
                    <h3
                      className={cn(
                        "text-[length:var(--step-1)]",
                        node.spotlight && "text-[length:var(--step-2)]",
                      )}
                    >
                      {node.titleZh}
                      {node.spotlight && (
                        <span className="numeric ml-3 align-middle text-[length:var(--step--2)] uppercase tracking-[0.2em] text-vermilion">
                          PROTAGONIST
                        </span>
                      )}
                    </h3>
                    <p className="font-[family-name:var(--font-serif-en)] text-[length:var(--step--1)] italic text-ink-mute">
                      {node.titleEn}
                    </p>
                    <p className="mt-1 max-w-[52ch] text-[length:var(--step-0)] text-ink-soft">
                      {node.bodyZh}
                    </p>
                    <p className="mt-1 max-w-[58ch] text-[length:var(--step--1)] text-ink-mute">
                      {node.bodyEn}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="numeric shrink-0 text-[length:var(--step--2)] text-ink-mute"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>

        <Reveal className="mt-[var(--space-4)]">
          <p className="text-[length:var(--step--1)] text-ink-mute">
            点亮节点时会有一声极轻的击球音。音效默认关闭，可在页眉右上角开启并会被记住。
          </p>
        </Reveal>
      </div>
    </section>
  );
}
