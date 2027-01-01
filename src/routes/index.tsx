import { useCallback, useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Volume2, VolumeX } from "lucide-react";
import { couple_, images, music, seo, venue } from "@/content/wedding";
import { InvitationLanguageProvider, useInvitation } from "@/components/invite/Language";
import { CoupleCard } from "@/components/invite/CoupleCard";
import { Countdown } from "@/components/invite/Countdown";
import { Crest, Divider, Reveal, Section } from "@/components/invite/decor";
import { Entrance } from "@/components/invite/Entrance";
import { PetalCanvas } from "@/components/invite/PetalCanvas";
import { EventsSection } from "@/components/invite/EventsSection";
import { FamilySection } from "@/components/invite/FamilySection";
import { Gallery } from "@/components/invite/Gallery";
import { ScratchReveal } from "@/components/invite/ScratchReveal";
import { Closing, JoinUsCard, VenueSection } from "@/components/invite/VenueClosing";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: seo.title },
      { name: "description", content: seo.description },
      { property: "og:title", content: seo.title },
      { property: "og:description", content: seo.description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: seo.siteName },
      { property: "og:url", content: seo.url },
      { property: "og:image", content: new URL(seo.shareImage, seo.url).href },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: seo.shareAlt },
      { name: "twitter:title", content: seo.title },
      { name: "twitter:description", content: seo.description },
      { name: "twitter:image", content: new URL(seo.shareImage, seo.url).href },
      { name: "twitter:image:alt", content: seo.shareAlt },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: seo.title,
        description: seo.description,
        url: seo.url,
        image: new URL(seo.shareImage, seo.url).href,
        inLanguage: ["en", "gu"],
      }),
    }],
    links: [
      { rel: "canonical", href: seo.url },
      { rel: "preload", as: "image", href: images.entrancePoster, fetchPriority: "high" },
    ],
  }),
  component: () => <InvitationLanguageProvider><Index /></InvitationLanguageProvider>,
});

const calendarUrl =
  "https://calendar.google.com/calendar/render?action=TEMPLATE" +
  `&text=${encodeURIComponent(`${couple_.groom.first ?? "Groom"} & ${couple_.bride.first ?? "Bride"} — Wedding`)}` +
  "&dates=20270124T143000Z/20270124T183000Z" +
  `&location=${encodeURIComponent([venue.name, venue.address].filter(Boolean).join(", "))}` +
  `&details=${encodeURIComponent("Hast Melap at 8:00 PM. Dinner from 7:00 PM.")}`;

function Index() {
  const { blessings, weddingDateLong, t } = useInvitation();
  const [opened, setOpened] = useState(false);
  const onOpened = useCallback(() => setOpened(true), []);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [musicOn, setMusicOn] = useState(false);
  const [musicShown, setMusicShown] = useState(false);
  // The song starts with the guest's tap on "Open Invitation"; browsers block sound before that.
  const startMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    setMusicShown(true);
    audio.volume = 0.6;
    void audio.play().catch(() => setMusicOn(false));
  }, []);
  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) void audio.play().catch(() => setMusicOn(false));
    else audio.pause();
  };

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
      <PetalCanvas ambient={14} className="fixed z-40 h-screen w-screen" />
      <audio ref={audioRef} src={music.src} loop preload="none" onPlay={() => setMusicOn(true)} onPause={() => setMusicOn(false)} />
      {musicShown && (
        <button type="button" className="music-toggle" onClick={toggleMusic} aria-label={t(musicOn ? "Pause music" : "Play music")} aria-pressed={musicOn}>
          {musicOn ? <Volume2 className="size-4" aria-hidden="true" /> : <VolumeX className="size-4" aria-hidden="true" />}
        </button>
      )}
      <Entrance onOpened={onOpened} onBegin={startMusic} />

      <div inert={!opened} aria-hidden={!opened}>
        <Section id="blessings" border>
          <Reveal className="text-center">
            <Crest className="mx-auto h-9 w-14" />
            <p className="mt-5 font-display text-3xl italic text-maroon">{blessings.invocation}</p>
            <div className="sanskrit-verse mt-5 space-y-1 text-xl text-foreground">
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
        <JoinUsCard />
        <VenueSection />
        <Closing />
      </div>
    </main>
  );
}
