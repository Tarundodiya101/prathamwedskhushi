import { useInvitation } from "./Language";
import type { Person } from "@/content/wedding";
import { Crest, Reveal } from "./decor";

function Awaited({ children }: { children: string }) {
  const { t } = useInvitation();
  return (
    <span className="inline-block border border-dashed border-gold/70 px-3 py-0.5 text-base italic text-muted-foreground">
      {t(children)} — {t("to be announced")}
    </span>
  );
}

function PersonBlock({ label, person, relation, bride = false }: { label: string; person: Person; relation: string; bride?: boolean }) {
  const { t } = useInvitation();
  return (
    <div className="text-center">
      <p className="label-caps text-gold">{t(label)}</p>
      <h3 className={`mt-3 font-display text-5xl font-semibold leading-tight text-balance text-maroon ${bride ? "bride-name" : "groom-name"}`}>
        {person.first ?? <Awaited>{t("Name")}</Awaited>}
      </h3>
      <div className="couple-details mt-4 space-y-1.5 text-base text-foreground">
        <p>
          <span className="text-muted-foreground">{t(relation)} </span>
          {person.mother ?? <Awaited>{t("Mother's name")}</Awaited>}
        </p>
        <p className="text-gold" aria-hidden="true">
          &amp;
        </p>
        <p>{person.father ?? <Awaited>{t("Father's name")}</Awaited>}</p>
        <p className="pt-3 text-sm leading-relaxed text-muted-foreground">{person.place ?? t("Native place — to be announced")}</p>
      </div>
    </div>
  );
}

export function CoupleCard() {
  const { couple_, images, t } = useInvitation();
  return (
    <Reveal tilt>
      <article className="card-frame relative mx-auto max-w-md overflow-hidden">
        <Crest className="absolute left-4 top-4 h-5 w-7" />
        <Crest className="absolute right-4 top-4 h-5 w-7" />
        <div className="px-7 pb-10 pt-14 sm:px-10">
          <PersonBlock label="The Groom To Be" person={couple_.groom} relation="S/o" />
          <div className="my-8 flex items-center gap-4" aria-hidden="true">
            <span className="h-px flex-1 bg-gold/50" />
            <span className="font-display text-4xl text-maroon">&amp;</span>
            <span className="h-px flex-1 bg-gold/50" />
          </div>
          <PersonBlock label="The Bride To Be" person={couple_.bride} relation="D/o" bride />
          <p className="mt-9 text-center font-display text-xl italic text-maroon">{t("May all be happy and blessed")}</p>
        </div>
        <div className="relative">
          <img
            src={images.couple}
            alt={images.coupleAlt}
            loading="lazy"
            width={720}
            height={1080}
            className="aspect-[2/3] w-full object-cover"
          />
        </div>
      </article>
    </Reveal>
  );
}
