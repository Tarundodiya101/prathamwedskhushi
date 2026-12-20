import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vr: number;
  size: number;
  color: string;
  phase: number;
  ambient: boolean;
}

const ROSE = ["#c8102e", "#e23a4e", "#a50d24", "#f0627a"];
const FESTIVE = [...ROSE, "#f6a21c", "#ffcf4a", "#f47b20"];

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}
function pick(list: string[]) {
  return list[Math.floor(Math.random() * list.length)] ?? "#c8102e";
}

/**
 * Canvas of drifting flower petals. `ambient` petals fall continuously;
 * each change of `burstKey` throws a shower of petals out from the centre.
 */
export function PetalCanvas({
  ambient = 0,
  burstKey = 0,
  burstCount = 90,
  festive = false,
  className,
}: {
  ambient?: number;
  burstKey?: number;
  burstCount?: number;
  festive?: boolean;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const petals = useRef<Petal[]>([]);
  const size = useRef({ w: 0, h: 0 });
  const wake = useRef<() => void>(() => {});

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const palette = festive ? FESTIVE : ROSE;
    let raf = 0;
    let visible = true;
    let last = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size.current = { w: rect.width, h: rect.height };
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const spawnAmbient = (anywhere: boolean): Petal => ({
      x: rand(0, size.current.w),
      y: anywhere ? rand(0, size.current.h) : -20,
      vx: rand(-12, 12),
      vy: rand(22, 55),
      rot: rand(0, Math.PI * 2),
      vr: rand(-1.2, 1.2),
      size: rand(7, 15),
      color: pick(palette),
      phase: rand(0, Math.PI * 2),
      ambient: true,
    });

    petals.current = petals.current.filter((p) => !p.ambient);
    for (let i = 0; i < ambient; i++) petals.current.push(spawnAmbient(true));

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const { w, h } = size.current;
      ctx.clearRect(0, 0, w, h);
      const next: Petal[] = [];
      for (const p of petals.current) {
        p.phase += dt * 1.6;
        if (!p.ambient) p.vy += 130 * dt;
        p.vx *= p.ambient ? 1 : 0.985;
        p.x += (p.vx + Math.sin(p.phase) * 18) * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        if (p.y > h + 30 || p.x < -40 || p.x > w + 40) {
          if (p.ambient) next.push(spawnAmbient(false));
          continue;
        }
        next.push(p);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, 0.55 + 0.45 * Math.abs(Math.cos(p.phase)));
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.9;
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(p.size * 0.9, -p.size * 0.5, p.size * 0.7, p.size * 0.7, 0, p.size);
        ctx.bezierCurveTo(-p.size * 0.7, p.size * 0.7, -p.size * 0.9, -p.size * 0.5, 0, -p.size);
        ctx.fill();
        ctx.restore();
      }
      petals.current = next;
      if (visible && next.length > 0) raf = requestAnimationFrame(draw);
      else raf = 0;
    };

    wake.current = () => {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(draw);
      }
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      wake.current();
    });
    io.observe(canvas);
    wake.current();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      wake.current = () => {};
    };
  }, [ambient, festive]);

  useEffect(() => {
    if (burstKey === 0) return;
    const { w, h } = size.current;
    if (w === 0) return;
    const palette = festive ? FESTIVE : ROSE;
    for (let i = 0; i < burstCount; i++) {
      const angle = rand(0, Math.PI * 2);
      const speed = rand(80, Math.max(w, h) * 0.75);
      petals.current.push({
        x: w / 2 + rand(-30, 30),
        y: h * 0.5 + rand(-20, 20),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 120,
        rot: rand(0, Math.PI * 2),
        vr: rand(-4, 4),
        size: rand(5, 13),
        color: pick(palette),
        phase: rand(0, Math.PI * 2),
        ambient: false,
      });
    }
    wake.current();
  }, [burstKey, burstCount, festive]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
    />
  );
}
