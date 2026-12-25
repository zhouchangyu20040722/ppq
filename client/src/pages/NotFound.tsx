import { useLocation } from "wouter";
import { withViewTransition } from "@/lib/nav";
import { Button } from "@/components/ui/Button";

/**
 * 404 as a design, not an apology: the ball landed outside the table, the
 * archive says so in the same voice as everything else.
 */
export default function NotFound() {
  const [, setLocation] = useLocation();
  const go = (href: string) => withViewTransition(() => setLocation(href));

  return (
    <section className="relative flex min-h-[88svh] items-center overflow-hidden pt-[var(--header-h)]">
      <div className="shell grid gap-[var(--space-4)] lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="eyebrow">404 · OUT OF BOUNDS</p>
          <h1 className="mt-3 text-[length:var(--step-7)] leading-[0.82] tracking-[-0.05em]">
            出界
            <span className="block text-[length:var(--step-2)] font-normal tracking-normal text-ink-mute">
              The ball landed outside the table.
            </span>
          </h1>
          <p className="mt-4 max-w-[40ch] text-[length:var(--step-0)] leading-[1.8] text-ink-soft">
            这条线路不在档案里。可能是链接被改动，或者这位运动员仍然在排队等待收录。
            档案目前收录 12 位运动员，你可以从群像页开始。
          </p>
          <div className="mt-[var(--space-4)] flex flex-wrap items-center gap-3">
            <Button onClick={() => go("/")} cursor="OPEN">
              回到群像 · Index
            </Button>
            <Button
              onClick={() => go("/player/wang-chuqin")}
              variant="ghost"
              cursor="ENTER"
            >
              王楚钦的档案
            </Button>
          </div>
        </div>

        <div className="relative lg:col-span-4" aria-hidden="true">
          <div className="relative mx-auto aspect-square w-full max-w-[20rem]">
            <div className="absolute inset-0 rounded-full border border-rule-strong" />
            <div className="absolute inset-[18%] rounded-full border border-rule" />
            <div className="absolute left-[62%] top-[26%] size-3 rounded-full bg-vermilion" />
            <p className="numeric absolute bottom-0 left-0 text-[length:var(--step--2)] uppercase tracking-[0.2em] text-ink-mute">
              OFF TABLE BY 1.2 CM
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
