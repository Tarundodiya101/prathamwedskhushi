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
  depth: number;
}

const ROSE = ["#c8102e", "#e23a4e", "#a50d24", "#f0627a"];
const FESTIVE = [...ROSE, "#f6a21c", "#ffcf4a", "#f47b20"];

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}
/** Pre-rendered rose petal: curled, shaded and veined, so it reads as a real petal rather than a flat dot. */
const sprites = new Map<string, HTMLCanvasElement>();
function sprite(color: string): HTMLCanvasElement {
  const cached = sprites.get(color);
  if (cached) return cached;
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const g = c.getContext("2d");
  if (g) {
    g.translate(32, 32);
    g.beginPath();
    g.moveTo(0, 28);
    g.bezierCurveTo(-30, 12, -26, -24, -6, -26);
    g.bezierCurveTo(-2, -27, -1, -22, 0, -20);
    g.bezierCurveTo(1, -22, 2, -27, 6, -26);
    g.bezierCurveTo(26, -24, 30, 12, 0, 28);
    g.closePath();
    const fill = g.createRadialGradient(-6, 8, 2, 0, 0, 34);
    fill.addColorStop(0, "#ffd9df");
    fill.addColorStop(0.28, color);
    fill.addColorStop(1, "#5d0616");
    g.fillStyle = fill;
    g.fill();
    g.strokeStyle = "rgba(90,5,20,0.35)";
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(0, 26);
    g.quadraticCurveTo(-3, 4, 0, -18);
    g.stroke();
    g.strokeStyle = "rgba(255,255,255,0.28)";
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(-16, -8);
    g.quadraticCurveTo(-20, 6, -8, 18);
    g.stroke();
  }
  sprites.set(color, c);
  return c;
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
      vx: rand(-14, 14),
      vy: rand(26, 60),
      rot: rand(0, Math.PI * 2),
      vr: rand(-1.2, 1.2),
      size: rand(7, 15),
      color: pick(palette),
      phase: rand(0, Math.PI * 2),
      ambient: true,
      depth: 1,
    });
    const withDepth = (p: Petal): Petal => {
      const depth = rand(0.45, 1.35);
      return { ...p, depth, size: p.size * depth, vy: p.vy * depth };
    };

    petals.current = petals.current.filter((p) => !p.ambient);
    const count = Math.round(ambient * (size.current.w < 640 ? 0.6 : 1));
    for (let i = 0; i < count; i++) petals.current.push(withDepth(spawnAmbient(true)));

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
          if (p.ambient) next.push(withDepth(spawnAmbient(false)));
          continue;
        }
        next.push(p);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        // Tumbling: the petal flips over on two axes as it falls.
        ctx.scale(0.35 + 0.65 * Math.abs(Math.sin(p.phase * 0.7)), 0.3 + 0.7 * Math.abs(Math.cos(p.phase)));
        ctx.globalAlpha = Math.min(1, 0.45 + p.depth * 0.5);
        const d = p.size * 2.2;
        ctx.drawImage(sprite(p.color), -d / 2, -d / 2, d, d);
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
        depth: rand(0.7, 1.3),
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
