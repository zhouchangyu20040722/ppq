import { useSyncExternalStore } from "react";
import { sound } from "@/lib/sound";
import { cn } from "@/lib/utils";

const subscribe = (listener: () => void) => sound.subscribe(listener);

/** Explicit, remembered, and never surprising: sound starts off. */
export function SoundToggle() {
  const enabled = useSyncExternalStore(subscribe, () => sound.isEnabled(), () => false);

  return (
    <button
      type="button"
      onClick={() => sound.toggle()}
      aria-pressed={enabled}
      data-cursor={enabled ? "MUTE" : "SOUND"}
      className="tap flex items-center gap-2 px-2 text-[length:var(--step--2)] uppercase tracking-[0.16em] text-ink"
    >
      <span
        aria-hidden="true"
        className={cn(
          "relative inline-flex h-3 w-7 items-center border transition-colors",
          enabled ? "border-vermilion" : "border-rule-strong",
        )}
      >
        <span
          className={cn(
            "absolute top-1/2 size-2 -translate-y-1/2 transition-all duration-200 [transition-timing-function:var(--ease-out)]",
            enabled ? "left-[calc(100%-0.625rem)] bg-vermilion" : "left-[0.125rem] bg-ink",
          )}
        />
      </span>
      <span className="hidden sm:inline">{enabled ? "声音 开" : "声音 关"}</span>
      <span className="sr-only">
        {enabled
          ? "声音已开启，点击关闭。音效仅用于提示节点点亮。"
          : "声音已关闭，点击开启。所有声音信息都有视觉等价物。"}
      </span>
    </button>
  );
}
