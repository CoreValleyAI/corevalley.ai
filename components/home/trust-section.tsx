/**
 * "You know where your data is, and who can reach it." (home, Security and
 * data): six commitments, each matching /trust (copy/en/trust.ts) and the
 * data-residency page, beside the map that shows them
 * (components/home/boundary-map.tsx). Workload data and account data are
 * told apart, and what leaves Nepal is said plainly. No licence or
 * certificate is named: none is claimed until it is held (docs/revamp/04 §4).
 */
import { SectionHead } from "@/components/system/section";
import { TextLink } from "@/components/system/text-link";
import { HOME } from "@/copy/en/home";
import { TRUST } from "@/copy/en/trust";
import { TrustBoard } from "./boundary-map";

export function TrustSection() {
  const t = HOME.trust;
  const rows = TRUST.data.rows.filter((r) => r.label !== "Training on your data");
  return (
    <section id="trust" aria-labelledby="trust-title" className="hm-section section-y scroll-mt-[var(--header-h)]">
      <div className="container-page flex flex-col gap-10 md:gap-14">
        <SectionHead id="trust-title" kicker={t.kicker} title={t.title} continuation={t.continuation} lead={t.lead} />

        <TrustBoard
          items={[...t.items]}
          copy={{ figure: t.figure, inside: t.inside, outside: t.outside, workload: t.workload, account: t.account }}
        />

        <div className="grid gap-x-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="border-t border-line">
            {rows.map((r) => (
              <details key={r.label} className="hm-details group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden">
                  <span className="type-kicker text-ink-2">{r.label}: the exact wording</span>
                  <span aria-hidden="true" className="relative grid size-6 shrink-0 place-items-center">
                    <span className="absolute h-px w-3 bg-ink" />
                    <span className="absolute h-3 w-px bg-ink transition-transform duration-[var(--dur-spring-snappy)] ease-spring group-open:scale-y-0" />
                  </span>
                </summary>
                <p className="type-small measure pb-5 text-ink-2">{r.value}</p>
              </details>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 pt-6 lg:pt-4">
            {t.links.map((l) => (
              <TextLink key={l.href} href={l.href} arrow>
                {l.label}
              </TextLink>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
