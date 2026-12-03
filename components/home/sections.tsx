/**
 * The home page's last three blocks:
 *
 *  · StartSection  how to start: one headline, the request-access action
 *                  and the three things that happen after it, over the
 *                  valley's rim as a field of dots (ridge-field.tsx).
 *  · FaqSection    the questions a first visit leaves, as numbered rows.
 *  · Doors         "What are you here for?": one route per reason someone
 *                  is here, the last thing before the footer.
 */
import { AppLink } from "@/components/system/app-link";
import { Arrow, ButtonLink } from "@/components/system/button";
import { DotGlyph, type GlyphName } from "@/components/system/dot-glyph";
import { Kicker } from "@/components/system/kicker";
import { SectionHead } from "@/components/system/section";
import { TextLink } from "@/components/system/text-link";
import { HOME } from "@/copy/en/home";
import { cn } from "@/lib/cn";
import { asOfLabel, fact } from "@/lib/facts";
import { QuestionList } from "./question-list";
import { RidgeField } from "./ridge-field";

export function StartSection() {
  const s = HOME.start;
  return (
    <section id="start" aria-labelledby="start-title" className="hm-close scroll-mt-[var(--header-h)]">
      <RidgeField className="hm-close__field" />
      <div className="container-page relative flex flex-col gap-10 py-[var(--section-y)]">
        <Kicker>{s.kicker}</Kicker>
        <h2 id="start-title" className="hm-close__title" data-reveal>
          {s.title} <span className="text-ink-3">{s.continuation}</span>
        </h2>
        <p className="type-lead max-w-[36rem] text-ink-2">{s.lead}</p>
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:gap-10">
          <ButtonLink href={s.primary.href} size="lg" arrow>
            {s.primary.label}
          </ButtonLink>
          <p className="type-small max-w-[24rem] text-ink-2">{s.reply}</p>
        </div>

        <div className="mt-6 flex flex-col gap-5">
          <p className="type-kicker text-ink-3">{s.stepsLabel}</p>
          <ol className="hm-next">
            {s.steps.map((step, i) => (
              <li key={step.title} className="hm-next__step">
                <p className="hm-next__n" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="type-title-3 text-ink">{step.title}</h3>
                <p className="hm-fig">{step.time}</p>
                <p className="type-small text-ink-2">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <TextLink href={s.secondary.href} arrow>
            {s.secondary.label}
          </TextLink>
        </div>
      </div>
    </section>
  );
}

/** No FAQPage markup here; the pages that own the answers carry it (03 §3). */
export function FaqSection() {
  const f = HOME.faq;
  return (
    <section id="faq" aria-labelledby="faq-title" className="section-y scroll-mt-[var(--header-h)]">
      <div className="container-page flex flex-col gap-10 md:gap-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHead id="faq-title" kicker={f.kicker} title={f.title} />
          <TextLink href={f.ask.href} arrow className="shrink-0">
            {f.ask.label}
          </TextLink>
        </div>
        <QuestionList items={f.items} />
        <p className="type-caption text-ink-3">
          {f.asOf} {asOfLabel(fact("place.uptime").asOf)}.
        </p>
      </div>
    </section>
  );
}

const ROUTES: { href: string; title: string; body: string; glyph: GlyphName; primary?: boolean }[] = [
  {
    href: "/contact?intent=workloads",
    title: "Use AI in your organisation",
    body: "Ready-made AI, a workspace to build in, or engineers to help.",
    glyph: "hardware",
    primary: true,
  },
  {
    href: "/contact?intent=partner",
    title: "Partner with us",
    body: "Resellers, integrators, universities.",
    glyph: "partner",
  },
  { href: "/contact?intent=press", title: "Press", body: "Interviews and information.", glyph: "blog" },
  { href: "/jobs", title: "Careers", body: "Build Nepal's AI infrastructure.", glyph: "careers" },
  { href: "/contact?intent=support", title: "Support", body: "Help with an existing request.", glyph: "services" },
];

export function Doors() {
  const c = HOME.climb;
  return (
    <section id="climb" aria-labelledby="climb-title" className="section-y scroll-mt-[var(--header-h)]">
      <div className="container-page">
        <SectionHead id="climb-title" kicker={c.kicker} title={c.title} lead={c.lead} align="center" />
        <ul className="mx-auto mt-12 grid max-w-[64rem] gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ROUTES.map((r, i) => (
            <li
              key={r.href}
              className={cn(r.primary && "sm:col-span-2 lg:col-span-1 lg:row-span-2")}
              data-reveal
              style={{ "--i": i } as React.CSSProperties}
            >
              <AppLink
                href={r.href}
                className={cn(
                  "group flex h-full items-start gap-4 rounded-panel border p-5 transition-[border-color,background-color,transform] duration-[var(--dur-spring-smooth)] ease-spring hover:-translate-y-0.5 md:p-6",
                  r.primary
                    ? "border-hydro bg-hydro-wash lg:flex-col lg:justify-between lg:p-8"
                    : "border-line bg-bg-raised hover:border-line-strong",
                )}
              >
                <DotGlyph name={r.glyph} className={cn("size-9", r.primary && "lg:size-14")} on={r.primary} />
                <span className="flex flex-1 flex-col gap-1">
                  <span className={cn("type-title-3 flex items-center gap-2 text-ink", r.primary && "lg:type-title-2")}>
                    {r.title}
                    <Arrow className="text-ink-3 transition-transform duration-[var(--dur-spring-snappy)] ease-spring group-hover:translate-x-1 group-hover:text-ink" />
                  </span>
                  <span className="type-small text-ink-2">{r.body}</span>
                </span>
              </AppLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
