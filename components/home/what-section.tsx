/**
 * "One platform. Three elevations." (home, What we do): the catalogue's
 * three groups (copy/en/products.ts) as layers of one valley, each with
 * who it is for and its products as links, beside the terrain that lights
 * with them (components/home/strata.tsx).
 */
import { SectionHead } from "@/components/system/section";
import { TextLink } from "@/components/system/text-link";
import { HOME } from "@/copy/en/home";
import { PRODUCT_CATALOG } from "@/copy/en/products";
import { Strata, type Layer } from "./strata";

export function WhatSection() {
  const w = HOME.what;
  const layers: Layer[] = w.layers.map((l) => {
    const group = PRODUCT_CATALOG.find((c) => c.id === l.id)!;
    return {
      id: l.id,
      name: group.name,
      band: l.band,
      who: l.who,
      line: l.line,
      products: group.items.map((it) => ({ name: it.name, href: `/products/${it.page}` })),
    };
  });
  return (
    <section
      id="what"
      aria-labelledby="what-title"
      className="hm-section scroll-mt-[var(--header-h)] pt-[var(--section-y)]"
    >
      <div className="container-page flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHead id="what-title" kicker={w.kicker} title={w.title} continuation={w.continuation} lead={w.lead} />
        <div className="flex shrink-0 flex-wrap items-center gap-x-8 gap-y-3">
          {w.links.map((l) => (
            <TextLink key={l.href} href={l.href} arrow>
              {l.label}
            </TextLink>
          ))}
        </div>
      </div>
      <Strata layers={layers} figure={w.figure} />
    </section>
  );
}
