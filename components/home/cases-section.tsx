/**
 * "What the valley is for." (home, Use cases): the featured stories of
 * /use-cases (copy/en/use-cases.ts) as a horizontal track of field notes
 * (components/home/case-track.tsx). The four whose facts are confirmed
 * lead; a story whose fact is still to be verified states its problem in
 * plain words and shows no figure. Illustrations, never customers
 * (docs/revamp/04 §4).
 */
import { SectionHead } from "@/components/system/section";
import { TextLink } from "@/components/system/text-link";
import { HOME } from "@/copy/en/home";
import { ALL_PRODUCTS } from "@/copy/en/products";
import { findUseCase, HOME_STORIES } from "@/copy/en/use-cases";
import { CaseTrack, type CaseNote } from "./case-track";

export function CasesSection() {
  const c = HOME.cases;
  const stories = HOME_STORIES.map((slug) => findUseCase(slug)!);
  // Confirmed facts first, each group in the owner's order.
  const ordered = [...stories.filter((s) => s.verified), ...stories.filter((s) => !s.verified)];
  const notes: CaseNote[] = ordered.map((u) => ({
    slug: u.slug,
    sector: u.sector,
    title: u.title,
    problem: u.verified ? u.fact : u.short,
    source: u.verified ? `Source: ${u.source.name}.` : undefined,
    does: u.ai,
    why: u.why,
    runs: u.runsOn
      .slice(0, 3)
      .map((s) => ({ name: ALL_PRODUCTS.find((p) => p.slug === s)!.name, href: `/products/${s}` })),
    art: u.art,
  }));
  return (
    <section
      id="cases"
      aria-labelledby="cases-title"
      className="hm-section section-y scroll-mt-[var(--header-h)] overflow-x-clip"
    >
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
      <CaseTrack cases={notes} labels={c.labels} hint={c.hint} />
    </section>
  );
}
