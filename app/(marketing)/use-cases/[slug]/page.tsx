import { notFound } from "next/navigation";
import { Page } from "@/components/motion/page";
import { JsonLd, webPageJsonLd } from "@/components/seo/json-ld";
import { AppLink } from "@/components/system/app-link";
import { Breadcrumbs } from "@/components/system/breadcrumbs";
import { Arrow, ButtonLink } from "@/components/system/button";
import { Cta } from "@/components/system/cta";
import { Kicker } from "@/components/system/kicker";
import { SectionHead } from "@/components/system/section";
import { TextLink } from "@/components/system/text-link";
import { Vignette } from "@/components/use-cases/vignettes";
import { PRODUCTS } from "@/copy/en/products";
import { detailFor } from "@/copy/en/use-case-details";
import { ALL_CASES, findUseCase, variantFor } from "@/copy/en/use-cases";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/seo";

/**
 * One use case, in full (owner, Dec 2026: every card opens its own page).
 * The card's fields come from copy/en/use-cases.ts and the longer text from
 * copy/en/use-case-details.ts: the work, how it would run in three steps,
 * what a team brings, the products it runs on and the stories nearest to it.
 * Plain words and one calm picture, as on the cards; an illustration, never
 * a customer deployment (docs/revamp/04 §4).
 */
export function generateStaticParams() {
  return ALL_CASES.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const u = findUseCase(slug);
  if (!u) return {};
  return pageMetadata({ title: `${u.title} — use case`, description: u.short, path: `/use-cases/${u.slug}` });
}

