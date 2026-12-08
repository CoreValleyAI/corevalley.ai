/**
 * "Six reasons, wherever you work." (home, Why CoreValley): six plain
 * reasons that hold for a customer anywhere, as a ruled list, beside the
 * drawing of what sits under a customer's work and who runs it
 * (components/home/core-section.tsx); then what is particular to an
 * organisation in Nepal. No prices, no
 * named competitor and no comparison with another cloud; our one latency
 * figure carries its disclaimer (docs/revamp/04 §2a, §4).
 */
import { SectionHead } from "@/components/system/section";
import { TextLink } from "@/components/system/text-link";
import { HOME } from "@/copy/en/home";
import { CoreSection } from "./core-section";

export function WhySection() {
  const w = HOME.why;
  return (
    <section id="why" aria-labelledby="why-title" className="hm-section hm-why section-y scroll-mt-[var(--header-h)]">
      <div className="container-page flex flex-col gap-12 md:gap-16">
        <SectionHead id="why-title" kicker={w.kicker} title={w.title} continuation={w.continuation} lead={w.lead} />

        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div className="hm-why__aside">
            <CoreSection layers={w.core.layers} figure={w.core.figure} />
          </div>

          <div className="flex min-w-0 flex-col gap-14">
            <ol>
              {w.rows.map((row, i) => (
                <li key={row.id} className="hm-why__row" data-reason={row.id} data-layers={row.layers}>
                  <span aria-hidden="true" className="hm-why__n">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="hm-why__topic">{row.topic}</span>
                  <div className="hm-why__value">
                    <h3 className="hm-why__answer">{row.title}</h3>
                    <p className="type-small max-w-[40rem] text-ink-2">{row.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="flex flex-col gap-5">
              <h3 className="type-kicker text-ink-3">{w.localTitle}</h3>
              <ul className="grid gap-x-10 sm:grid-cols-3">
                {w.local.map((c, i) => (
                  <li
                    key={c.title}
                    className="flex flex-col gap-2 border-t border-line py-5"
                    data-reveal
                    style={{ "--i": i } as React.CSSProperties}
                  >
                    <h4 className="type-title-3 text-ink">{c.title}</h4>
                    <p className="type-small text-ink-2">{c.body}</p>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
                <TextLink href={w.abroad.href} arrow>
                  {w.abroad.label}
                </TextLink>
                <TextLink href={w.link.href} arrow>
                  {w.link.label}
                </TextLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
