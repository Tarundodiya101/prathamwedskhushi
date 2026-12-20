import { useCallback, useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { couple_, images, venue } from "@/content/wedding";
import { InvitationLanguageProvider, useInvitation } from "@/components/invite/Language";
import { CoupleCard } from "@/components/invite/CoupleCard";
import { Countdown } from "@/components/invite/Countdown";
import { Crest, Divider, Reveal, Section } from "@/components/invite/decor";
import { Entrance } from "@/components/invite/Entrance";
import { PetalCanvas } from "@/components/invite/PetalCanvas";
import { EventsSection } from "@/components/invite/EventsSection";
import { FamilySection } from "@/components/invite/FamilySection";
import { Gallery } from "@/components/invite/Gallery";
import { RsvpSection } from "@/components/invite/RsvpSection";
import { ScratchReveal } from "@/components/invite/ScratchReveal";
import { Closing, JoinUsCard, VenueSection } from "@/components/invite/VenueClosing";

const title = "Pratham & Khushi · Wedding Invitation · 24 January 2027";
const description =
  "With the blessings of our families, you are invited to the wedding of Pratham Milanbhai Kareliya and Khushi Chimanbhai Parmar on 24 January 2027 at Crystal Palace Farm.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preload", as: "image", href: images.opening, media: "(orientation: portrait)", fetchPriority: "high" },
      { rel: "preload", as: "image", href: images.openingWide, media: "(orientation: landscape)", fetchPriority: "high" },
    ],
  }),
  component: () => <InvitationLanguageProvider><Index /></InvitationLanguageProvider>,
});

const calendarUrl =
  "https://calendar.google.com/calendar/render?action=TEMPLATE" +
  `&text=${encodeURIComponent(`${couple_.groom.first ?? "Groom"} & ${couple_.bride.first ?? "Bride"} — Wedding`)}` +
  "&dates=20270124T143000Z/20270124T183000Z" +
  `&location=${encodeURIComponent(venue.name)}` +
  `&details=${encodeURIComponent("Hast Melap at 8:00 PM. Jaan Aagman and dinner from 7:00 PM.")}`;

function Index() {
  const { blessings, weddingDateLong, t } = useInvitation();
  const [opened, setOpened] = useState(false);
  const onOpened = useCallback(() => setOpened(true), []);

  // The invitation stays "sealed" on the opening screen until it is opened.
  useEffect(() => {
    const root = document.documentElement;
    if (!opened) {
      window.scrollTo(0, 0);
      root.style.overflow = "hidden";
    } else {
      root.style.overflow = "";
    }
    return () => {
      root.style.overflow = "";
    };
  }, [opened]);

  return (
    <main>
      {/* Rose petals drift over every page of the invitation, from the opening to the closing. */}
      <PetalCanvas ambient={30} className="fixed z-40 h-screen w-screen" />
      <Entrance onOpened={onOpened} />

      <div inert={!opened} aria-hidden={!opened}>
        <Section id="blessings" border>
          <Reveal className="text-center">
            <Crest className="mx-auto h-9 w-14" />
            <p className="mt-5 font-display text-3xl italic text-maroon">{blessings.invocation}</p>
            <div className="mt-5 space-y-1 text-xl italic text-foreground">
              {blessings.verse.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <p className="label-caps mt-9 text-gold">{t("With the divine blessings of")}</p>
            <ul className="mx-auto mt-4 flex max-w-xl flex-wrap justify-center gap-x-5 gap-y-1 text-lg text-maroon">
              {blessings.deities.map((name) => (
                <li key={name} className="whitespace-nowrap">
                  ✦ {name}
                </li>
              ))}
            </ul>
            <Divider className="mt-12" />
          </Reveal>

          <Reveal className="mt-16">
            <p className="label-caps mb-7 text-center text-maroon">{t("Until Two Souls Become One")}</p>
            <Countdown />
          </Reveal>

          <Reveal className="mt-10">
            <ScratchReveal calendarUrl={calendarUrl} />
          </Reveal>
        </Section>

        <Section id="couple" skyline>
          <Reveal className="mb-10 text-center">
            <p className="label-caps text-gold">{t("Together With Their Families")}</p>
            <p className="mx-auto mt-4 max-w-md text-xl italic text-muted-foreground">
              {t("request the honour of your presence at the wedding ceremony on")} {weddingDateLong}
            </p>
          </Reveal>
          <CoupleCard />
        </Section>

        <EventsSection />
        <FamilySection />
        <Gallery />
        <RsvpSection />
        <JoinUsCard />
        <VenueSection />
        <Closing />
      </div>
    </main>
  );
}
