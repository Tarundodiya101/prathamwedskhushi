import { useInvitation } from "./Language";
import type { CSSProperties, PointerEvent, ReactNode } from "react";
import { motion, useReducedMotion, useSpring } from "motion/react";
import { cn } from "@/lib/utils";
import { images } from "@/content/wedding";

/** Thin gold rule with three lotus-coloured beads, as between sections of the reference. */
export function Divider({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-3", className)} aria-hidden="true">
      <span className="h-px w-16 bg-linear-to-r from-transparent to-gold sm:w-24" />
      <span className="flex items-center gap-1.5">
        <span className="size-1.5 rounded-full bg-gold" />
        <span className="size-2.5 rotate-45 bg-maroon" />
        <span className="size-1.5 rounded-full bg-gold" />
      </span>
      <span className="h-px w-16 bg-linear-to-l from-transparent to-gold sm:w-24" />
    </div>
  );
}

/** Faint geometric mandala watermark. */
export function Mandala({ className }: { className?: string }) {
  const spokes = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <svg
      viewBox="-100 -100 200 200"
      className={cn("pointer-events-none absolute text-gold", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="0.4"
      aria-hidden="true"
    >
      {[96, 78, 60, 40, 22].map((r) => (
        <circle key={r} r={r} />
      ))}
      {spokes.map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <line x1="0" y1="-22" x2="0" y2="-96" />
          <path d="M0 -60 C 9 -70, 9 -86, 0 -96 C -9 -86, -9 -70, 0 -60 Z" />
          <path d="M0 -22 C 5 -28, 5 -36, 0 -40 C -5 -36, -5 -28, 0 -22 Z" />
        </g>
      ))}
    </svg>
  );
}

/** Small gold lotus / ganesha-style crest used above headings. */
export function Crest({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 32" className={cn("h-7 w-10 text-gold", className)} fill="currentColor" aria-hidden="true">
      <path d="M24 2c4 5 5 11 0 18C19 13 20 7 24 2Z" />
      <path d="M12 8c6 2 9 7 9 13-6-1-10-6-9-13Z" opacity=".8" />
      <path d="M36 8c-6 2-9 7-9 13 6-1 10-6 9-13Z" opacity=".8" />
      <path d="M3 17c7-1 12 2 15 6-6 2-12 0-15-6Z" opacity=".6" />
      <path d="M45 17c-7-1-12 2-15 6 6 2 12 0 15-6Z" opacity=".6" />
      <path d="M10 27h28v1.5H10z" />
    </svg>
  );
}

export function Skyline({ className }: { className?: string }) {
  return (
    <img
      src={images.skyline}
      alt=""
      loading="lazy"
      className={cn("pointer-events-none mx-auto block w-full max-w-3xl select-none opacity-45", className)}
    />
  );
}

/** Marigold garlands with brass bells that hang from the top of a page and sway, as on a temple doorway. */
const STRANDS = [118, 88, 64, 48, 38, 32, 28, 32, 38, 48, 64, 88, 118];
export function Toran() {
  return (
    <div className="toran" aria-hidden="true">
      {STRANDS.map((h, i) => (
        <span
          key={i}
          className="toran-strand"
          style={{ ["--h" as string]: `${h}px`, animationDelay: `${(i % 5) * -0.9}s` } as CSSProperties}
        />
      ))}
    </div>
  );
}

/** Small brass oil lamp with a flickering flame. */
export function Diya({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 44" className={cn("h-9 w-8", className)} aria-hidden="true">
      <ellipse className="diya-glow" cx="20" cy="16" rx="13" ry="15" />
      <path className="diya-flame" d="M20 4c5 7 6 11 3.6 15.5-1.6 3-5.6 3-7.2 0C14 15 15 11 20 4Z" />
      <path d="M4 26c2 9 8 13 16 13s14-4 16-13c-5 2.4-10.5 3.2-16 3.2S9 28.4 4 26Z" fill="var(--gold)" />
      <path d="M12 40h16l2 3H10z" fill="var(--maroon)" />
    </svg>
  );
}

/**
 * Brings its children into place with a 3D turn when scrolled into view.
 * With `tilt` (automatic for framed cards) it also leans towards the pointer like a held card.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  tilt,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  tilt?: boolean;
}) {
  const reduce = useReducedMotion();
  const tiltOn = !reduce && (tilt ?? className?.includes("card-frame") ?? false);
  const rotateX = useSpring(reduce ? 0 : 18, { stiffness: 90, damping: 16 });
  const rotateY = useSpring(0, { stiffness: 90, damping: 16 });
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const strength = 9 * Math.min(1, 420 / Math.max(r.width, r.height));
    rotateY.set(((e.clientX - r.left) / r.width - 0.5) * 2 * strength);
    rotateX.set(-((e.clientY - r.top) / r.height - 0.5) * 2 * strength);
  };
  const settle = () => {
    rotateX.set(0);
    rotateY.set(0);
  };
  return (
    <motion.div
      className={className}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      initial={reduce ? false : { opacity: 0, y: 44, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      onViewportEnter={settle}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
      {...(tiltOn ? { onPointerMove, onPointerLeave: settle } : {})}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({ label, title, className }: { label: string; title: string; className?: string }) {
  const { t } = useInvitation();
  return (
    <Reveal className={cn("text-center", className)}>
      <div className="mb-4 flex items-end justify-center gap-5" aria-hidden="true">
        <Diya />
        <Crest className="h-10 w-16 animate-float-slow" />
        <Diya />
      </div>
      <p className="label-caps text-gold">{t(label)}</p>
      <h2 className="mt-3 font-display text-4xl font-medium text-maroon sm:text-5xl">{t(title)}</h2>
      <span className="heading-foil" aria-hidden="true" />
    </Reveal>
  );
}

/** Ivory page section with temple-eave border on top and mandala watermarks. */
export function Section({
  id,
  children,
  className,
  skyline = false,
  border: _border = false,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  skyline?: boolean;
  border?: boolean;
}) {
  return (
    <section id={id} className="page-surface relative overflow-hidden">
      <Toran />
      <Mandala className="mandala-spin -right-40 top-10 size-[26rem] opacity-30" />
      <Mandala className="mandala-spin-reverse -left-44 bottom-24 size-[24rem] opacity-25" />
      <div className={cn("relative mx-auto max-w-3xl px-5 pb-20 pt-36 sm:px-8 sm:pb-24 sm:pt-40", className)}>{children}</div>
      {skyline && <Skyline className="relative -mt-6" />}
    </section>
  );
}
