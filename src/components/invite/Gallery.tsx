import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { gallery } from "@/content/wedding";
import { Reveal, Section, SectionHeading } from "./decor";

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const count = gallery.length;
  const step = (by: number) => setOpen((i) => (i === null ? i : (i + by + count) % count));

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open === null]);

  const current = open === null ? undefined : gallery[open];

  return (
    <Section id="gallery" border>
      <SectionHeading label="Moments to Treasure" title="Gallery" />
      <div className="mt-12 columns-2 gap-3 sm:columns-3 sm:gap-4">
        {gallery.map((item, i) => (
          <Reveal key={item.src} delay={(i % 3) * 0.08} className="mb-3 break-inside-avoid sm:mb-4">
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Enlarge: ${item.alt}`}
              className="card-frame group block w-full overflow-hidden p-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon"
            >
              <span className="block overflow-hidden">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className={`${item.tall ? "aspect-[3/4]" : "aspect-[4/3]"} w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110`}
                />
              </span>
            </button>
          </Reveal>
        ))}
      </div>
      <p className="mt-6 text-center text-base italic text-muted-foreground">
        Illustrations are shown here until the family's photographs are added.
      </p>

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-[min(92vw,56rem)] border-gold/50 bg-maroon-deep p-2 text-primary-foreground sm:p-3">
          <DialogTitle className="sr-only">Photo {open === null ? "" : open + 1} of {count}</DialogTitle>
          <DialogDescription className="sr-only">{current?.alt ?? ""}</DialogDescription>
          <div className="relative flex items-center justify-center">
            <AnimatePresence mode="wait">
              {current && (
                <motion.img
                  key={current.src}
                  src={current.src}
                  alt={current.alt}
                  className="max-h-[78svh] w-auto max-w-full object-contain"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </AnimatePresence>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photo"
              className="absolute left-1 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-night/60 text-gold-soft hover:bg-night"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next photo"
              className="absolute right-1 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-night/60 text-gold-soft hover:bg-night"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
          <p className="pb-1 text-center text-base italic text-gold-soft">{current?.alt}</p>
        </DialogContent>
      </Dialog>
    </Section>
  );
}
