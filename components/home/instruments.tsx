"use client";

/**
 * The instruments of "The valley, in figures." (home, Infrastructure). Each
 * one is a single fact from lib/facts.ts that the visitor can handle:
 *
 *  · YearDial    the facility's availability commitment as a year of 365
 *                days; point at any day to read it, and open one day to
 *                see the downtime the commitment allows inside it.
 *  · SecondMeter per-second billing with its minimum: start a job, stop
 *                it, read what would be billed. Seconds only, never rupees
 *                (rates are being finalised).
 *  · HydroStrip  hydropower's share of Nepal's installed capacity, as a
 *                hundred dots with water moving through the lit ones.
 *
 * Each rests in a finished state that says the whole fact; nothing moves
 * until it is touched, except the water, and that only on screen.
 */
import { useEffect, useRef, useState } from "react";
import { DotText } from "@/components/system/dot-text";
import { cn } from "@/lib/cn";
import { onFrame } from "@/lib/motion/clock";
import { usePlay } from "@/lib/motion/hooks";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
function dateOf(day: number) {
  let d = day;
  for (let m = 0; m < 12; m++) {
    if (d < DAYS[m]!) return `${d + 1} ${MONTHS[m]}`;
    d -= DAYS[m]!;
  }
  return "31 Dec";
}

/** The year's 365 ticks, the first of each month longer. */
const TICKS = (() => {
  const firsts = new Set<number>();
  DAYS.reduce((acc, n) => (firsts.add(acc), acc + n), 0);
  const out = { off: "", month: "" };
  for (let i = 0; i < 365; i++) {
    const a = (i / 365) * Math.PI * 2 - Math.PI / 2;
    const r0 = firsts.has(i) ? 158 : 168;
    const seg = `M${(200 + Math.cos(a) * r0).toFixed(1)} ${(200 + Math.sin(a) * r0).toFixed(1)}L${(200 + Math.cos(a) * 184).toFixed(1)} ${(200 + Math.sin(a) * 184).toFixed(1)}`;
    if (firsts.has(i)) out.month += seg;
    else out.off += seg;
  }
  return out;
})();

/* ── The year dial ──────────────────────────────────────────────────────── */

