import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * A 6px dot with a lagging ring. The ring reads `data-cursor` from whatever is
 * under the pointer and prints a short verb. Fine pointers only — touch devices
 * never see it, and reduced motion keeps the dot but drops the lag.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [hot, setHot] = useState(false);
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);
    document.documentElement.dataset.cursor = "on";
    return () => {
      delete document.documentElement.dataset.cursor;
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let ringX = x;
    let ringY = y;
    let frame = 0;

    const loop = () => {
      ringX += (x - ringX) * (reduced ? 1 : 0.16);
      ringY += (y - ringY) * (reduced ? 1 : 0.16);
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      frame = requestAnimationFrame(loop);
    };

    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!visible) setVisible(true);

      const target = event.target;
      const node =
        target instanceof Element
          ? target.closest<HTMLElement>(
              "a, button, [role='button'], [data-cursor]",
            )
          : null;
      const next = node?.dataset.cursor ?? null;
      setLabel((prev) => (prev === next ? prev : next));
      setHot((prev) => {
        const value = Boolean(node);
        return prev === value ? prev : value;
      });
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    frame = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      document.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, [enabled, reduced, visible]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]">
      <div
        ref={dotRef}
        className={cn(
          "absolute left-0 top-0 size-1.5 rounded-full bg-vermilion",
          visible ? "opacity-100" : "opacity-0",
        )}
      />
      <div
        ref={ringRef}
        className={cn(
          "absolute left-0 top-0 flex items-center justify-center rounded-full border border-ink/40",
          "transition-[width,height,background-color,border-color,opacity] duration-200 [transition-timing-function:var(--ease-out)]",
          visible ? "opacity-100" : "opacity-0",
          hot ? "size-14 border-vermilion bg-paper/70" : "size-5",
        )}
      >
        <span
          className={cn(
            "numeric text-[9px] uppercase tracking-[0.16em] text-vermilion transition-opacity duration-150",
            hot && label ? "opacity-100" : "opacity-0",
          )}
        >
          {label}
        </span>
      </div>
    </div>
  );
}
