/**
 * "One platform. Three layers." (home, What we do): the catalogue as it is
 * sold (copy/en/products.ts) — Run, Build and Scale side by side, each with
 * who it is for and its three products as links, then the engineers who
 * work beside all three (FDE services). The same three columns as the
 * Products menu (components/chrome/site-header.tsx), so the page and the
 * menu say one thing. Plain content: nothing to operate and nothing drawn.
 *
 * The valley that used to light beside this list (components/home/strata.tsx)
 * is kept in the repository, unused, for another place (owner, Dec 2026).
 */
import { AppLink } from "@/components/system/app-link";
import { Arrow } from "@/components/system/button";
import { DotGlyph } from "@/components/system/dot-glyph";
import { SectionHead } from "@/components/system/section";
import { TextLink } from "@/components/system/text-link";
import { HOME } from "@/copy/en/home";
import { CATALOG_FDE, PRODUCT_CATALOG, type CatalogItem } from "@/copy/en/products";
import { CATALOG_SHORT } from "@/copy/en/site";

function ProductRow({ item }: { item: CatalogItem }) {
  return (
    <AppLink
      href={`/products/${item.page}`}
      className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 border-t border-line py-4 transition-colors duration-[var(--dur-short)] hover:border-line-strong"
    >
      <DotGlyph name={item.glyph} className="size-8 shrink-0" />
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="type-body font-medium text-ink">{item.name}</span>
        <span className="type-small text-ink-3 transition-colors duration-[var(--dur-short)] group-hover:text-ink-2">
          {CATALOG_SHORT[item.id] ?? item.line}
        </span>
      </span>
      <Arrow className="text-ink-4 transition-[color,transform] duration-[var(--dur-spring-snappy)] ease-spring group-hover:translate-x-0.5 group-hover:text-ink" />
    </AppLink>
  );
}

export function WhatSection() {
  const w = HOME.what;
  return (
    <section id="what" aria-labelledby="what-title" className="hm-section section-y scroll-mt-[var(--header-h)]">
      <div className="container-page flex flex-col gap-12 md:gap-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHead id="what-title" kicker={w.kicker} title={w.title} continuation={w.continuation} lead={w.lead} />
          <div className="flex shrink-0 flex-wrap items-center gap-x-8 gap-y-3">
            {w.links.map((l) => (
              <TextLink key={l.href} href={l.href} arrow>
                {l.label}
              </TextLink>
            ))}
          </div>
        </div>

        <div className="flex flex-col">
          <div className="grid gap-y-12 lg:grid-cols-3">
            {PRODUCT_CATALOG.map((g, i) => {
              const layer = w.layers.find((l) => l.id === g.id)!;
              return (
                <section
                  key={g.id}
                  aria-labelledby={`what-${g.id}`}
                  className="flex flex-col gap-6 border-line lg:border-l lg:px-8 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
                  data-reveal
                  style={{ "--i": i } as React.CSSProperties}
                >
                  <header className="flex flex-col gap-3 lg:min-h-[12rem]">
                    <p className="type-kicker text-hydro">{g.n}</p>
                    <h3 id={`what-${g.id}`} className="hm-layer__name">
                      {g.name}
                    </h3>
                    <p className="type-body max-w-[34ch] text-ink-2">
                      <span className="font-medium text-ink">{layer.who}.</span> {layer.line}
                    </p>
                  </header>
                  <ul className="border-b border-line">
                    {g.items.map((it) => (
                      <li key={it.id}>
                        <ProductRow item={it} />
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>

          <div className="mt-12 lg:mt-10">
            <p className="type-kicker mb-1 text-ink-3">{w.alongside}</p>
            <div className="border-b border-line">
              <ProductRow item={CATALOG_FDE} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
