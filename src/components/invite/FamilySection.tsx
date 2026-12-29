import { useInvitation } from "./Language";
import { Divider, Reveal, Section, SectionHeading } from "./decor";

export function FamilySection() {
  const { family, t } = useInvitation();
  return (
    <Section id="family" border>
      <SectionHeading label="With Love From Our Family" title={family.awaiting.title} />
      <Reveal className="card-frame mx-auto mt-10 max-w-xl px-6 py-10 text-center sm:px-10">
        <p className="font-display text-2xl font-semibold text-maroon">{family.awaiting.lead}</p>
        <ul className="mt-5 space-y-3 text-lg">
          {family.awaiting.rows.map((row) => (
            <li key={row.join()} className="flex flex-col items-center justify-center gap-x-3 sm:flex-row sm:flex-wrap">
              {row.map((name, i) => (
                <span key={name} className="flex items-center gap-3">
                  {i > 0 && <span className="hidden text-gold sm:inline" aria-hidden="true">✦</span>}
                  {name}
                </span>
              ))}
            </li>
          ))}
        </ul>
      </Reveal>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {family.groups.map((group, i) => (
          <Reveal
            key={group.title}
            delay={i * 0.08}
            className={`card-frame px-6 py-8 text-center ${family.groups.length % 2 === 1 && i === 0 ? "sm:col-span-2" : ""}`}
          >
            <p className="label-caps text-gold">{group.subtitle}</p>
            <h3 className="mt-2 font-display text-2xl font-medium text-maroon">{group.title}</h3>
            <ul className="mt-4 space-y-1.5 text-lg leading-snug">
              {group.names.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <Reveal className="card-frame mt-6 px-6 py-8 text-center sm:px-10">
        <p className="label-caps text-gold">{family.elders.subtitle}</p>
        <h3 className="mt-2 font-display text-2xl font-medium text-maroon">{family.elders.title}</h3>
        <ul className="mt-4 grid gap-x-8 gap-y-1.5 text-lg leading-snug sm:grid-cols-2">
          {family.elders.names.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="mx-auto mt-14 max-w-xl text-center">
        <p className="label-caps text-gold">{t("Tahuko \u00b7 A Sweet Little Call")}</p>
        <div className="mt-6 space-y-6">
          {family.tahuko.map((verse) => (
            <blockquote key={verse.lines[0]} className="font-display text-2xl italic leading-snug text-maroon">
              {verse.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <footer className="mt-4 text-lg not-italic text-foreground">{verse.by}</footer>
            </blockquote>
          ))}
        </div>
        <Divider className="mt-10" />
      </Reveal>
    </Section>
  );
}
