/**
 * "The valley, in figures." (home, Infrastructure): four facts from
 * lib/facts.ts on inverted ground, each as an instrument the visitor can
 * handle (components/home/instruments.tsx) with its limit said beside it:
 * the facility's availability commitment, per-second billing with its
 * minimum, the grid's hydro share and the round trip inside the valley.
 * No GPU figures here (CTO ruling, 14 Oct 2026) and no rupee amounts.
 */
import { BlinkBar } from "@/components/system/blink-bar";
import { SectionHead } from "@/components/system/section";
import { TextLink } from "@/components/system/text-link";
import { HOME } from "@/copy/en/home";
import { fact, v } from "@/lib/facts";
import { HydroStrip, SecondMeter, YearDial } from "./instruments";

const number = (s: string) => Number(s.replace(/[^\d.]/g, "")) || 0;

function Label({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="type-kicker flex items-center gap-3 text-ink-3">
      <span aria-hidden="true">{n}</span>
      {children}
    </p>
  );
}

export function FiguresSection() {
  const f = HOME.figures;
  const minutes = number(v("place.uptimeMinutes"));
  return (
    <section
      id="figures"
      aria-labelledby="figures-title"
      className="hm-section hm-paper section-y scroll-mt-[var(--header-h)]"
    >
      <div className="container-page flex flex-col gap-12 md:gap-16">
        <SectionHead id="figures-title" kicker={f.kicker} title={f.title} continuation={f.continuation} lead={f.lead} />

        <div className="hm-panel">
          <div className="hm-panel__cell lg:row-span-2">
            <Label n="A">{f.uptime.label}</Label>
            <YearDial
              value={v("place.uptime")}
              minutes={minutes}
              minutesLabel={v("place.uptimeMinutes")}
              lens={f.uptime.lens}
              lensOpen={f.uptime.lensOpen}
            />
            <p className="type-small max-w-[34rem] text-ink-2">{f.uptime.body}</p>
            <div>
              <TextLink href={f.uptime.link.href} arrow className="type-small">
                {f.uptime.link.label}
              </TextLink>
            </div>
          </div>

          <div className="hm-panel__cell lg:col-span-2">
            <Label n="B">{f.meter.label}</Label>
            <SecondMeter minimum={number(v("billing.minimum"))} labels={f.meter} />
            <p className="type-small max-w-[38rem] text-ink-2">{f.meter.body}</p>
            <div>
              <TextLink href={f.meter.link.href} arrow className="type-small">
                {f.meter.link.label}
              </TextLink>
            </div>
          </div>

          <div className="hm-panel__cell">
            <Label n="C">{f.hydro.label}</Label>
            <p className="hm-big">{v("place.gridHydro")}</p>
            <HydroStrip share={number(v("place.gridHydro"))} />
            <p className="type-small text-ink-2">
              {f.hydro.body} {fact("place.gridHydro").footnote}
            </p>
          </div>

          <div className="hm-panel__cell">
            <Label n="D">{f.latency.label}</Label>
            <p className="hm-big">{v("place.latency")}</p>
            <BlinkBar ms={number(v("place.latency"))} label={f.latency.bar} />
            <p className="type-small text-ink-2">{fact("place.latency").footnote}</p>
          </div>
        </div>

        <p className="type-lead max-w-[46rem] text-ink">{f.money}</p>
      </div>
    </section>
  );
}
