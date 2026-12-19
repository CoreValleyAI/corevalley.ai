/**
 * "Every layer, named." (home, What we do): the five layers an AI
 * application stands on (energy, chips, infrastructure, models,
 * applications) as the drawing from /infrastructure
 * (components/infrastructure/layer-stack.tsx, text in copy/en/stack.ts).
 * The plates part as the section scrolls into view, and a layer in the list
 * lifts its plate. The same component as on /infrastructure, so the two
 * pages cannot drift apart.
 *
 * Before this (owner, Dec 2026): a product catalogue in three columns, which
 * repeated the Products menu, and before that the valley drawing, kept
 * unused in components/home/strata.tsx.
 */
import { LayerStack } from "@/components/infrastructure/layer-stack";
import { SectionHead } from "@/components/system/section";
import { TextLink } from "@/components/system/text-link";
import { HOME } from "@/copy/en/home";
import { STACK_NOTE } from "@/copy/en/stack";

export function WhatSection() {
  const w = HOME.what;
  return (
    <section id="what" aria-labelledby="what-title" className="hm-section section-y scroll-mt-[var(--header-h)]">
      <div className="container-page flex flex-col gap-12 md:gap-14">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHead
            id="what-title"
            kicker={w.kicker}
            title={w.title}
            continuation={<span className="sm:block">{w.continuation}</span>}
            lead={w.lead}
          />
          <div className="flex shrink-0 flex-wrap items-center gap-x-8 gap-y-3">
            {w.links.map((l) => (
              <TextLink key={l.href} href={l.href} arrow>
                {l.label}
              </TextLink>
            ))}
          </div>
        </div>

        <LayerStack />

        {STACK_NOTE.source?.url ? (
          <p className="type-caption text-ink-3">
            {w.credit}{" "}
            <TextLink href={STACK_NOTE.source.url} inline>
              {STACK_NOTE.source.name}
            </TextLink>
          </p>
        ) : null}
      </div>
    </section>
  );
}
