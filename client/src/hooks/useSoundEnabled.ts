import { useSyncExternalStore } from "react";
import { sound } from "@/lib/sound";

/** Subscribe to the global sound preference without extra providers. */
export function useSoundEnabled(): boolean {
  return useSyncExternalStore(
    sound.subscribe,
    sound.isEnabled,
    () => false,
  );
}
