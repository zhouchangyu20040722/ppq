import type { Transition, Variants } from "framer-motion";

/**
 * One easing curve for the whole site. Anything that does not use it does not
 * ship. `EASE_OUT` is a slow-out, high-tension bezier: fast arrival, long tail.
 */
export const EASE_OUT = [0.16, 1, 0.3, 1] as [number, number, number, number];
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as [number, number, number, number];

export const DUR = { fast: 0.2, mid: 0.4, slow: 0.7 } as const;

export const transitionBase: Transition = { duration: DUR.mid, ease: EASE_OUT };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: transitionBase },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: DUR.slow, ease: EASE_OUT } },
};

/** Mask-reveal for big display type: the line rises out of its own box. */
export const lineRise: Variants = {
  hidden: { y: "105%" },
  show: (i: number = 0) => ({
    y: "0%",
    transition: { duration: DUR.slow, ease: EASE_OUT, delay: i * 0.06 },
  }),
};

export const stagger = (amount = 0.06): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: amount } },
});

/** Shared viewport config so every section enters at the same moment. */
export const inView = { once: true, amount: 0.25 } as const;
