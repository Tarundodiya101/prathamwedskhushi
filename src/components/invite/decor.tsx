import { useInvitation } from "./Language";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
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

/** Fades and lifts its children into place when scrolled into view. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({ label, title, className }: { label: string; title: string; className?: string }) {
  const { t } = useInvitation();
  return (
    <Reveal className={cn("text-center", className)}>
      <p className="label-caps text-gold">{t(label)}</p>
      <h2 className="mt-3 font-display text-4xl font-medium text-maroon sm:text-5xl">{t(title)}</h2>
    </Reveal>
  );
}

/** Ivory page section with temple-eave border on top and mandala watermarks. */
export function Section({
  id,
  children,
  className,
  skyline = false,
  border = false,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  skyline?: boolean;
  border?: boolean;
}) {
  return (
    <section id={id} className="page-surface relative overflow-hidden">
      {border && <div className="jali-border" aria-hidden="true" />}
      <Mandala className="-right-40 top-10 size-[26rem] opacity-25" />
      <Mandala className="-left-44 bottom-24 size-[24rem] opacity-20" />
      <div className={cn("relative mx-auto max-w-3xl px-5 py-20 sm:px-8 sm:py-24", className)}>{children}</div>
      {skyline && <Skyline className="relative -mt-6" />}
    </section>
  );
}
