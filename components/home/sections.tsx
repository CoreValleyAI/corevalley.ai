/**
 * The home page's last two blocks: the questions a first visit leaves, and
 * the close — one headline, one action, one technical way in, and the
 * other reasons someone is here on a single ruled row, over the valley's
 * rim as a field of dots (components/home/ridge-field.tsx).
 */
import { AppLink } from "@/components/system/app-link";
import { Arrow, ButtonLink } from "@/components/system/button";
import { Faq } from "@/components/system/faq";
import { Kicker } from "@/components/system/kicker";
import { SectionHead } from "@/components/system/section";
import { TextLink } from "@/components/system/text-link";
import { HOME } from "@/copy/en/home";
import { asOfLabel, fact } from "@/lib/facts";
import { RidgeField } from "./ridge-field";

/** No FAQPage markup here; the pages that own the answers carry it (03 §3). */
export function FaqSection() {
  const f = HOME.faq;
  return (
    <section id="faq" aria-labelledby="faq-title" className="hm-section section-y scroll-mt-[var(--header-h)]">
      <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
        <SectionHead id="faq-title" kicker={f.kicker} title={f.title} size="title-2" />
        <div className="flex flex-col gap-6">
          <Faq items={[...f.items]} jsonLd={false} />
          <p className="type-caption text-ink-3">
            {f.asOf} {asOfLabel(fact("place.uptime").asOf)}.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Close() {
  const c = HOME.close;
  return (
    <section aria-labelledby="close-title" className="hm-close">
      <RidgeField className="hm-close__field" />
      <div className="container-page relative flex flex-col gap-10 pt-[var(--section-y)] pb-12">
        <Kicker dot="on">{c.kicker}</Kicker>
        <h2 id="close-title" className="hm-close__title" data-reveal>
          {c.title} <span className="text-ink-3">{c.continuation}</span>
        </h2>
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
          <ButtonLink href={c.primary.href} size="lg" arrow>
            {c.primary.label}
          </ButtonLink>
          <p className="type-lead max-w-[32rem] text-ink-2">{c.lead}</p>
        </div>
        <div className="flex flex-col gap-5 border-t border-line pt-6 md:flex-row md:items-center md:justify-between">
          <TextLink href={c.secondary.href} arrow>
            {c.secondary.label}
          </TextLink>
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {c.routes.map((r) => (
              <li key={r.href}>
                <AppLink
                  href={r.href}
                  className="group type-small inline-flex min-h-11 items-center gap-2 text-ink-2 hover:text-ink"
                >
                  {r.label}
                  <Arrow className="text-ink-4 transition-transform duration-[var(--dur-spring-snappy)] ease-spring group-hover:translate-x-0.5 group-hover:text-ink" />
                </AppLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
