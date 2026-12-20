import { useInvitation } from "./Language";
import { useEffect, useState } from "react";
import { weddingMoment } from "@/content/wedding";
import { timeUntil } from "@/lib/countdown";

const UNITS = ["days", "hours", "minutes", "seconds"] as const;

export function Countdown() {
  const { t } = useInvitation();
  // null until mounted so the server and the browser render the same thing
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const left = now === null ? null : timeUntil(weddingMoment, now);

  if (left?.done) {
    return (
      <p className="text-center font-display text-3xl italic text-maroon" role="status">
        The auspicious day is here
      </p>
    );
  }

  return (
    <div className="flex items-start justify-center gap-1 sm:gap-4" role="timer" aria-label={t("Time until the wedding")}>
      {UNITS.map((unit, i) => (
        <div key={unit} className="flex min-w-0 items-start gap-1 sm:gap-4">
          <div className="flex min-w-0 flex-col items-center">
            <div className="relative flex size-[clamp(2.6rem,14vw,4rem)] shrink-0 items-center justify-center border border-gold/50 bg-card shadow-[var(--shadow-card)] sm:size-24">
              <span className="absolute left-1 top-1 size-2 border-l border-t border-gold" aria-hidden="true" />
              <span className="absolute right-1 top-1 size-2 border-r border-t border-gold" aria-hidden="true" />
              <span className="absolute bottom-1 left-1 size-2 border-b border-l border-gold" aria-hidden="true" />
              <span className="absolute bottom-1 right-1 size-2 border-b border-r border-gold" aria-hidden="true" />
              <span className="font-display text-3xl font-medium tabular-nums text-maroon sm:text-5xl" data-testid={`count-${unit}`}>
                {left ? String(left[unit]).padStart(2, "0") : "––"}
              </span>
            </div>
            <span className="label-caps mt-2 text-[0.55rem] text-muted-foreground sm:text-[0.65rem]">{t(unit)}</span>
          </div>
          {i < UNITS.length - 1 && (
            <span className="mt-4 font-display text-2xl text-gold sm:mt-7 sm:text-3xl" aria-hidden="true">
              :
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
