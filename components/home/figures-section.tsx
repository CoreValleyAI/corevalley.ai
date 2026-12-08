/**
 * "The valley, in figures." (home, Infrastructure): four facts from
 * lib/facts.ts on one ruled row, each a plain figure with its limit said
 * beside it: the facility's availability commitment, per-second billing
 * with its minimum, the size of model one GPU holds and the round trip
 * inside the valley. Nothing to operate. One GPU figure, worked out from
 * the card's published memory (owner, Dec 2026, in place of the grid's
 * hydro share); no GPU counts (CTO ruling, 14 Oct 2026) and no rupee
 * amounts.
 */
import { BlinkBar } from "@/components/system/blink-bar";
import { SectionHead } from "@/components/system/section";
import { TextLink } from "@/components/system/text-link";
import { HOME } from "@/copy/en/home";
import { fact, v } from "@/lib/facts";
import { ShareStrip } from "./instruments";

const number = (s: string) => Number(s.replace(/[^\d.]/g, "")) || 0;

function Figure({
  label,
  value,
  children,
  foot,
}: {
  label: string;
  value: string;
  children: React.ReactNode;
  foot?: React.ReactNode;
}) {
  return (
    <div className="hm-figure">
      <p className="type-kicker text-ink-3">{label}</p>
      <p className="hm-big">{value}</p>
      <div className="type-small flex flex-col gap-2 text-ink-2">{children}</div>
      {foot ? <div className="mt-auto pt-2">{foot}</div> : null}
    </div>
  );
}

export function FiguresSection() {
  const f = HOME.figures;
  return (
    <section id="figures" aria-labelledby="figures-title" className="section-y scroll-mt-[var(--header-h)]">
      <div className="container-page flex flex-col gap-12 md:gap-16">
        <SectionHead id="figures-title" kicker={f.kicker} title={f.title} continuation={f.continuation} lead={f.lead} />

        <div className="hm-figures">
          <Figure
            label={f.uptime.label}
            value={v("place.uptime")}
            foot={
              <TextLink href={f.uptime.link.href} arrow className="type-small">
                {f.uptime.link.label}
              </TextLink>
            }
          >
            <p className="text-ink">
              {v("place.uptimeMinutes")} {f.uptime.allow}
            </p>
            <p>{f.uptime.body}</p>
          </Figure>

          <Figure
            label={f.billing.label}
            value={v("billing.unit")}
            foot={
              <TextLink href={f.billing.link.href} arrow className="type-small">
                {f.billing.link.label}
              </TextLink>
            }
          >
            <p>{f.billing.body}</p>
          </Figure>

          <Figure
            label={f.fits.label}
            value={v("gpu.fits")}
            foot={<ShareStrip share={(number(v("gpu.fits")) / number(v("gpu.memory"))) * 100} label={f.fits.strip} />}
          >
            <p>{f.fits.body}</p>
          </Figure>

          <Figure
            label={f.latency.label}
            value={v("place.latency")}
            foot={<BlinkBar ms={number(v("place.latency"))} label={f.latency.bar} />}
          >
            <p>{fact("place.latency").footnote}</p>
          </Figure>
        </div>

        <p className="type-lead max-w-[46rem] text-ink">{f.money}</p>
      </div>
    </section>
  );
}