export default async function UseCasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const u = findUseCase(slug);
  if (!u) notFound();
  const d = detailFor(u.slug);
  const products = u.runsOn.map((s) => PRODUCTS.find((p) => p.slug === s)!);
  // The nearest stories: the ones that share the most products with this one.
  const related = ALL_CASES.filter((x) => x.slug !== u.slug)
    .map((x) => ({ x, shared: x.runsOn.filter((s) => u.runsOn.includes(s)).length + (x.art === u.art ? 1 : 0) }))
    .sort((a, b) => b.shared - a.shared)
    .slice(0, 3)
    .map((r) => r.x);
  const contact = `/contact?intent=workloads&topic=use-case&brief=${encodeURIComponent(u.title)}`;

  return (
    <Page>
      <JsonLd data={webPageJsonLd({ path: `/use-cases/${u.slug}`, name: u.title, description: u.short })} />

      <section className="relative pt-[calc(var(--header-h)+clamp(2.5rem,7vw,6rem))] pb-[clamp(3rem,7vw,6rem)]">
        <div className="container-page grid items-center gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div className="flex flex-col gap-6">
            <Breadcrumbs
              trail={[
                { href: "/use-cases", label: "Use cases" },
                { href: `/use-cases/${u.slug}`, label: u.sector },
              ]}
            />
            <Kicker>{u.sector}</Kicker>
            <h1 className="type-display-2 max-w-[16ch] text-balance">{u.title}</h1>
            <p className="type-lead measure text-ink-2">{u.short}</p>
            <div className="mt-2 flex flex-wrap gap-3">
              <ButtonLink href={contact} size="lg">
                Talk about this use case
              </ButtonLink>
              <ButtonLink href="#how" variant="secondary" size="lg">
                How it would run
              </ButtonLink>
            </div>
          </div>
          <Vignette
            art={u.art}
            variant={variantFor(u.slug)}
            className="aspect-[16/10] w-full overflow-hidden rounded-panel border border-line bg-bg-raised"
          />
        </div>
      </section>

      {/* The work, and the three plain answers the card gives. */}
      <section aria-labelledby="work-title" className="section-y">
        <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div className="flex flex-col gap-6">
            <SectionHead id="work-title" kicker="The work" title="What it is." size="title-2" />
            <p className="type-body measure text-ink-2">{d.overview}</p>
            {u.fact && u.source ? (
              <p className="type-small measure border-l border-line-strong pl-4 text-ink">
                <span
                  className={cn(
                    !u.verified && "underline decoration-warn decoration-dotted decoration-2 underline-offset-4",
                  )}
                  title={u.verified ? undefined : "To verify before launch"}
                >
                  {u.fact}
                </span>{" "}
                <span className="type-caption text-ink-3">
                  —{" "}
                  {u.source.url ? (
                    <a
                      href={u.source.url}
                      className="underline decoration-line-strong underline-offset-2 hover:text-ink"
                    >
                      {u.source.name}
                    </a>
                  ) : (
                    u.source.name
                  )}
                </span>
              </p>
            ) : null}
          </div>
          <dl className="grid gap-x-10 sm:grid-cols-3 lg:grid-cols-1">
            {[
              ["What AI does", u.ai],
              ["Why here", u.why],
              ["Built for", u.who],
            ].map(([label, text]) => (
              <div key={label} className="flex flex-col gap-2 border-t border-line py-5">
                <dt className="type-kicker text-ink-3">{label}</dt>
                <dd className="type-body text-ink">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* How it would run: a real sequence, so it is numbered. */}
      <section id="how" aria-labelledby="how-title" className="section-y scroll-mt-[var(--header-h)]">
        <div className="container-page flex flex-col gap-10 md:gap-14">
          <SectionHead
            id="how-title"
            kicker="How it would run"
            title="Three steps."
            continuation="On one platform."
            size="title-2"
          />
          <ol className="grid gap-x-10 md:grid-cols-3">
            {d.steps.map((s, i) => (
              <li
                key={s.title}
                className="flex flex-col gap-3 border-t border-line py-6"
                data-reveal
                style={{ "--i": i } as React.CSSProperties}
              >
                <span aria-hidden="true" className="type-kicker text-ink-3">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="type-title-3">{s.title}</h3>
                <p className="type-body text-ink-2">{s.body}</p>
              </li>
            ))}
          </ol>

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col gap-5">
              <h3 className="type-kicker text-ink-3">What you bring</h3>
              <ul className="border-t border-line">
                {d.bring.map((b) => (
                  <li key={b} className="type-body flex items-baseline gap-3 border-b border-line py-4 text-ink">
                    <span aria-hidden="true" className="size-1.5 shrink-0 -translate-y-0.5 rounded-full bg-hydro" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-5">
              <h3 className="type-kicker text-ink-3">Runs on</h3>
              <ul className="border-t border-line">
                {products.map((p) => (
                  <li key={p.slug} className="border-b border-line">
                    <AppLink
                      href={`/products/${p.slug}`}
                      className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-4"
                    >
                      <span className="type-body font-semibold text-ink">{p.name}</span>
                      <Arrow className="self-center text-ink-3 transition-colors group-hover:text-ink" />
                      <span className="type-small col-span-2 text-ink-2">{p.promise}</span>
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            {d.note ? <p className="type-small measure text-ink">{d.note}</p> : null}
            <p className="type-caption measure text-ink-3">
              An illustration of what could be built on the platform, not a customer deployment. &ldquo;Built for&rdquo;
              describes who could build it; it does not name customers or partners.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="more-title" className="section-y">
        <div className="container-page flex flex-col gap-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHead id="more-title" kicker="More use cases" title="Close to this one." size="title-2" />
            <TextLink href="/use-cases" arrow>
              All use cases
            </TextLink>
          </div>
          <ul className="grid gap-x-10 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug} className="border-t border-line">
                <AppLink href={`/use-cases/${r.slug}`} className="group flex h-full flex-col gap-2 py-6">
                  <span className="type-kicker text-ink-3">{r.sector}</span>
                  <span className="type-title-3 text-ink group-hover:underline group-hover:underline-offset-4">
                    {r.title}
                  </span>
                  <span className="type-small text-ink-2">{r.short}</span>
                </AppLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Cta
        title="Is this close to your work?"
        continuation="Tell us about it."
        action={{ href: contact, label: "Talk about this use case" }}
        secondary={{ href: "/use-cases", label: "All use cases" }}
      />
    </Page>
  );
}
