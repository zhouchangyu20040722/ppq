import { lazy, Suspense, useEffect, useRef } from "react";
import { Route, Switch, useLocation } from "wouter";
import { useReducedMotion } from "framer-motion";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SkipLink } from "@/components/layout/SkipLink";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { NoiseOverlay } from "@/components/layout/NoiseOverlay";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import ErrorBoundary from "@/components/ErrorBoundary";
import { scrollMemory } from "@/lib/nav";
import { site } from "@/data/site";
import { playerBySlug } from "@/data/players";
import Home from "@/pages/Home";
import NotFound from "@/pages/NotFound";

/** Route-level code split: the dossier bundle is fetched on demand. */
const PlayerPage = lazy(() => import("@/pages/PlayerPage"));

/** Designed, never blank: the route fallback is a plate, not a spinner. */
function RouteFallback() {
  return (
    <div className="shell flex min-h-[80svh] flex-col justify-center">
      <p className="eyebrow">LOADING THE PLATE</p>
      <p className="mt-3 font-[family-name:var(--font-serif-zh)] text-[length:var(--step-3)]">
        正在调出档案
        <span className="ml-2 text-ink-mute">Retrieving dossier…</span>
      </p>
      <div className="mt-4 h-px w-full max-w-md overflow-hidden bg-rule">
        <span className="block h-px w-1/3 animate-pulse bg-vermilion" />
      </div>
    </div>
  );
}

/**
 * Scroll memory: the index page lives at one scroll position, so leaving it for
 * a player and coming back must land on the same athlete. Saved per path in a
 * module-scoped map — no storage, no flash.
 */
function useScrollRestoration(location: string) {
  const previous = useRef(location);

  useEffect(() => {
    const from = previous.current;
    if (from === location) return;
    scrollMemory.save(from, window.scrollY);
    previous.current = location;

    const target = location === "/" ? scrollMemory.restore("/") : 0;
    const id = requestAnimationFrame(() => {
      window.scrollTo({ top: target, left: 0, behavior: "auto" });
    });
    return () => cancelAnimationFrame(id);
  }, [location]);
}

function useDocumentTitle(location: string) {
  useEffect(() => {
    const slug = location.startsWith("/player/")
      ? location.replace("/player/", "").replace(/\/$/, "")
      : null;
    const player = slug ? playerBySlug(slug) : undefined;
    document.title = player
      ? `${player.nameZh} ${player.nameEn} · ${site.titleZh}`
      : `${site.titleZh} · ${site.titleEn}`;
  }, [location]);
}

function Shell() {
  const [location] = useLocation();
  const reduced = useReducedMotion();

  useSmoothScroll(Boolean(reduced));
  useScrollRestoration(location);
  useDocumentTitle(location);

  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/player/:slug">
            {(params) => (
              <Suspense fallback={<RouteFallback />}>
                <PlayerPage slug={params.slug ?? ""} />
              </Suspense>
            )}
          </Route>
          <Route component={NotFound} />
        </Switch>
      </main>
      <SiteFooter />
      <CustomCursor />
      <NoiseOverlay />
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <Shell />
    </ErrorBoundary>
  );
}
