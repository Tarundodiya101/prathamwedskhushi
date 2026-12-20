import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronsDown } from "lucide-react";
import { couple_, images, weddingDateLong } from "@/content/wedding";
import { Divider } from "./decor";
import { PetalCanvas } from "./PetalCanvas";

/** 0 cover · 1 temple approach · 2 through the curtains · 3 Ganesha welcome */
type Step = 0 | 1 | 2 | 3;
type Curtain = "away" | "closed";

const EASE = [0.22, 1, 0.36, 1] as const;

function Scene({
  src,
  active,
  from,
  to,
  seconds,
  origin,
  eager = false,
}: {
  src: string;
  active: boolean;
  from: number;
  to: number;
  seconds: number;
  origin: string;
  eager?: boolean;
}) {
  return (
    <motion.div
      className="absolute inset-0 overflow-hidden"
      initial={false}
      animate={{ opacity: active ? 1 : 0 }}
      transition={{ duration: 1.1, ease: "easeInOut" }}
      aria-hidden="true"
    >
      {/* soft blurred fill so wide screens never show empty bars */}
      <img src={src} alt="" className="absolute inset-0 size-full scale-125 object-cover blur-2xl brightness-75" />
      <div className="absolute inset-0 flex justify-center">
        <motion.img
          src={src}
          alt=""
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          className="h-full w-full max-w-[80svh] object-cover sm:[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
          style={{ transformOrigin: origin }}
          initial={false}
          animate={{ scale: active ? to : from }}
          transition={{ duration: active ? seconds : 0.01, ease: "easeInOut" }}
        />
      </div>
    </motion.div>
  );
}

