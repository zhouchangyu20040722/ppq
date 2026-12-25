import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Player } from "@/types/player";
import { EASE_OUT } from "@/lib/motion";
import { Rule } from "@/components/ui/Section";

/**
 * The定性 paragraph plus the long-form dossier. The long version opens inside
 * the page flow with a height animation — never a modal, never a new route.
 */
export function Identity({ player }: { player: Player }) {
  const [open, setOpen] = useState(false);

  return (
    <section
      id="identity"
      aria-labelledby="identity-title"
      className="border-b border-rule py-[var(--space-6)]"
    >
      <div className="shell grid-12 gap-y-[var(--space-3)]">
        <div className="col-span-12 lg:col-span-3">
          <p className="eyebrow">IDENTITY · 人物定性</p>
          <h2
            id="identity-title"
            className="mt-2 text-[length:var(--step-2)] leading-tight"
          >
            他是谁
            <span className="numeric mt-1 block text-[length:var(--step--2)] uppercase tracking-[0.2em] text-ink-mute">
              Who he is
            </span>
          </h2>
          <Rule tick="01" className="mt-4" />
        </div>

        <div className="col-span-12 lg:col-span-8 lg:col-start-5">
          <p className="max-w-[38ch] font-[family-name:var(--font-serif-zh)] text-[length:var(--step-2)] leading-[1.4]">
            {player.tagline.zh}
          </p>
          <p className="mt-2 max-w-[46ch] text-[length:var(--step--1)] italic text-ink-mute">
            {player.tagline.en}
          </p>

          <p className="mt-[var(--space-3)] max-w-[62ch] text-[length:var(--step-1)] leading-[1.85] text-ink">
            {player.introShort.zh}
          </p>
          <p className="mt-2 max-w-[66ch] text-[length:var(--step--1)] leading-[1.8] text-ink-mute">
            {player.introShort.en}
          </p>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                key="long"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE_OUT }}
                className="overflow-hidden"
              >
                <div className="mt-[var(--space-3)] space-y-[var(--space-3)] border-t border-rule pt-[var(--space-3)]">
                  {player.introLong.map((para, i) => (
                    <div key={i}>
                      <p className="max-w-[64ch] text-[length:var(--step-0)] leading-[1.9] text-ink">
                        {para.zh}
                      </p>
                      <p className="mt-1 max-w-[68ch] text-[length:var(--step--1)] leading-[1.8] text-ink-mute">
                        {para.en}
                      </p>
                    </div>
                  ))}
                  {player.dataNotes && (
                    <ul className="max-w-[64ch] space-y-1 border-l border-vermilion pl-3">
                      {player.dataNotes.map((note) => (
                        <li
                          key={note}
                          className="text-[length:var(--step--2)] leading-[1.6] text-ink-mute"
                        >
                          ※ {note}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="long-dossier"
            id="long-dossier"
            className="tap mt-[var(--space-3)] -ml-2 flex items-center gap-3 px-2 text-[length:var(--step--1)] tracking-[0.02em] text-ink"
            data-cursor={open ? "CLOSE" : "READ"}
          >
            <span className="numeric text-vermilion">{open ? "−" : "+"}</span>
            {open ? "收起长版" : "展开长版档案"}
            <span className="text-ink-mute">{open ? "LESS" : "FULL DOSSIER"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
