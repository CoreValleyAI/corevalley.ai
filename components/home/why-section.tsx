/**
 * "Why here, and not a cloud abroad." (home, Why CoreValley): the plain
 * differences on one switch (components/home/here-abroad.tsx), then what
 * a customer gets either way. No prices, no named competitor and no speed
 * claim about anyone else; our one figure carries its disclaimer
 * (docs/revamp/04 §2a, §4).
 */
import { SectionHead } from "@/components/system/section";
import { TextLink } from "@/components/system/text-link";
import { HOME } from "@/copy/en/home";
import { HereAbroad } from "./here-abroad";

export function WhySection() {
  const w = HOME.why;
  return (
    <section id="why" aria-labelledby="why-title" className="hm-section section-y scroll-mt-[var(--header-h)]">
      <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)] lg:self-start">
          <SectionHead id="why-title" kicker={w.kicker} title={w.title} continuation={w.continuation} lead={w.lead} />
        </div>

        <div className="flex min-w-0 flex-col gap-14">
          <HereAbroad rows={[...w.rows]} labels={w.switch} />

          <div className="flex flex-col gap-5">
            <h3 className="type-kicker text-ink-3">{w.constantsTitle}</h3>
            <ul className="grid gap-x-10 sm:grid-cols-3">
              {w.constants.map((c, i) => (
                <li
                  key={c.title}
                  className="flex flex-col gap-2 border-t border-line py-5"
                  data-reveal
                  style={{ "--i": i } as React.CSSProperties}
                >
                  <h4 className="type-title-3 text-ink">{c.title}</h4>
                  <p className="type-small text-ink-2">{c.body}</p>
                </li>
              ))}
            </ul>
            <div>
              <TextLink href={w.link.href} arrow>
                {w.link.label}
              </TextLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
