import { useEffect, useRef } from "react";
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
import PlayerPage from "@/pages/PlayerPage";
import NotFound from "@/pages/NotFound";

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
            {(params) => <PlayerPage slug={params.slug ?? ""} />}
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
