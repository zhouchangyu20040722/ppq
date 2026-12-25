import { useEffect } from "react";
import { clamp } from "@/lib/format";

/**
 * One RAF loop owns the page's scroll feel.
 *
 * - Only runs on fine pointers, and never when reduced motion is requested.
 * - Wheel deltas are accumulated and eased into `scrollY`; framer-motion's
 *   `useScroll` reads the same native scroll position, so there is exactly one
 *   scroll system on the page instead of two fighting each other.
 * - Keyboard, scrollbar and anchor navigation keep working: any scroll we did
 *   not cause re-syncs the target instead of being overwritten.
 * - Elements marked `data-native-scroll` (e.g. an inner scroller) opt out.
 */
export function useSmoothScroll(disabled: boolean): void {
  useEffect(() => {
    if (disabled) return;
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let target = window.scrollY;
    let current = target;
    let frame = 0;
    let running = false;

    const maxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const tick = () => {
      current += (target - current) * 0.14;
      if (Math.abs(target - current) < 0.5) {
        current = target;
        window.scrollTo(0, current);
        running = false;
        frame = 0;
        return;
      }
      window.scrollTo(0, current);
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(tick);
    };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.metaKey) return;
      if (event.defaultPrevented) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      const node = event.target;
      if (node instanceof Element && node.closest("[data-native-scroll]")) return;

      event.preventDefault();
      const unit =
        event.deltaMode === 1
          ? 16
          : event.deltaMode === 2
            ? window.innerHeight
            : 1;
      target = clamp(target + event.deltaY * unit, 0, maxScroll());
      start();
    };

    const onScroll = () => {
      if (running) return;
      current = window.scrollY;
      target = current;
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    document.documentElement.classList.add("lenis-on");

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.documentElement.classList.remove("lenis-on");
      if (frame) cancelAnimationFrame(frame);
    };
  }, [disabled]);
}
