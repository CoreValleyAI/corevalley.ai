/**
 * "Start small. Climb when the work does." (home, Start small): the entry
 * products in three stages on one platform — Explore, Build, Production —
 * as three ruled columns whose top rules step upward. No drawing and no
 * script: pointing at a stage, or tabbing into it, lights its rule.
 * Product names and pages are the catalogue's (copy/en/products.ts).
 */
import { AppLink } from "@/components/system/app-link";
import { DotText } from "@/components/system/dot-text";
import { SectionHead } from "@/components/system/section";
import { TextLink } from "@/components/system/text-link";
import { HOME } from "@/copy/en/home";
import { ALL_PRODUCTS } from "@/copy/en/products";

export function GrowSection() {
  const g = HOME.grow;
  return (
    <section id="grow" aria-labelledby="grow-title" className="section-y scroll-mt-[var(--header-h)]">
      <div className="container-page flex flex-col gap-10 md:gap-14">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHead id="grow-title" kicker={g.kicker} title={g.title} continuation={g.continuation} lead={g.lead} />
          <TextLink href={`/products/${g.services.product}`} arrow className="shrink-0">
            {g.services.label}
          </TextLink>
        </div>

        <ol className="hm-steps">
          {g.camps.map((c, i) => (
            <li key={c.id} className="hm-step" style={{ "--i": i } as React.CSSProperties}>
              <DotText text={String(i + 1).padStart(2, "0")} className="hm-step__n h-7" />
              <h3 className="hm-step__name">{c.title}</h3>
              <p className="type-body text-ink-2">{c.line}</p>
              <dl className="mt-3 flex flex-col">
                <div className="hm-step__row">
                  <dt>{g.labels.use}</dt>
                  <dd className="flex flex-wrap gap-1">
                    {c.products.map((s) => (
                      <AppLink key={s} href={`/products/${s}`} className="hm-chip">
                        {ALL_PRODUCTS.find((p) => p.slug === s)!.name}
                      </AppLink>
                    ))}
                  </dd>
                </div>
                <div className="hm-step__row">
                  <dt>{g.labels.need}</dt>
                  <dd>{c.need}</dd>
                </div>
                <div className="hm-step__row">
                  <dt>{i === g.camps.length - 1 ? g.labels.last : g.labels.next}</dt>
                  <dd>{c.next}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>

        <p className="hm-fig uppercase tracking-[0.14em]">{g.same}</p>
      </div>
    </section>
  );
}
