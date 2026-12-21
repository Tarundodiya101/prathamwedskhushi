import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

import roseSheet from "@/assets/rose-petals.png.asset.json";
import marigoldSheet from "@/assets/marigold-petals.png.asset.json";

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vr: number;
  size: number;
  /** Which photographed petal to draw: 0-5 rose, 6-11 marigold. */
  kind: number;
  phase: number;
  flip: number;
  vflip: number;
  ambient: boolean;
  depth: number;
}

const TILE = 128;
const PER_SHEET = 6;

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

/**
 * Photographed petals, kept sharp and slightly soft.
 * Far and very near petals use the softer copies, like a camera lens.
 */
let atlas: HTMLCanvasElement[] | null = null;
let atlasLoading = false;
const atlasWaiters = new Set<() => void>();
function loadAtlas(onReady: () => void) {
  if (atlas) return;
  atlasWaiters.add(onReady);
  if (atlasLoading) return;
  atlasLoading = true;
  const sources = [roseSheet.url, marigoldSheet.url];
  const loaded: HTMLImageElement[] = [];
  let pending = sources.length;
  sources.forEach((src, i) => {
    const img = new Image();
    img.onload = () => {
      loaded[i] = img;
      if (--pending > 0) return;
      const sharp = document.createElement("canvas");
      sharp.width = TILE * PER_SHEET * sources.length;
      sharp.height = TILE;
      const g = sharp.getContext("2d");
      loaded.forEach((sheet, n) => g?.drawImage(sheet, n * TILE * PER_SHEET, 0));
      // Shrinking then enlarging a copy softens it on every browser, without canvas filters.
      const soften = (factor: number) => {
        const c = document.createElement("canvas");
        c.width = Math.round(sharp.width / factor);
        c.height = Math.round(sharp.height / factor);
        const cg = c.getContext("2d");
        if (cg) { cg.imageSmoothingQuality = "high"; cg.drawImage(sharp, 0, 0, c.width, c.height); }
        return c;
      };
      atlas = [sharp, soften(5)];
      atlasWaiters.forEach((fn) => fn());
      atlasWaiters.clear();
    };
    img.onerror = () => { atlasLoading = false; };
    img.src = src;
  });
}

function pickKind(festive: boolean) {
  const sheet = festive && Math.random() < 0.45 ? 1 : 0;
  return sheet * PER_SHEET + Math.floor(Math.random() * PER_SHEET);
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

    // Most petals drift in the middle distance; a few pass close to the viewer, large and slightly soft.
    const spawnAmbient = (anywhere: boolean): Petal => {
      const roll = Math.random();
      const depth = roll < 0.5 ? rand(0.4, 0.7) : roll < 0.93 ? rand(0.8, 1.25) : rand(1.5, 1.9);
      const small = size.current.w < 640 ? 0.8 : 1;
      return {
        x: rand(-20, size.current.w + 20),
        y: anywhere ? rand(0, size.current.h) : -60,
        vx: rand(-10, 16),
        vy: rand(38, 62) * (0.55 + depth * 0.5),
        rot: rand(0, Math.PI * 2),
        vr: rand(-0.5, 0.5),
        size: rand(20, 30) * depth * small,
        kind: pickKind(festive),
        phase: rand(0, Math.PI * 2),
        flip: rand(0, Math.PI * 2),
        vflip: rand(0.5, 1.5) * (Math.random() < 0.5 ? -1 : 1),
        ambient: true,
        depth,
      };
    };

    petals.current = petals.current.filter((p) => !p.ambient);
    const count = Math.round(ambient * (size.current.w < 640 ? 0.6 : 1));
    for (let i = 0; i < count; i++) petals.current.push(spawnAmbient(true));

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const { w, h } = size.current;
      ctx.clearRect(0, 0, w, h);
      const next: Petal[] = [];
      const sheets = atlas;
      for (const p of petals.current) {
        p.phase += dt * (1.1 + 0.5 / p.depth);
        p.flip += p.vflip * dt;
        if (!p.ambient) p.vy += 130 * dt;
        p.vx *= p.ambient ? 1 : 0.985;
        // A petal falls like a leaf: it slides sideways, slows as it turns flat, then slips down again.
        const flutter = Math.sin(p.phase);
        const flat = Math.abs(Math.cos(p.flip));
        p.x += (p.vx + flutter * 26 * p.depth) * dt;
        p.y += p.vy * (p.ambient ? 1.15 - 0.4 * flat : 1) * dt;
        p.rot += (p.vr + Math.cos(p.phase) * 0.9) * dt;
        const reach = p.size + 20;
        if (p.y > h + reach || p.x < -reach - 20 || p.x > w + reach + 20) {
          if (p.ambient) next.push(spawnAmbient(false));
          continue;
        }
        next.push(p);
        if (!sheets) continue;
        const level = p.depth > 1.4 || p.depth < 0.75 ? 1 : 0;
        const sheet = sheets[level];
        if (!sheet) continue;
        const tile = sheet.height;
        const turn = Math.cos(p.flip);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        // Turning in the air: the petal narrows to its edge and shows its other side.
        ctx.scale(1, (turn < 0 ? -1 : 1) * Math.max(0.2, Math.abs(turn)));
        ctx.globalAlpha = p.depth < 0.75 ? 0.9 : 1;
        const d = p.size * 2;
        ctx.drawImage(sheet, p.kind * tile, 0, tile, tile, -d / 2, -d / 2, d, d);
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
    loadAtlas(() => wake.current());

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
        size: rand(9, 18),
        kind: pickKind(festive),
        phase: rand(0, Math.PI * 2),
        flip: rand(0, Math.PI * 2),
        vflip: rand(-4, 4),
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
