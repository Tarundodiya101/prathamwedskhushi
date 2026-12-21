import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, Sparkles } from "lucide-react";
import { useInvitation } from "./Language";

/** Play the generated 4K temple journey once before revealing the invitation. */
export function Entrance({ onOpened }: { onOpened: () => void }) {
  const { couple_, images, weddingDateLong, weddingDay, t } = useInvitation();
  const reduce = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stage, setStage] = useState<"cover" | "playing" | "paused" | "done">("cover");
  const done = stage === "done";

  useEffect(() => {
    if (done) onOpened();
  }, [done, onOpened]);

  const finish = () => {
    videoRef.current?.pause();
    setStage("done");
  };
  const play = () => {
    window.scrollTo(0, 0);
    if (reduce) { finish(); return; }
    const video = videoRef.current;
    if (!video) return;
    setStage("playing");
    void video.play().catch(() => setStage("paused"));
  };

  const names = (
    <h1 className="ay-names">
      <span>{couple_.groom.first ?? ""}</span> <span className="ay-amp">&amp;</span> <span>{couple_.bride.first ?? ""}</span>
    </h1>
  );

  return (
    <section className="ayodhya" aria-label={t("The Wedding Invitation")} data-stage={stage}>
      <img className="ay-reference-backdrop" src={done ? images.entranceFinal : images.entrancePoster} alt="" aria-hidden="true" />
      <div className="ay-reference-frame">
        <img src={done ? images.entranceFinal : images.entrancePoster} alt="" fetchPriority="high" width={2160} height={3840} />
        {!done && (
          <video
            ref={videoRef}
            data-testid="entrance-video"
            className="ay-reference-video"
            src={images.entranceVideo}
            poster={images.entrancePoster}
            preload="auto"
            muted
            playsInline
            onEnded={finish}
            onError={finish}
            onPause={() => setStage((s) => s === "playing" ? "paused" : s)}
            onPlaying={() => setStage("playing")}
          />
        )}
      </div>

      {stage === "cover" && (
        <motion.div className="ay-cover" initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.2 }}>
          <div>
            <p className="ay-invocation">॥ {t("Shree Ganeshay Namah")} ॥</p>
            <p className="ay-eyebrow">{t("The Wedding Invitation")}</p>
            {names}
            <div className="ay-rule" aria-hidden="true"><span>✦</span></div>
            <p className="ay-date">{weddingDay} · {weddingDateLong}</p>
          </div>
          <div>
            <button type="button" className="ay-button" onClick={play}>
              <Sparkles className="size-4" aria-hidden="true" />
              {t("Open Invitation")}
            </button>
            <p className="ay-tag">{t("With love, we invite you")}</p>
          </div>
        </motion.div>
      )}

      {stage === "paused" && (
        <div className="ay-cover justify-center">
          <button type="button" className="ay-button" onClick={play}>
            <Sparkles className="size-4" aria-hidden="true" />{t("Open Invitation")}
          </button>
        </div>
      )}
      {(stage === "playing" || stage === "paused") && (
        <button type="button" className="ay-skip" onClick={finish}>{t("Skip")}</button>
      )}
      {done && (
        <motion.div className="ay-invite" initial={reduce ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1 }}>
          <img className="ay-invitation-ganpati" src={images.invitationGanpati} alt={t("Shree Ganeshay Namah")} width={768} height={768} />
          <p className="ay-eyebrow">{t("You Are Invited To")}</p>
          {names}
          <p className="ay-date">{t("Shubh Vivah")} · {weddingDateLong}</p>
          <a href="#blessings" className="ay-button">
            {t("Scroll Down")}<ArrowDown className="size-4 animate-scroll-cue" aria-hidden="true" />
          </a>
        </motion.div>
      )}
    </section>
  );
}
