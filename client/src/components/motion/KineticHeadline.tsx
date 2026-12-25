import type { ElementType } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const CHARS_EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

/**
 * Kinetic headline.
 *
 * Each glyph leaves from a point below the baseline and swings into place
 * around a pivot set below the text, so the motion reads as tangential — a
 * tangent along a circle, not a bounce. The whole line is aria-labelled via the
 * wrapper's `sr-only` text so screen readers hear the sentence, not the letters.
 */
export function KineticHeadline({
  text,
  className,
  as: Tag = "span",
  delay = 0,
  stagger = 0.045,
}: {
  text: string;
  className?: string;
  as?: ElementType;
  delay?: number;
  stagger?: number;
}) {
  const reduced = useReducedMotion();
  const chars = Array.from(text);

  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex flex-wrap">
        {chars.map((char, index) => (
          <motion.span
            key={`${char}-${index}`}
            initial={
              reduced
                ? { opacity: 1, y: 0, rotate: 0 }
                : { opacity: 0, y: "0.42em", rotate: index % 2 ? 6 : -6 }
            }
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{
              duration: 0.7,
              ease: CHARS_EASE,
              delay: reduced ? 0 : delay + index * stagger,
            }}
            style={{ transformOrigin: "50% 140%", display: "inline-block" }}
            className="will-change-transform"
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </span>
    </Tag>
  );
}