export function YearDial({
  value,
  minutes,
  minutesLabel,
  lens,
  lensOpen,
}: {
  /** "99.99 %" */
  value: string;
  minutes: number;
  /** "≈ 53 minutes" */
  minutesLabel: string;
  lens: string;
  lensOpen: string;
}) {
  const [day, setDay] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const svg = useRef<SVGSVGElement>(null);
  const digits = value.replace(/[^\d.]/g, "");
  const [whole, frac] = digits.split(".");
  /** The day the allowance is drawn on: any one will do. */
  const MARK = 143;

  const at = (i: number, r: number) => {
    const a = (i / 365) * Math.PI * 2 - Math.PI / 2;
    return [200 + Math.cos(a) * r, 200 + Math.sin(a) * r] as const;
  };
  const shown = day ?? MARK;
  const [x0, y0] = at(shown, 150);
  const [x1, y1] = at(shown, 192);
  const [mx0, my0] = at(MARK, 168);
  const [mx1, my1] = at(MARK, 184);
  const hours = Array.from({ length: 24 }, (_, i) => i);

  return (
    <div className="flex flex-col gap-6">
      <div className="relative mx-auto w-full max-w-[26rem]">
        <svg
          ref={svg}
          viewBox="0 0 400 400"
          className="hm-dial block w-full"
          aria-hidden="true"
          onPointerMove={(e) => {
            const r = svg.current!.getBoundingClientRect();
            const a = Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) + Math.PI / 2;
            const t = (((a / (Math.PI * 2)) % 1) + 1) % 1;
            setDay(Math.min(364, Math.floor(t * 365)));
          }}
          onPointerLeave={() => setDay(null)}
        >
          <path d={TICKS.off} className="hm-dial__ticks" />
          <path d={TICKS.month} className="hm-dial__months" />
          <path d={`M${mx0} ${my0}L${mx1} ${my1}`} className="hm-dial__mark" />
          <path d={`M${x0} ${y0}L${x1} ${y1}`} className="hm-dial__hand" data-live={day !== null || undefined} />
        </svg>
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          <div className="flex flex-col items-center gap-3">
            <div className="flex items-end gap-2 text-ink">
              <DotText text={whole ?? ""} className="h-[clamp(2.6rem,9vw,4.4rem)]" />
              <span className="mb-[0.1em] size-[0.5rem] rounded-full bg-ink" aria-hidden="true" />
              <DotText text={frac ?? ""} className="h-[clamp(2.6rem,9vw,4.4rem)]" litClassName="text-hydro" />
              <span className="type-title-3 mb-[0.1em] text-ink-3">%</span>
            </div>
            <p className="hm-fig tabular-nums" aria-hidden="true">
              {day === null ? "365 days" : `Day ${String(day + 1).padStart(3, "0")} · ${dateOf(day)}`}
            </p>
          </div>
        </div>
        <p className="sr-only">{value}</p>
      </div>

      <div className="flex flex-col gap-3">
        <button
          type="button"
          className="hm-tool self-start"
          aria-expanded={open}
          aria-controls="hm-dial-day"
          onClick={() => setOpen((o) => !o)}
        >
          <span aria-hidden="true" className="hm-tool__dot" />
          {lens}: {minutesLabel} a year
        </button>
        <div id="hm-dial-day" className="hm-day" data-open={open || undefined}>
          <div className="hm-day__inner">
            <div className="grid grid-cols-[repeat(24,minmax(0,1fr))] gap-[3px]" aria-hidden="true">
              {hours.map((h) => (
                <span key={h} className="hm-day__hour">
                  {h === 14 ? <span style={{ width: `${Math.min(100, (minutes / 60) * 100)}%` }} /> : null}
                </span>
              ))}
            </div>
            <p className="hm-fig mt-3">{lensOpen}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── The second meter ───────────────────────────────────────────────────── */

const SCALE = 120;

export function SecondMeter({
  minimum,
  labels,
}: {
  minimum: number;
  labels: { start: string; stop: string; idle: string; running: string; billed: string; minimum: string };
}) {
  const [running, setRunning] = useState(false);
  const [billed, setBilled] = useState<{ ran: number; billed: number } | null>(null);
  const readout = useRef<HTMLSpanElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  const began = useRef(0);

  useEffect(() => {
    if (!running) return;
    began.current = performance.now();
    const paint = (s: number) => {
      const whole = Math.floor(s);
      if (readout.current)
        readout.current.textContent = `${String(Math.floor(whole / 60)).padStart(2, "0")}:${String(whole % 60).padStart(2, "0")}.${Math.floor((s % 1) * 10)}`;
      if (fill.current) fill.current.style.scale = `${Math.min(1, s / SCALE)} 1`;
    };
    const off = onFrame(() => {
      const s = (performance.now() - began.current) / 1000;
      paint(s);
      if (s >= SCALE) {
        // The meter's scale ends here; the job stops itself.
        setRunning(false);
        setBilled({ ran: SCALE, billed: Math.max(minimum, SCALE) });
        return false;
      }
      return true;
    });
    return off;
  }, [running, minimum]);

  const stop = () => {
    const ran = Math.max(1, Math.ceil((performance.now() - began.current) / 1000));
    setRunning(false);
    setBilled({ ran, billed: Math.max(minimum, ran) });
  };
  const start = () => {
    setBilled(null);
    if (readout.current) readout.current.textContent = "00:00.0";
    if (fill.current) fill.current.style.scale = "0 1";
    setRunning(true);
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <p className="hm-meter__time" aria-hidden="true">
          <span ref={readout}>00:00.0</span>
        </p>
        <button type="button" className="hm-tool" data-live={running || undefined} onClick={running ? stop : start}>
          <span aria-hidden="true" className="hm-tool__dot" />
          {running ? labels.stop : labels.start}
        </button>
      </div>
      <div className="hm-meter__bar" aria-hidden="true">
        <span ref={fill} className="hm-meter__fill" />
        <span className="hm-meter__min" style={{ left: `${(minimum / SCALE) * 100}%` }}>
          <i>{minimum} s minimum</i>
        </span>
      </div>
      <p className="type-small min-h-[1.5em] text-ink-2" aria-live="polite">
        {billed ? (
          <>
            Ran for {billed.ran} s.{" "}
            <strong className="font-semibold text-ink">
              {labels.billed}: {billed.billed} s
            </strong>
            {billed.billed > billed.ran ? ` (${labels.minimum})` : ""}.
          </>
        ) : running ? (
          labels.running
        ) : (
          labels.idle
        )}
      </p>
    </div>
  );
}

/* ── The hydro strip ────────────────────────────────────────────────────── */

export function HydroStrip({ share, className }: { share: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  usePlay(ref);
  const lit = Math.round(share);
  return (
    <div ref={ref} aria-hidden="true" className={cn("hm-hydro", className)}>
      {Array.from({ length: 100 }, (_, i) => (
        <span key={i} data-on={i < lit || undefined} style={{ "--k": i % 25 } as React.CSSProperties} />
      ))}
    </div>
  );
}
