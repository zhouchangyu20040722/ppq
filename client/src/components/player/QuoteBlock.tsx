import { motion, useReducedMotion } from "framer-motion";
import type { Quote } from "@/types/player";

/**
 * A full-bleed ink block. One quote at the largest size on the site, the
 * attribution set vertically at the right edge, and the grain layer breathing
 * very slightly while the section is on screen.
 */
export function QuoteBlock({
  quote,
  nameZh,
  nameEn,
}: {
  quote: Quote;
  nameZh: string;
  nameEn: string;
}) {
  const reduced = useReducedMotion();

  return (
    <section
      aria-labelledby="quote-title"
      className="relative isolate overflow-hidden bg-ink py-[var(--space-8)] text-paper"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.06),transparent_60%)]"
        animate={reduced ? undefined : { opacity: [0.5, 0.85, 0.5] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="shell relative z-10 flex flex-col gap-[var(--space-4)] lg:flex-row lg:items-end lg:justify-between">
        <figure className="max-w-[26ch]">
          <blockquote>
            <p
              id="quote-title"
              className="font-[family-name:var(--font-serif-zh)] text-[length:var(--step-5)] font-bold leading-[1.1] tracking-[-0.02em]"
            >
              「{quote.zh}」
            </p>
          </blockquote>
          <figcaption className="mt-[var(--space-3)] max-w-[40ch] text-[length:var(--step--1)] text-paper/60">
            {quote.en}
          </figcaption>
        </figure>

        <div className="flex items-end gap-4">
          <div className="text-right">
            <p className="numeric text-[length:var(--step--2)] uppercase tracking-[0.2em] text-paper/50">
              {quote.sourceZh}
            </p>
            <p className="mt-1 font-[family-name:var(--font-serif-en)] text-[length:var(--step-1)] italic">
              {nameEn}
              <span className="ml-2 text-[length:var(--step--1)] not-italic text-paper/50">
                {nameZh}
              </span>
            </p>
          </div>
          <p
            aria-hidden="true"
            className="vertical-rl font-[family-name:var(--font-serif-zh)] text-[length:var(--step-2)] tracking-[0.4em] text-paper/40"
          >
            引自{nameZh}
          </p>
        </div>
      </div>
    </section>
  );
}
