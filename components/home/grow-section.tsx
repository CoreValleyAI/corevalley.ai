/**
 * "Start small. Climb when the work does." (home, Start small): the entry
 * products in three stages on one platform — Explore, Build, Production —
 * along the real climb out of the valley (components/home/ascent.tsx).
 * Product names and pages are the catalogue's (copy/en/products.ts).
 */
import { SectionHead } from "@/components/system/section";
import { TextLink } from "@/components/system/text-link";
import { HOME } from "@/copy/en/home";
import { ALL_PRODUCTS } from "@/copy/en/products";
import { Ascent, type CampView } from "./ascent";

export function GrowSection() {
  const g = HOME.grow;
  const camps: CampView[] = g.camps.map((c) => ({
    id: c.id,
    title: c.title,
    line: c.line,
    need: c.need,
    next: c.next,
    products: c.products.map((s) => ({ name: ALL_PRODUCTS.find((p) => p.slug === s)!.name, href: `/products/${s}` })),
  }));
  return (
    <section id="grow" aria-labelledby="grow-title" className="hm-section section-y scroll-mt-[var(--header-h)]">
      <div className="container-page flex flex-col gap-10 md:gap-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHead id="grow-title" kicker={g.kicker} title={g.title} continuation={g.continuation} lead={g.lead} />
          <TextLink href={`/products/${g.services.product}`} arrow className="shrink-0">
            {g.services.label}
          </TextLink>
        </div>
        <Ascent camps={camps} labels={g.labels} rope={g.rope} figure={g.figure} />
      </div>
    </section>
  );
}
