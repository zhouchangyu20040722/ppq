import { useId } from "react";
import type { Player } from "@/types/player";
import { cn } from "@/lib/utils";

export type PortraitImage = {
  src: string;
  srcSet?: string;
  width: number;
  height: number;
  alt: string;
};

type PortraitProps = {
  player: Player;
  variant?: "card" | "hero" | "thumb";
  className?: string;
  /** Drop in licensed artwork here — see README "Replacing portraits". */
  image?: PortraitImage;
  /** Set on the first portrait in the document so it loads eagerly. */
  priority?: boolean;
};

/**
 * A replaceable portrait.
 *
 * Default state is deliberately abstract: a silhouette masked by a halftone dot
 * screen, inked and set to `multiply` so it collides with the paper and with the
 * vermilion accent. No photograph of a real person is fetched or hot-linked.
 * Pass `image` to swap in licensed artwork without touching layout.
 */
export function Portrait({
  player,
  variant = "card",
  className,
  image,
  priority = false,
}: PortraitProps) {
  const raw = useId();
  const uid = raw.replace(/[^a-zA-Z0-9]/g, "");
  const dotId = `halftone-${uid}`;
  const maskId = `bust-${uid}`;
  const sweepId = `sweep-${uid}`;

  if (image) {
    return (
      <div className={cn("relative overflow-hidden bg-paper-deep", className)}>
        <img
          src={image.src}
          srcSet={image.srcSet}
          width={image.width}
          height={image.height}
          alt={image.alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          className="h-full w-full object-cover contrast-125 grayscale mix-blend-multiply"
        />
      </div>
    );
  }

  return (
    <div
      className={cn("relative isolate overflow-hidden bg-paper-deep/60", className)}
      role="img"
      aria-label={`${player.nameZh} ${player.nameEn} 的抽象人形肖像占位，半调网点处理。Placeholder portrait for ${player.nameEn}: abstract silhouette with halftone screen.`}
    >
      <svg
        viewBox="0 0 400 520"
        preserveAspectRatio="xMidYMax meet"
        className="h-full w-full mix-blend-multiply"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <pattern
            id={dotId}
            width="7"
            height="7"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(12)"
          >
            <circle cx="2" cy="2" r="1.55" fill="var(--ink)" />
          </pattern>
          <linearGradient id={sweepId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--ink)" stopOpacity="0.94" />
            <stop offset="62%" stopColor="var(--ink)" stopOpacity="0.42" />
            <stop offset="100%" stopColor="var(--ink)" stopOpacity="0.06" />
          </linearGradient>
          <mask id={maskId}>
            <rect width="400" height="520" fill="black" />
            <circle cx="200" cy="152" r="70" fill="white" />
            <path d="M118 520c0-104 36-168 82-168s82 64 82 168Z" fill="white" />
            <path d="M188 214h24v44h-24z" fill="white" />
            <circle cx="300" cy="110" r="38" fill="white" opacity="0.85" />
          </mask>
        </defs>

        <rect width="400" height="520" fill={`url(#${dotId})`} mask={`url(#${maskId})`} />
        <rect
          width="400"
          height="520"
          fill={`url(#${sweepId})`}
          mask={`url(#${maskId})`}
          opacity="0.55"
        />

        <g stroke="var(--vermilion)" strokeWidth="1" opacity="0.7">
          <path d="M12 12h18M12 12v18" fill="none" />
          <path d="M388 508h-18M388 508v-18" fill="none" />
        </g>
      </svg>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 flex items-baseline gap-2 p-3 font-mono uppercase tracking-[0.2em] text-ink/70"
      >
        <span className="text-[length:var(--step--2)]">
          No.{String(player.index).padStart(2, "0")}
        </span>
        <span className="text-[length:var(--step--2)] text-vermilion">
          {player.countryCode}
        </span>
      </span>

      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 bottom-0 select-none font-mono leading-[0.78] tracking-[-0.04em] text-ink/25",
          variant === "thumb" ? "text-[3rem]" : "text-[clamp(3rem,11vw,7rem)]",
        )}
      >
        {player.initials}
      </span>
    </div>
  );
}
