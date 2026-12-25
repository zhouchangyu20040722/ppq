/**
 * Sound design, synthesised — not sampled.
 *
 * A table-tennis hit is a very short, very bright transient. We build it from
 * noise + a fast-decaying sine so the site ships zero audio bytes and never
 * trips an "autoplay with sound" penalty.
 *
 * Rules:
 *  - AudioContext is created lazily, only after a user gesture.
 *  - Off by default. The preference is remembered in localStorage.
 *  - Every sound has a visual equivalent; nothing is information-bearing.
 */

const STORAGE_KEY = "40mm:sound";

type Listener = () => void;

let context: AudioContext | null = null;
let enabled = false;
let listeners = new Set<Listener>();

function readPreference(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === "on";
  } catch {
    return false;
  }
}

if (typeof window !== "undefined") {
  enabled = readPreference();
}

function emit(): void {
  listeners.forEach((listener) => listener());
}

function ensureContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (context) return context;
  type WithLegacy = Window & { webkitAudioContext?: typeof AudioContext };
  const Ctor =
    window.AudioContext ?? (window as WithLegacy).webkitAudioContext;
  if (!Ctor) return null;
  context = new Ctor();
  return context;
}

export const sound = {
  isEnabled(): boolean {
    return enabled;
  },

  subscribe(listener: Listener): () => void {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },

  set(next: boolean): void {
    enabled = next;
    try {
      localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
    } catch {
      /* private mode — the preference simply does not persist */
    }
    if (next) {
      const ctx = ensureContext();
      if (ctx && ctx.state === "suspended") void ctx.resume();
    }
    emit();
  },

  toggle(): void {
    sound.set(!enabled);
  },

  /** One ball hit. `intensity` 0–1 scales gain and brightness. */
  hit(intensity = 0.8): void {
    if (!enabled) return;
    const ctx = ensureContext();
    if (!ctx) return;
    if (ctx.state === "suspended") void ctx.resume();

    const now = ctx.currentTime;
    const gain = ctx.createGain();
    const level = Math.min(0.24, 0.05 + intensity * 0.16);
    gain.gain.setValueAtTime(level, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    gain.connect(ctx.destination);

    // Bright body of the click.
    const body = ctx.createOscillator();
    body.type = "triangle";
    body.frequency.setValueAtTime(1450 + intensity * 700, now);
    body.frequency.exponentialRampToValueAtTime(620, now + 0.07);
    body.connect(gain);
    body.start(now);
    body.stop(now + 0.1);

    // A whisper of noise for the celluloid snap.
    const frames = Math.floor(ctx.sampleRate * 0.03);
    const buffer = ctx.createBuffer(1, frames, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < frames; i += 1) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / frames) ** 3;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.35;
    const filter = ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.value = 2400;
    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);
  },
};
