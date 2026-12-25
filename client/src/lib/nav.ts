import type { CSSProperties } from "react";
import { flushSync } from "react-dom";

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => { finished: Promise<void> };
};

/**
 * Route changes go through the View Transitions API when available so the
 * portrait can morph from an index card into the player hero. Falls back to a
 * plain, instant state update — never a blocking loader.
 */
export function withViewTransition(update: () => void): void {
  const doc = document as ViewTransitionDocument;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!doc.startViewTransition || reduced) {
    update();
    return;
  }

  doc.startViewTransition(() => {
    flushSync(update);
  });
}

/** Per-tab scroll memory so returning from a player page restores the index. */
const positions = new Map<string, number>();

export const scrollMemory = {
  save(path: string, y: number) {
    positions.set(path, y);
  },
  restore(path: string): number {
    return positions.get(path) ?? 0;
  },
  has(path: string): boolean {
    return positions.has(path);
  },
};

/** Session-scoped key/value store for UI state (e.g. the honour filter). */
export function readSession<T>(key: string, fallback: T): T {
  try {
    const raw = sessionStorage.getItem(key);
    return raw === null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}

export function writeSession(key: string, value: unknown): void {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage disabled — state simply does not survive a route change */
  }
}

/**
 * Names the portrait so the browser can morph it from an index card into a
 * player hero during a View Transition.
 */
export function sharedPortraitStyle(slug: string): CSSProperties {
  return { viewTransitionName: `portrait-${slug}` } as CSSProperties;
}
