import { useEffect, useState, type PointerEvent } from "react";
import { motion, useReducedMotion, useSpring } from "motion/react";
import { ArrowDown, Sparkles } from "lucide-react";
import { useInvitation } from "./Language";
import { PetalCanvas } from "./PetalCanvas";

/**
 * Ayodhya-style opening, played as one unbroken camera move:
 * 0 dusk cover → 1 sunrise, glide up to the temple door → 2 velvet curtains close over the doorway
 * → 3 curtains part on the carved corridor → 4 walk through the arch into the light, Shree Ganesh appears → 5 invitation.
 * Each change happens inside a zoom, a curtain or a bloom of light, so no scene simply cuts to the next.
 */
const STAGE_MS: Record<number, number> = { 1: 3900, 2: 750, 3: 3300, 4: 2300 };
const DONE = 5;

function Scene({ name, portrait, wide, eager = false }: { name: string; portrait: string; wide: string; eager?: boolean }) {
  return (
    <picture>
      <source media="(orientation: landscape)" srcSet={wide} />
      <img src={portrait} alt="" data-scene={name} fetchPriority={eager ? "high" : "auto"} decoding="async" draggable={false} />
    </picture>
  );
}

export function Entrance({ onOpened }: { onOpened: () => void }) {
  const { couple_, images, weddingDateLong, weddingDay, t } = useInvitation();
  const reduce = useReducedMotion();
  const [stage, setStage] = useState(0);
  const done = stage >= DONE;

  useEffect(() => {
    const ms = STAGE_MS[stage];
    if (ms === undefined) return;
    const id = window.setTimeout(() => setStage((s) => s + 1), ms);
    return () => window.clearTimeout(id);
  }, [stage]);

  useEffect(() => {
    if (done) onOpened();
  }, [done, onOpened]);

  // The whole temple leans a little towards the pointer, giving the scenes depth.
  const tiltX = useSpring(0, { stiffness: 40, damping: 14 });
  const tiltY = useSpring(0, { stiffness: 40, damping: 14 });
  const shiftX = useSpring(0, { stiffness: 40, damping: 14 });
  const shiftY = useSpring(0, { stiffness: 40, damping: 14 });
  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    tiltY.set(px * 5);
    tiltX.set(-py * 4);
    shiftX.set(-px * 22);
    shiftY.set(-py * 16);
  };

  const groom = couple_.groom.first ?? "";
  const bride = couple_.bride.first ?? "";
  const names = (
    <h1 className="ay-names">
      <span>{groom}</span> <span className="ay-amp">&amp;</span> <span>{bride}</span>
    </h1>
  );
  const quick = { duration: 0.01 };

  return (
    <section className="ayodhya" aria-label={t("The Wedding Invitation")} onPointerMove={onPointerMove} data-stage={stage}>
      <motion.div className="ay-world" style={{ rotateX: tiltX, rotateY: tiltY, x: shiftX, y: shiftY }}>
        {/* 4–5: the shrine of Shree Ganesh, waiting behind the corridor */}
        <motion.div
          className="ay-scene ay-shrine"
          initial={false}
          animate={stage >= 4 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.35 }}
          transition={stage >= 4 && !reduce ? { opacity: { duration: 1.1, delay: 0.55 }, scale: { duration: 2.6, ease: [0.16, 1, 0.3, 1] } } : quick}
        >
          <Scene name="shrine" portrait={images.ganesha} wide={images.ganeshaWide} />
        </motion.div>

        {/* 2–4: the carved corridor behind the curtains */}
        {!done && (
          <motion.div
            className="ay-scene ay-corridor"
            initial={false}
            animate={
              stage >= 4 ? { opacity: 0, scale: 4.4 } : stage === 3 ? { opacity: 1, scale: 1.22 } : { opacity: stage >= 2 ? 1 : 0, scale: 1 }
            }
            transition={
              stage >= 4
                ? { scale: { duration: 1.5, ease: [0.6, 0, 0.9, 0.4] }, opacity: { duration: 0.8, delay: 0.6 } }
                : stage === 3
                  ? { duration: 3.4, ease: "easeOut" }
                  : quick
            }
          >
            <Scene name="corridor" portrait={images.corridor} wide={images.corridorWide} />
          </motion.div>
        )}

        {/* 0–2: the temple at sunrise, the camera gliding up to its doorway */}
        {stage < 3 && (
          <motion.div
            className="ay-scene ay-temple"
            initial={false}
            animate={stage === 0 ? { scale: 1 } : { scale: [1, 1.16, 7] }}
            transition={stage === 0 ? quick : { duration: 3.9, times: [0, 0.56, 1], ease: ["easeOut", [0.7, 0, 0.9, 0.5]] }}
          >
            <Scene name="temple" portrait={images.temple} wide={images.templeWide} />
            <div className="ay-rays" />
          </motion.div>
        )}

        {/* 0: dusk over the temple; it dissolves into the sunrise as the camera moves in */}
        {stage < 2 && (
          <motion.div
            className="ay-scene ay-dusk"
            initial={false}
            animate={stage === 0 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.9 }}
            transition={stage === 0 ? quick : { duration: 1.9, ease: "easeInOut" }}
          >
            <div className="ay-drift">
              <Scene name="dusk" portrait={images.opening} wide={images.openingWide} eager />
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Velvet curtains: close over the doorway, then gather aside */}
      {stage >= 1 && stage < 4 && (
        <motion.div className="ay-curtains" aria-hidden="true" initial={{ opacity: 0 }} animate={{ opacity: stage >= 2 ? 1 : 0 }} transition={{ duration: 0.7 }}>
          {(["left", "right"] as const).map((side) => (
            <motion.div
              key={side}
              className={`ay-curtain ay-curtain-${side} curtain-folds`}
              initial={false}
              animate={{ scaleX: stage >= 3 ? 0 : 1 }}
              transition={{ duration: 2.3, ease: [0.65, 0, 0.35, 1] }}
            />
          ))}
          <motion.div className="ay-valance curtain-folds" initial={false} animate={{ y: stage >= 3 ? "-110%" : "0%" }} transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }} />
        </motion.div>
      )}

      {/* Light: sunrise bloom when the door opens, and again when stepping into the shrine */}
      {(stage === 1 || stage === 4) && (
        <motion.div
          key={stage}
          className={`ay-bloom ${stage === 4 ? "ay-bloom-shrine" : ""}`}
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: [0, stage === 4 ? 1 : 0.75, 0], scale: [0.6, 1.5, 2.2] }}
          transition={{ duration: stage === 4 ? 2.2 : 1.9, times: [0, 0.45, 1] }}
        />
      )}
      <div className="ay-vignette" aria-hidden="true" />
      <PetalCanvas burstKey={stage >= 4 ? 3 : stage >= 3 ? 2 : stage >= 1 ? 1 : 0} burstCount={70} festive className="z-[7]" />

      {stage === 0 && (
        <motion.div className="ay-cover" initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.2 }}>
          <div>
            <p className="ay-invocation">॥ {t("Shree Ganeshay Namah")} ॥</p>
            <p className="ay-eyebrow">{t("The Wedding Invitation")}</p>
            {names}
            <div className="ay-rule" aria-hidden="true">
              <span>✦</span>
            </div>
            <p className="ay-date">
              {weddingDay} · {weddingDateLong}
            </p>
          </div>
          <div>
            <button type="button" className="ay-button" onClick={() => setStage(reduce ? DONE : 1)}>
              <Sparkles className="size-4" aria-hidden="true" />
              {t("Open Invitation")}
            </button>
            <p className="ay-tag">{t("With love, we invite you")}</p>
          </div>
        </motion.div>
      )}

      {stage > 0 && !done && (
        <button type="button" className="ay-skip" onClick={() => setStage(DONE)}>
          {t("Skip")}
        </button>
      )}

      {done && (
        <motion.div className="ay-invite" initial={reduce ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1 }}>
          <p className="ay-eyebrow">{t("You Are Invited To")}</p>
          {names}
          <p className="ay-date">
            {t("Shubh Vivah")} · {weddingDateLong}
          </p>
          <a href="#blessings" className="ay-button">
            {t("Scroll Down")}
            <ArrowDown className="size-4 animate-scroll-cue" aria-hidden="true" />
          </a>
        </motion.div>
      )}
    </section>
  );
}
