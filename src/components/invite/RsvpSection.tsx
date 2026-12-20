import { useInvitation } from "./Language";
import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { AnimatePresence, motion } from "motion/react";
import { Heart, Loader2, Minus, Plus, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { MAX_GUESTS, rsvpSchema, type RsvpInput } from "@/lib/rsvp-schema";
import { submitRsvp } from "@/lib/rsvp.functions";
import { Crest, Reveal, Section, SectionHeading } from "./decor";

const field =
  "h-12 rounded-none border-gold/50 bg-background/60 text-lg md:text-lg placeholder:italic placeholder:text-muted-foreground/70 focus-visible:ring-gold";

export function RsvpSection() {
  const { t } = useInvitation();
  const send = useServerFn(submitRsvp);
  const [attending, setAttending] = useState<boolean | null>(null);
  const [guestName, setGuestName] = useState("");
  const [phone, setPhone] = useState("");
  const [guestCount, setGuestCount] = useState(1);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<{ name: string; attending: boolean } | null>(null);

  const mutation = useMutation({
    mutationFn: (input: RsvpInput) => send({ data: input }),
    onSuccess: (result, input) => {
      if (result.ok) setSent({ name: input.guestName, attending: input.attending });
      else setErrors({ form: "We could not save your reply just now. Please try again in a moment." });
    },
    onError: () => setErrors({ form: "We could not save your reply just now. Please try again in a moment." }),
  });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (attending === null) {
      setErrors({ attending: "Please choose a response" });
      return;
    }
    const parsed = rsvpSchema.safeParse({
      guestName,
      phone,
      attending,
      guestCount: attending ? guestCount : 0,
      message,
    });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        next[key] ??= issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate(parsed.data);
  };

  const choices = [
    { value: true, title: t("Joyfully Accept"), sub: t("Can't wait to be there") },
    { value: false, title: t("Regretfully Decline"), sub: t("Will be there in spirit") },
  ];

  return (
    <Section id="rsvp" border>
      <SectionHeading label="Kindly Respond" title="RSVP" />
      <Reveal className="mx-auto mt-5 max-w-md text-center text-lg italic text-muted-foreground">
        {t("Your presence would make our celebration complete. Please let us know if you can join us.")}
      </Reveal>

      <Reveal className="card-frame mx-auto mt-10 max-w-xl px-5 py-9 sm:px-9">
        <AnimatePresence mode="wait">
          {sent ? (
            <motion.div
              key="thanks"
              role="status"
              className="py-6 text-center"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 160, damping: 12 }}
                className="mx-auto flex size-16 items-center justify-center rounded-full bg-maroon text-primary-foreground"
              >
                <Heart className="size-7 fill-current" aria-hidden="true" />
              </motion.div>
              <Crest className="mx-auto mt-6" />
              <h3 className="mt-3 font-display text-4xl font-medium text-maroon">{t("Thank you,")} {sent.name}</h3>
              <p className="mx-auto mt-3 max-w-sm text-xl italic text-muted-foreground">
                {t(sent.attending
                  ? "Your reply has reached us. We look forward to welcoming you with love."
                  : "Your reply has reached us. You will be missed, and your blessings mean the world to us.")}
              </p>
            </motion.div>
          ) : (
            <motion.form key="form" onSubmit={onSubmit} noValidate className="space-y-6" exit={{ opacity: 0 }}>
              <fieldset>
                <legend className="label-caps text-maroon">{t("Will you join us?")}</legend>
                <div className="mt-3 grid grid-cols-1 gap-3 min-[380px]:grid-cols-2">
                  {choices.map((choice) => (
                    <button
                      key={choice.title}
                      type="button"
                      aria-pressed={attending === choice.value}
                      onClick={() => {
                        setAttending(choice.value);
                        setErrors(({ attending: _a, ...rest }) => rest);
                      }}
                      className={cn(
                        "border px-3 py-5 text-center transition duration-300",
                        attending === choice.value
                          ? "border-maroon bg-maroon text-primary-foreground shadow-[var(--shadow-card)]"
                          : "border-gold/50 bg-background/60 hover:border-maroon",
                      )}
                    >
                      <span className="block font-display text-xl font-medium leading-tight sm:text-2xl">{choice.title}</span>
                      <span className="label-caps mt-2 block text-[0.55rem] opacity-80">{choice.sub}</span>
                    </button>
                  ))}
                </div>
                {errors["attending"] && <p className="mt-2 text-base text-destructive">{t(errors["attending"] ?? "")}</p>}
              </fieldset>

              <div>
                <Label htmlFor="rsvp-name" className="label-caps text-maroon">{t("Your Name")}</Label>
                <Input
                  id="rsvp-name"
                  value={guestName}
                  onChange={(e) => {
                    setGuestName(e.target.value);
                    setErrors(({ guestName: _g, ...rest }) => rest);
                  }}
                  placeholder={t("Full name")}
                  autoComplete="name"
                  maxLength={100}
                  aria-invalid={Boolean(errors["guestName"])}
                  className={cn(field, "mt-2")}
                />
                {errors["guestName"] && <p className="mt-1 text-base text-destructive">{t(errors["guestName"] ?? "")}</p>}
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <Label htmlFor="rsvp-phone" className="label-caps text-maroon">{t("Phone (optional)")}</Label>
                  <Input
                    id="rsvp-phone"
                    type="tel"
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t("Mobile number")}
                    autoComplete="tel"
                    maxLength={20}
                    aria-invalid={Boolean(errors["phone"])}
                    className={cn(field, "mt-2")}
                  />
                  {errors["phone"] && <p className="mt-1 text-base text-destructive">{t(errors["phone"] ?? "")}</p>}
                </div>
                {attending !== false && (
                  <div>
                    <span id="rsvp-guests-label" className="label-caps text-maroon">{t("Number of Guests")}</span>
                    <div className="mt-2 flex h-12 items-center border border-gold/50 bg-background/60" role="group" aria-labelledby="rsvp-guests-label">
                      <button
                        type="button"
                        aria-label={t("Fewer guests")}
                        disabled={guestCount <= 1}
                        onClick={() => setGuestCount((n) => Math.max(1, n - 1))}
                        className="flex h-full w-12 items-center justify-center text-maroon hover:bg-accent disabled:opacity-30"
                      >
                        <Minus className="size-4" />
                      </button>
                      <output className="flex-1 text-center font-display text-2xl tabular-nums text-maroon" aria-live="polite" data-testid="guest-count">
                        {guestCount}
                      </output>
                      <button
                        type="button"
                        aria-label={t("More guests")}
                        disabled={guestCount >= MAX_GUESTS}
                        onClick={() => setGuestCount((n) => Math.min(MAX_GUESTS, n + 1))}
                        className="flex h-full w-12 items-center justify-center text-maroon hover:bg-accent disabled:opacity-30"
                      >
                        <Plus className="size-4" />
                      </button>
                    </div>
                    {errors["guestCount"] && <p className="mt-1 text-base text-destructive">{t(errors["guestCount"] ?? "")}</p>}
                  </div>
                )}
              </div>

              <div>
                <Label htmlFor="rsvp-message" className="label-caps text-maroon">{t("Message (optional)")}</Label>
                <Textarea
                  id="rsvp-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t("A little note for the couple")}
                  maxLength={500}
                  rows={3}
                  className={cn(field, "mt-2 h-auto py-3")}
                />
                {errors["message"] && <p className="mt-1 text-base text-destructive">{t(errors["message"] ?? "")}</p>}
              </div>

              {errors["form"] && (
                <p role="alert" className="border border-destructive/40 bg-destructive/5 px-4 py-3 text-center text-base text-destructive">
                  {t(errors["form"] ?? "")}
                </p>
              )}

              <button
                type="submit"
                disabled={mutation.isPending}
                className="label-caps flex w-full items-center justify-center gap-3 bg-maroon px-6 py-4 text-[0.8rem] font-semibold text-primary-foreground transition hover:bg-maroon-deep disabled:opacity-70"
              >
                {mutation.isPending ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Send className="size-4" aria-hidden="true" />}
                {t(mutation.isPending ? "Sending" : "Send RSVP")}
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </Reveal>
    </Section>
  );
}
