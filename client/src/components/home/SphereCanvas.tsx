import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const LAT_STEPS = 13;
const LON_STEPS = 26;

type Point = { x: number; y: number; z: number };

/** Deterministic vertex noise — three sine fields, no random state. */
function displacement(x: number, y: number, z: number, t: number): number {
  return (
    Math.sin(x * 2.2 + t) * 0.5 +
    Math.sin(y * 3.1 - t * 0.7) * 0.3 +
    Math.sin(z * 2.6 + t * 0.45) * 0.2
  );
}

/**
 * A wireframe ball built from vertices, not a texture.
 *
 * - Drag to spin it; scroll makes it spin faster.
 * - Rendered on Canvas 2D so the first route ships no 3D engine.
 * - Reduced motion paints one static frame and never starts a loop.
 * - The canvas is decoration: the real content is the `aria-label` summary.
 */
export function SphereCanvas({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let yaw = 0.6;
    let pitch = -0.28;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let frame = 0;
    let scrollBoost = 0;
    let time = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced) draw();
    };

    const project = (p: Point, radius: number): { x: number; y: number; z: number } => {
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);
      const x1 = p.x * cy - p.z * sy;
      const z1 = p.x * sy + p.z * cy;
      const y1 = p.y * cp - z1 * sp;
      const z2 = p.y * sp + z1 * cp;
      const perspective = radius / (radius + z2 * 0.55);
      return {
        x: width / 2 + x1 * perspective * radius,
        y: height / 2 + y1 * perspective * radius,
        z: z2,
      };
    };

    const spherePoint = (lat: number, lon: number): Point => {
      const theta = (lat / LAT_STEPS) * Math.PI;
      const phi = (lon / LON_STEPS) * Math.PI * 2;
      const base = {
        x: Math.sin(theta) * Math.cos(phi),
        y: Math.cos(theta),
        z: Math.sin(theta) * Math.sin(phi),
      };
      const bump =
        1 + displacement(base.x, base.y, base.z, time) * 0.045;
      return { x: base.x * bump, y: base.y * bump, z: base.z * bump };
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const radius = Math.min(width, height) * 0.34;
      if (radius <= 0) return;

      const strands: { points: Point[]; accent: boolean }[] = [];

      for (let lat = 1; lat < LAT_STEPS; lat += 1) {
        const points: Point[] = [];
        for (let lon = 0; lon <= LON_STEPS; lon += 1) {
          points.push(spherePoint(lat, lon));
        }
        strands.push({ points, accent: lat === Math.round(LAT_STEPS / 2) });
      }

      for (let lon = 0; lon < LON_STEPS; lon += 1) {
        const points: Point[] = [];
        for (let lat = 0; lat <= LAT_STEPS; lat += 1) {
          points.push(spherePoint(lat, lon));
        }
        const accent = lon === 4 || lon === 17;
        strands.push({ points, accent });
      }

      for (const strand of strands) {
        ctx.beginPath();
        let depth = 0;
        strand.points.forEach((point, i) => {
          const p = project(point, radius);
          depth += p.z;
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });
        const averageZ = depth / strand.points.length;
        const front = Math.max(0, (1 - averageZ) / 2);
        ctx.lineWidth = strand.accent ? 1 : 0.8;
        ctx.strokeStyle = strand.accent
          ? `rgba(216, 50, 42, ${0.18 + front * 0.62})`
          : `rgba(17, 17, 16, ${0.05 + front * 0.34})`;
        ctx.stroke();
      }

      // Terminator: a single ink circle keeps the form readable at small sizes.
      ctx.beginPath();
      ctx.arc(width / 2, height / 2, radius * 0.998, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(17, 17, 16, 0.12)";
      ctx.lineWidth = 1;
      ctx.stroke();
    };

    const loop = () => {
      time += 0.006;
      yaw += 0.0016 + scrollBoost * 0.0022;
      pitch = -0.28 + Math.sin(time * 0.4) * 0.12;
      draw();
      if (!dragging) scrollBoost *= 0.94;
      frame = requestAnimationFrame(loop);
    };

    const onPointerDown = (event: PointerEvent) => {
      dragging = true;
      lastX = event.clientX;
      lastY = event.clientY;
      canvas.setPointerCapture(event.pointerId);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!dragging) return;
      yaw += (event.clientX - lastX) * 0.006;
      pitch += (event.clientY - lastY) * 0.004;
      pitch = Math.max(-1.1, Math.min(1.1, pitch));
      lastX = event.clientX;
      lastY = event.clientY;
      if (reduced) draw();
    };

    const onPointerUp = () => {
      dragging = false;
    };

    const onScroll = () => {
      scrollBoost = Math.min(1, window.scrollY / window.innerHeight);
      if (reduced) {
        yaw = 0.6 + scrollBoost;
        draw();
      }
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);
    window.addEventListener("scroll", onScroll, { passive: true });

    if (!reduced) frame = requestAnimationFrame(loop);
    else draw();

    return () => {
      observer.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduced]);

  return (
    <div className={cn(className)}>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="参数化乒乓球线框球体：经纬线沿顶点噪声位移，随滚动加速自转，可用鼠标拖拽旋转。"
        className="h-full w-full touch-none"
        data-cursor="DRAG"
      />
      <p className="sr-only">
        一颗由经纬线构成的参数化球体示意图。球体表面由 13 条纬线与 26
        条经线组成，顶点随正弦噪声产生微小位移，用来表示旋转与形变。
        该图像为装饰性视觉母题，不承载数据。
      </p>
    </div>
  );
}
