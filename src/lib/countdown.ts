export interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
}

/** Whole days, hours, minutes and seconds from `nowMs` until the ISO moment `target`. */
export function timeUntil(target: string, nowMs: number): TimeLeft {
  const diff = new Date(target).getTime() - nowMs;
  if (!(diff > 0)) return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  const total = Math.floor(diff / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
    done: false,
  };
}
