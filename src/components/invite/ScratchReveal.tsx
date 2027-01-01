import { useInvitation } from "./Language";
import { useCallback, useEffect, useRef, useState } from "react";
import { CalendarPlus } from "lucide-react";
import { PetalCanvas } from "./PetalCanvas";

const REVEAL_AT = 0.42; // share of the surface scratched away before it clears itself

/** Red foil card that is scratched away with a finger or the mouse to show the wedding date. */
export function ScratchReveal({ calendarUrl }: { calendarUrl: string }) {
  const { weddingDateLong, weddingDay, t, language } = useInvitation();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const lastPoint = useRef<{ x: number; y: number } | null>(null);
  const moves = useRef(0);
  const [started, setStarted] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [burst, setBurst] = useState(0);

  const paint = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const { width: w, height: h } = rect;

    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#7d0a1c");
    g.addColorStop(0.5, "#b3122b");
    g.addColorStop(1, "#6f0918");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // foil sparkle
    for (let i = 0; i < 260; i++) {
      ctx.fillStyle = `rgba(255, 214, 140, ${Math.random() * 0.22})`;
      ctx.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5);
    }
    ctx.strokeStyle = "rgba(233, 196, 120, 0.85)";
    ctx.lineWidth = 1;
    ctx.strokeRect(7, 7, w - 14, h - 14);

    const fontSize = Math.max(15, Math.min(w / 17, 30));
    const fontFamily = language === "gu" ? '"Noto Serif Gujarati"' : '"Bodoni Moda"';
    ctx.font = `600 ${fontSize}px ${fontFamily}, serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#f7e3b5";
    ctx.shadowColor = "rgba(40, 0, 6, 0.6)";
    ctx.shadowBlur = 6;
    ctx.fillText(t("✦  SCRATCH TO REVEAL  ✦"), w / 2, h / 2);
    ctx.shadowBlur = 0;
  }, [language]);

  useEffect(() => {
    paint();
    let cancelled = false;
    void document.fonts?.ready.then(() => {
      if (!cancelled && !drawing.current && moves.current === 0) paint();
    });
    const onResize = () => {
      if (moves.current === 0) paint();
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelled = true;
      window.removeEventListener("resize", onResize);
    };
  }, [paint]);

  const reveal = useCallback(() => {
    setRevealed((was) => {
      if (!was) setBurst((b) => b + 1);
      return true;
    });
  }, []);

  const scratchedShare = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return 0;
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let clear = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 4 * 24) {
      total++;
      if ((data[i] ?? 255) < 40) clear++;
    }
    return total === 0 ? 0 : clear / total;
  };

  const scratchTo = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const from = lastPoint.current ?? { x, y };
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = Math.max(38, rect.width / 12);
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(x + 0.01, y + 0.01);
    ctx.stroke();
    ctx.globalCompositeOperation = "source-over";
    lastPoint.current = { x, y };
    moves.current++;
    if (moves.current % 5 === 0 && scratchedShare() >= REVEAL_AT) reveal();
  };

  return (
    <div className="relative">
      <div className="card-frame relative mx-auto h-40 w-full max-w-2xl overflow-hidden sm:h-52">
        <div className="flex size-full flex-col items-center justify-center px-4 text-center" aria-hidden={!revealed}>
          <p className="label-caps text-gold">{weddingDay}</p>
          <p className="mt-2 font-display text-4xl font-medium text-maroon sm:text-5xl" data-testid="revealed-date">
            {weddingDateLong}
          </p>
        </div>
        <canvas
          ref={canvasRef}
          data-testid="scratch-surface"
          className="absolute inset-0 size-full cursor-grab touch-none select-none transition-opacity duration-700 active:cursor-grabbing"
          style={{ opacity: revealed ? 0 : 1, pointerEvents: revealed ? "none" : "auto" }}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            drawing.current = true;
            lastPoint.current = null;
            setStarted(true);
            scratchTo(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (drawing.current) scratchTo(e.clientX, e.clientY);
          }}
          onPointerUp={() => {
            drawing.current = false;
            lastPoint.current = null;
            if (scratchedShare() >= REVEAL_AT) reveal();
          }}
          onPointerCancel={() => {
            drawing.current = false;
            lastPoint.current = null;
          }}
        />
      </div>
      <PetalCanvas burstKey={burst} burstCount={160} festive className="-inset-y-40 z-10 h-[calc(100%+20rem)]" />

      <p className="label-caps mt-6 text-center text-maroon" role="status">
        {t(revealed ? "· Save the Date ·" : started ? "· Keep Going ·" : "· Scratch ·")}
      </p>
      <div className="mt-5 flex justify-center">
        {revealed ? (
          <a
            href={calendarUrl}
            target="_blank"
            rel="noreferrer"
            className="label-caps inline-flex items-center gap-2 border border-gold/60 bg-card px-6 py-3 text-maroon transition hover:bg-maroon hover:text-primary-foreground"
          >
            <CalendarPlus className="size-4" aria-hidden="true" />
            {t("Add to Calendar")}
          </a>
        ) : (
          <button
            type="button"
            onClick={reveal}
            className="text-base italic text-muted-foreground underline decoration-gold/60 underline-offset-4 hover:text-maroon"
          >
            {t("or tap here to reveal the date")}
          </button>
        )}
      </div>
    </div>
  );
}
