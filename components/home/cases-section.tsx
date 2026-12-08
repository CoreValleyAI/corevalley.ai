/**
 * "What the valley is for." (home, Use cases): the featured stories of
 * /use-cases (copy/en/use-cases.ts), in the owner's order, as a horizontal
 * track of cards (components/home/case-track.tsx). Each card shows the
 * story's picture and says the work in one plain line; the facts and
 * sources stay on the story's own page, and no hardware figure appears here
 * (CTO ruling, 14 Oct 2026). Illustrations, never customers (docs/revamp/04 §4).
 */
import { SectionHead } from "@/components/system/section";
import { TextLink } from "@/components/system/text-link";
import { HOME } from "@/copy/en/home";
import { ALL_PRODUCTS } from "@/copy/en/products";
import { findUseCase, HOME_STORIES, variantFor } from "@/copy/en/use-cases";
import { CaseTrack, type CaseNote } from "./case-track";

export function CasesSection() {
  const c = HOME.cases;
  const notes: CaseNote[] = HOME_STORIES.map((slug) => findUseCase(slug)!).map((u) => ({
    slug: u.slug,
    art: u.art,
    variant: variantFor(u.slug),
    sector: u.sector,
    title: u.title,
    line: u.short,
    runs: u.runsOn
      .slice(0, 3)
      .map((s) => ({ name: ALL_PRODUCTS.find((p) => p.slug === s)!.name, href: `/products/${s}` })),
  }));
  return (
    <section id="cases" aria-labelledby="cases-title" className="section-y scroll-mt-[var(--header-h)] overflow-x-clip">
      <div className="container-page mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
        <SectionHead id="cases-title" kicker={c.kicker} title={c.title} continuation={c.continuation} lead={c.lead} />
        <div className="flex shrink-0 flex-wrap items-center gap-x-8 gap-y-3">
          {c.links.map((l) => (
            <TextLink key={l.href} href={l.href} arrow>
              {l.label}
            </TextLink>
          ))}
        </div>
      </div>
      <CaseTrack cases={notes} labels={{ runs: c.runs }} hint={c.hint} />
    </section>
  );
}
