import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useInvitation } from "./Language";
import { PetalCanvas } from "./PetalCanvas";

/** One continuous portrait stage: no unrelated scene swaps or cropped temple clips. */
export function Entrance({ onOpened }: { onOpened: () => void }) {
  const { couple_, images, weddingDateLong, t } = useInvitation();
  const reduce = useReducedMotion();
  const [opened, setOpened] = useState(false);
  const [complete, setComplete] = useState(false);
  const finish = () => { setComplete(true); onOpened(); };
  const open = () => { setOpened(true); if (reduce) finish(); };
  return (
    <section className="portrait-stage" aria-label={t("The Wedding Invitation")}>
      <div className="stage-grain" aria-hidden="true" />
      <div className="stage-orbit orbit-one" aria-hidden="true" />
      <div className="stage-orbit orbit-two" aria-hidden="true" />
      <PetalCanvas ambient={12} burstKey={opened ? 1 : 0} burstCount={60} className="z-10" />
      <div className="stage-layout">
        <motion.div className="stage-copy" initial={false} animate={{ y: opened ? -8 : 0 }} transition={{ duration: 1.8 }}>
          <p className="stage-invocation">{t("Shree Ganeshay Namah")}</p>
          <p className="stage-eyebrow">{t("The Wedding Invitation")}</p>
          <h1 className="stage-names">
            <span>{couple_.groom.first}</span>
            <span className="stage-amp">&amp;</span>
            <span>{couple_.bride.first}</span>
          </h1>
          <p className="stage-description">{t("A celebration of two hearts")}</p>
          <div className="stage-rule" aria-hidden="true"><span>✦</span></div>
          <p className="stage-date">{weddingDateLong}</p>
          <p className="stage-invite">{t("With love, we invite you")}</p>
          {!opened ? (
            <button type="button" className="stage-button" onClick={open}>{t("Open Invitation")}<ArrowUpRight className="size-5" aria-hidden="true" /></button>
          ) : (
            <a href="#blessings" className="stage-button" style={{ visibility: complete ? "visible" : "hidden" }}>{t("Scroll Down")}<ArrowDown className="size-5" aria-hidden="true" /></a>
          )}
        </motion.div>
        <div className="portrait-architecture">
          <div className="arch-halo" aria-hidden="true" />
          <motion.div className="portrait-frame" initial={false} animate={{ rotateY: opened ? 0 : -5, scale: opened ? 1.025 : 1 }} transition={{ duration: reduce ? 0 : 2.2, ease: [0.22, 1, 0.36, 1] }}>
            <img src={images.couple} alt={images.coupleAlt} width={1280} height={1920} fetchPriority="high" className="opening-portrait" />
            <motion.div className="portrait-door door-left" aria-hidden="true" initial={false} animate={{ rotateY: opened ? -105 : 0 }} transition={{ duration: reduce ? 0 : 2.2, ease: [0.22, 1, 0.36, 1] }} onAnimationComplete={() => { if (opened && !complete) finish(); }}><span className="door-tracery" /></motion.div>
            <motion.div className="portrait-door door-right" aria-hidden="true" initial={false} animate={{ rotateY: opened ? 105 : 0 }} transition={{ duration: reduce ? 0 : 2.2, ease: [0.22, 1, 0.36, 1] }}><span className="door-tracery" /></motion.div>
            {!opened && <div className="portrait-seal" aria-hidden="true">✦</div>}
          </motion.div>
          <p className="portrait-caption">{t("Our forever begins")}</p>
        </div>
      </div>
      <p className="stage-bottom">{t("Shubh Vivah")} <span aria-hidden="true">✦</span> {t("With the blessings of Lord Ganesha")}</p>
    </section>
  );
}
