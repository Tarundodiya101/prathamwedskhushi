import { useInvitation } from "./Language";
import { Clock, MapPin } from "lucide-react";
import { Crest, Reveal, Section, SectionHeading } from "./decor";

export function EventsSection() {
  const { events, notes, t } = useInvitation();
  return (
    <Section id="celebrations" skyline>
      <SectionHeading label="Join Us in Celebration" title="The Celebrations" />
      <ol className="mx-auto mt-12 max-w-md space-y-10">
        {events.map((event) => (
          <li key={event.id}>
            <Reveal tilt>
              <article className="card-frame group overflow-hidden">
                <div className="overflow-hidden">
                  <img
                    src={event.image}
                    alt={`Illustration for ${event.name}`}
                    loading="lazy"
                    className="aspect-[2/1] w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                  />
                </div>
                <div className="px-6 pb-8 pt-6 text-center">
                  <Crest className="mx-auto h-5 w-7" />
                  <h3 className="mt-2 font-display text-3xl font-medium text-maroon">{event.name}</h3>
                  <p className="label-caps mt-3 text-foreground">
                    {event.day} · {event.date}
                  </p>
                  <p className="mt-1 text-base italic text-muted-foreground">{event.tithi}</p>
                  <p className="mt-3 flex items-center justify-center gap-2 font-display text-xl font-semibold text-maroon">
                    <Clock className="size-4 text-gold" aria-hidden="true" />
                    {event.time}
                  </p>
                  <p className="mt-1 flex items-center justify-center gap-2 text-lg">
                    <MapPin className="size-4 text-gold" aria-hidden="true" />
                    {event.venue}
                  </p>
                  <p className="mt-4 text-lg italic leading-snug text-muted-foreground">{event.description}</p>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
      <Reveal className="mx-auto mt-12 max-w-md space-y-2 text-center">
        <p className="label-caps text-gold">{t("Kindly Note")}</p>
        {notes.map((note) => (
          <p key={note} className="text-lg italic text-foreground">
            {note}
          </p>
        ))}
      </Reveal>
    </Section>
  );
}
