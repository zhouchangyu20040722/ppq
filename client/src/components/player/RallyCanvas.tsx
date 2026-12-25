import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

type Node = { x: number; y: number };

/** Catmull-Rom through the control points — a smooth, readable ball path. */
function samplePath(points: Node[], resolution: number): Node[] {
  const out: Node[] = [];
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];
    for (let s = 0; s < resolution; s += 1) {
      const t = s / resolution;
      const t2 = t * t;
      const t3 = t2 * t;
      out.push({
        x:
          0.5 *
          (2 * p1.x +
            (-p0.x + p2.x) * t +
            (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
            (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3),
        y:
          0.5 *
          (2 * p1.y +
            (-p0.y + p2.y) * t +
            (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
            (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3),
      });
    }
  }
  out.push(points[points.length - 1]);
  return out;
}

const CONTROL: Node[] = [
  { x: 96, y: 318 },
  { x: 210, y: 132 },
  { x: 318, y: 246 },
  { x: 452, y: 104 },
  { x: 556, y: 214 },
];

/**
 * A single point, drawn rather than filmed: the ball leaves the left paddle,
 * clips the table with heavy sidespin (the path bends sideways after the
 * bounce), and lands beyond the right edge.
 */
export function RallyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const path = useRef(samplePath(CONTROL, 44));

  useEffect(() => {
    if (reduced) setProgress(1);
  }, [reduced]);

  useEffect(() => {
    if (!playing || reduced) return;
    let frame = 0;
    let start = 0;
    const step = (now: number) => {
      if (!start) start = now;
      const t = Math.min(1, (now - start) / 1900);
      setProgress(t);
      if (t < 1) frame = requestAnimationFrame(step);
      else setPlaying(false);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [playing, reduced]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.floor(rect.width * dpr);
    canvas.height = Math.floor(rect.height * dpr);
    ctx.setTransform(
      (rect.width / 640) * dpr,
      0,
      0,
      (rect.height / 360) * dpr,
      0,
      0,
    );
    ctx.clearRect(0, 0, 640, 360);

    // Table, in one-point perspective.
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(17,17,16,0.32)";
    ctx.beginPath();
    ctx.moveTo(40, 330);
    ctx.lineTo(600, 330);
    ctx.lineTo(520, 120);
    ctx.lineTo(120, 120);
    ctx.closePath();
    ctx.stroke();

    ctx.strokeStyle = "rgba(17,17,16,0.12)";
    ctx.beginPath();
    ctx.moveTo(320, 330);
    ctx.lineTo(320, 120);
    ctx.stroke();

    // Net.
    ctx.strokeStyle = "rgba(17,17,16,0.5)";
    ctx.beginPath();
    ctx.moveTo(268, 128);
    ctx.lineTo(268, 322);
    ctx.stroke();

    ctx.fillStyle = "rgba(17,17,16,0.5)";
    ctx.font = "9px var(--font-mono)";
    ctx.fillText("NET / 15.25 CM", 274, 138);

    const points = path.current;
    const head = Math.max(1, Math.round(points.length * progress));

    // Bounce marker.
    const bounce = points[Math.round(points.length * 0.45)];
    ctx.strokeStyle = "rgba(216,50,42,0.5)";
    ctx.beginPath();
    ctx.arc(bounce.x, bounce.y, 5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "rgba(216,50,42,0.9)";
    ctx.fillText("BOUNCE", bounce.x + 8, bounce.y + 3);

    // Trail.
    ctx.beginPath();
    for (let i = 0; i < head; i += 1) {
      const p = points[i];
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.strokeStyle = "rgba(216,50,42,0.75)";
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Head of the ball.
    const tip = points[head - 1];
    ctx.beginPath();
    ctx.arc(tip.x, tip.y, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = "#D8322A";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(tip.x, tip.y, 8.5, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(216,50,42,0.35)";
    ctx.lineWidth = 1;
    ctx.stroke();
  }, [progress]);

  return (
    <div className="border border-rule">
      <div className="flex items-center justify-between gap-3 border-b border-rule px-3 py-2">
        <p className="numeric text-[length:var(--step--2)] uppercase tracking-[0.2em] text-ink-mute">
          TRAJECTORY · 一条真实球路
        </p>
        <button
          type="button"
          onClick={() => {
            if (reduced) return;
            setProgress(0);
            setPlaying(true);
          }}
          aria-pressed={playing}
          className="tap flex items-center gap-2 px-2 text-[length:var(--step--1)] text-ink"
          data-cursor={playing ? "PLAYING" : "PLAY"}
        >
          <span aria-hidden="true" className="inline-block size-2 bg-vermilion" />
          {progress >= 1 ? "重播" : playing ? "播放中" : "播放"}
          <span className="sr-only">
            {playing ? "（Playing trajectory）" : "（Play trajectory）"}
          </span>
        </button>
      </div>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="一条球路示意图：球从左侧台角出发，在球台中部反弹后因侧旋向右侧偏移，最终落在右侧台角之外。"
        className="h-auto w-full bg-paper-deep/30"
        style={{ aspectRatio: "640 / 360" }}
      />
      <p className="sr-only">
        球路由五个控制点经 Catmull-Rom 插值生成。红点为球头，虚线为已走过的路径，
        圆环标记落台反弹的位置。该图用于说明旋转对落点的影响，非真实比赛数据。
      </p>
    </div>
  );
}
