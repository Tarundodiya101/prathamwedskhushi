import { useInvitation } from "./Language";
import { MapPin, Navigation } from "lucide-react";
import { Crest, Divider, Reveal, Section, SectionHeading, Skyline } from "./decor";
import { PetalCanvas } from "./PetalCanvas";

export function JoinUsCard() {
  const { t } = useInvitation();
  return (
    <Section border>
      <Reveal className="card-frame relative mx-auto max-w-md px-8 py-14 text-center">
        {["left-4 top-4", "right-4 top-4", "left-4 bottom-4", "right-4 bottom-4"].map((pos) => (
          <span key={pos} className={`absolute ${pos} text-gold`} aria-hidden="true">✦</span>
        ))}
        <p className="text-lg text-muted-foreground">
          {t("With the blessings of our families and elders,")}
          <br />
          {t("we invite you to celebrate with us")}
        </p>
        <p className="mt-6 font-display text-5xl italic text-maroon">{t("Please Join Us")}</p>
        <Divider className="my-7" />
        <p className="text-lg text-muted-foreground">
          {t("Your presence will make our day even more special. We cannot wait to celebrate with you.")}
        </p>
      </Reveal>
    </Section>
  );
}

export function VenueSection() {
  const { venue, t } = useInvitation();
  const embed = venue.mapQuery
    ? `https://www.google.com/maps?q=${encodeURIComponent(venue.mapQuery)}&output=embed`
    : null;
  return (
    <Section id="venue" border>
      <SectionHeading label="Find Your Way to Us" title={venue.name} />
      <Reveal className="mt-4 text-center">
        {venue.address ? (
          <p className="text-xl">{venue.address}</p>
        ) : (
          <p className="inline-block border border-dashed border-gold/70 px-3 py-0.5 text-base italic text-muted-foreground">
            {t("Full address — to be announced")}
          </p>
        )}
      </Reveal>
      {embed ? (
        <Reveal className="card-frame mt-9 p-1.5">
          <iframe
            title={`Map showing ${venue.name}`}
            src={embed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-80 w-full border-0 sm:h-96"
          />
        </Reveal>
      ) : (
        <Reveal className="card-frame relative mx-auto mt-9 max-w-xl overflow-hidden px-6 py-12 text-center">
          <MapPin className="mx-auto size-10 animate-float-slow text-maroon" aria-hidden="true" />
          <p className="mt-4 font-display text-3xl text-maroon">{venue.name}</p>
          <p className="mt-2 text-lg italic text-muted-foreground">
            {t("Tap below to open the venue in Google Maps and start your journey.")}
          </p>
        </Reveal>
      )}
      <Reveal className="mt-8 flex justify-center">
        <a
          href={venue.directionsUrl}
          target="_blank"
          rel="noreferrer"
          className="label-caps inline-flex items-center gap-3 bg-maroon px-8 py-4 text-[0.8rem] font-semibold text-primary-foreground transition hover:bg-maroon-deep"
        >
          <Navigation className="size-4" aria-hidden="true" />
          {t("Get Directions")}
        </a>
      </Reveal>
    </Section>
  );
}

export function Closing() {
  const { couple_, weddingDateLong, weddingDay, t } = useInvitation();
  const groom = couple_.groom.first ?? "The Groom";
  const bride = couple_.bride.first ?? "The Bride";
  return (
    <footer className="page-surface relative overflow-hidden">
      <div className="jali-border" aria-hidden="true" />
      <PetalCanvas ambient={14} />
      <div className="relative mx-auto max-w-3xl px-5 pt-24 text-center">
        <Reveal>
          <Crest className="mx-auto animate-float-slow" />
          <p className="label-caps mt-6 text-gold">{t("With Love & Gratitude")}</p>
          <p className="mt-5 font-display text-5xl font-medium text-maroon sm:text-7xl">
            {groom} <span className="text-3xl italic text-gold sm:text-5xl">&amp;</span> {bride}
          </p>
          <p className="label-caps mt-5 text-foreground">
            {weddingDay} · {weddingDateLong}
          </p>
          <Divider className="my-8" />
          <p className="mx-auto max-w-md text-xl italic text-muted-foreground">
            {t("Thank you for being part of our story. Your blessings and presence are the greatest gift of all.")}
          </p>
          <p className="mt-6 font-display text-2xl text-maroon">{t("Shubham Bhavatu \u00b7 May all be auspicious")}</p>
        </Reveal>
      </div>
      <Skyline className="relative mt-10 opacity-60" />
    </footer>
  );
}
