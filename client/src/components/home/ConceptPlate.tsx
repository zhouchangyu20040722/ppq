import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { concept } from "@/data/site";
import { KineticHeadline } from "@/components/motion/KineticHeadline";
import { Reveal } from "@/components/motion/Reveal";

/**
 * Concept plate: three lines of restrained copy and a rule that grows with the
 * scroll. The Chinese headline is set vertically on desktop as the Asian anchor
 * of the grid, and every line is bilingual by juxtaposition, not by toggle.
 */
export function ConceptPlate() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.4"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const titleX = useTransform(scrollYProgress, [0, 1], [-24, 0]);

  return (
    <section
      aria-labelledby="concept-title"
      className="relative border-t border-rule py-[var(--space-7)]"
      ref={ref}
    >
      <div className="shell grid-12 gap-y-[var(--space-4)]">
        <div className="col-span-12 lg:col-span-3">
          <p className="eyebrow">{concept.eyebrowZh}</p>
          <p className="eyebrow mt-1">{concept.eyebrowEn}</p>

          <div className="mt-[var(--space-4)] flex gap-3">
            <div className="relative w-px bg-rule" aria-hidden="true">
              <motion.span
                className="absolute inset-x-0 top-0 block w-px origin-top bg-vermilion"
                style={{ scaleY: reduced ? 1 : lineScale, height: "100%" }}
              />
            </div>
            <p
              aria-hidden="true"
              className="vertical-rl font-[family-name:var(--font-serif-zh)] text-[length:var(--step-1)] tracking-[0.4em] text-ink/30"
            >
              旋转是唯一看不见的力量
            </p>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-9">
          <motion.h2
            id="concept-title"
            style={{ x: reduced ? 0 : titleX }}
            className="text-[length:var(--step-6)] leading-[0.86] tracking-[-0.04em]"
          >
            <KineticHeadline text={concept.headlineZh} className="text-ink" as="span" />
          </motion.h2>
          <p className="mt-2 font-[family-name:var(--font-serif-en)] text-[length:var(--step-2)] italic text-ink-mute">
            {concept.headlineEn}
          </p>

          <div className="mt-[var(--space-5)] grid gap-[var(--space-3)] md:grid-cols-3">
            {concept.linesZh.map((line, i) => (
              <Reveal key={line} delay={i * 0.08} className="border-t border-rule pt-3">
                <p className="text-[length:var(--step-0)] leading-[1.8] text-ink">
                  <span className="numeric mr-2 align-super text-[length:var(--step--2)] text-vermilion">
                    0{i + 1}
                  </span>
                  {line}
                </p>
                <p className="mt-2 text-[length:var(--step--1)] leading-[1.7] text-ink-mute">
                  {concept.linesEn[i]}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2} className="mt-[var(--space-4)] flex items-center gap-3">
            <span className="h-2 w-2 shrink-0 rounded-full bg-vermilion" aria-hidden="true" />
            <p className="text-[length:var(--step--1)] tracking-[0.04em] text-ink-soft">
              {concept.codaZh}
              <span className="ml-3 text-ink-mute">{concept.codaEn}</span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