export function Entrance({ onOpened }: { onOpened: () => void }) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState<Step>(0);
  const [curtain, setCurtain] = useState<Curtain>("away");
  const [burst, setBurst] = useState(0);
  const [done, setDone] = useState(false);
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  useEffect(() => clearTimers, []);

  const finish = useCallback(() => {
    clearTimers();
    setCurtain("away");
    setStep(3);
    setDone(true);
    onOpened();
  }, [onOpened]);

  const open = () => {
    if (step !== 0) return;
    if (reduce) {
      finish();
      return;
    }
    const at = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));
    setStep(1);
    at(2900, () => {
      setBurst((b) => b + 1);
      setCurtain("closed");
    });
    at(3700, () => {
      setStep(2);
      setCurtain("away");
    });
    at(7200, () => setStep(3));
    at(8600, finish);
  };

  const groom = couple_.groom.first ?? "The Groom";
  const bride = couple_.bride.first ?? "The Bride";

  return (
    <section className="relative h-svh min-h-[34rem] w-full overflow-hidden bg-night" aria-label="Invitation opening">
      <Scene src={images.opening} active={step === 0} from={1.12} to={1} seconds={6} origin="50% 70%" eager />
      <Scene src={images.temple} active={step === 1} from={1} to={1.45} seconds={3.8} origin="50% 66%" />
      <Scene src={images.corridor} active={step === 2} from={1} to={1.5} seconds={4.2} origin="50% 48%" />
      <Scene src={images.ganesha} active={step === 3} from={1.22} to={1} seconds={2.6} origin="50% 30%" />

      {/* legibility veils */}
      <div
        className="pointer-events-none absolute inset-0 bg-linear-to-b from-night/30 via-night/45 to-night/70 transition-opacity duration-1000"
        style={{ opacity: step === 0 ? 1 : 0 }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-maroon-deep/85 via-maroon-deep/35 to-transparent transition-opacity duration-1000"
        style={{ opacity: step === 3 ? 1 : 0 }}
        aria-hidden="true"
      />

      {/* curtains */}
      {(["left", "right"] as const).map((side) => (
        <motion.div
          key={side}
          aria-hidden="true"
          className={`curtain-folds absolute inset-y-0 z-20 w-[52%] ${side === "left" ? "left-0 border-r-8" : "right-0 border-l-8"} border-gold shadow-2xl`}
          initial={false}
          animate={{ x: curtain === "closed" ? "0%" : side === "left" ? "-104%" : "104%" }}
          transition={{ duration: curtain === "closed" ? 0.7 : 1.9, ease: curtain === "closed" ? "easeIn" : EASE }}
        />
      ))}

      <PetalCanvas ambient={step === 0 ? 22 : 34} burstKey={burst} burstCount={140} festive={step > 0} className="z-30" />

      <div className="absolute inset-0 z-40 flex items-center justify-center px-6 text-center">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="cover"
              className="flex max-w-xl flex-col items-center text-primary-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.06, transition: { duration: 0.7 } }}
              transition={{ duration: 1.2 }}
            >
              <motion.p
                className="font-display text-xl italic text-gold-glow sm:text-2xl"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 1, ease: EASE }}
              >
                Shree Ganeshay Namah
              </motion.p>
              <motion.p
                className="label-caps mt-3 text-gold-soft text-on-scene"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7, duration: 1 }}
              >
                With the blessings of Lord Ganesha
              </motion.p>
              <h1 className="mt-8 font-display text-6xl font-medium leading-[1.05] text-on-scene sm:text-8xl">
                <motion.span
                  className="block"
                  initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ delay: 1, duration: 1.3, ease: EASE }}
                >
                  {groom}
                </motion.span>
                <motion.span
                  className="my-1 block font-display text-3xl italic text-gold-soft sm:text-4xl"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5, duration: 1 }}
                >
                  &amp;
                </motion.span>
                <motion.span
                  className="block"
                  initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ delay: 1.7, duration: 1.3, ease: EASE }}
                >
                  {bride}
                </motion.span>
              </h1>
              <motion.div
                className="mt-8 flex flex-col items-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.4, duration: 1 }}
              >
                <Divider />
                <p className="label-caps mt-5 text-gold-soft text-on-scene">Shubh Vivah · {weddingDateLong}</p>
                <button
                  type="button"
                  onClick={open}
                  className="label-caps relative mt-9 overflow-hidden border border-gold-soft bg-night/30 px-9 py-4 text-[0.8rem] font-semibold text-gold-soft backdrop-blur-sm transition duration-300 hover:bg-gold-soft hover:text-maroon-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-soft"
                >
                  <span className="shimmer-line pointer-events-none absolute inset-0" aria-hidden="true" />
                  <span className="relative">Open Invitation</span>
                </button>
              </motion.div>
            </motion.div>
          )}

          {step === 1 && (
            <motion.p
              key="ram"
              className="mt-[18svh] font-display text-5xl font-semibold text-gold-glow sm:text-7xl"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1.1 }}
              exit={{ opacity: 0, scale: 1.4, transition: { duration: 0.5 } }}
              transition={{ delay: 0.5, duration: 2.2, ease: "easeOut" }}
            >
              Jai Shri Ram
            </motion.p>
          )}

          {step === 3 && (
            <motion.div
              key="welcome"
              className="mt-[26svh] flex flex-col items-center text-primary-foreground"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduce ? 0 : 0.8, duration: 1.4, ease: EASE }}
            >
              <p className="label-caps text-sm text-gold-soft text-on-scene">
                {groom} &amp; {bride}
              </p>
              <p className="mt-4 font-display text-4xl font-medium leading-tight text-on-scene sm:text-6xl">
                You Are Invited To
                <br />
                Celebrate Love
              </p>
              <a
                href="#blessings"
                className="label-caps mt-12 flex flex-col items-center gap-2 text-gold-soft text-on-scene focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-soft"
                style={{ visibility: done ? "visible" : "hidden" }}
              >
                Scroll Down
                <ChevronsDown className="size-5 animate-scroll-cue" aria-hidden="true" />
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {step > 0 && !done && (
        <button
          type="button"
          onClick={finish}
          className="label-caps absolute bottom-5 right-5 z-50 border border-gold-soft/60 bg-night/40 px-4 py-2 text-gold-soft backdrop-blur-sm hover:bg-night/70"
        >
          Skip
        </button>
      )}
    </section>
  );
}
