"use client";

/**
 * "Start small. Climb when the work does." (home, Start small): the real
 * climb from Kathmandu to the northern rim of the valley
 * (lib/art/home-terrain.ts, PROFILE), drawn as the section scrolls by, with
 * a marker that walks it through three camps — Explore on the valley floor,
 * Build on the slope, Production on the rim. Point at a camp (or focus
 * anything in it) and the marker goes there.
 *
 * At rest, and with reduced motion, the whole line is drawn and every camp
 * is readable: the three stages are plain columns under the drawing.
 */
import { useEffect, useRef, useState } from "react";
import { AppLink } from "@/components/system/app-link";
import { PROFILE } from "@/lib/art/home-terrain";
import { onFrame } from "@/lib/motion/clock";
import { segment, trackScroll } from "@/lib/motion/scroll";
import { damp } from "@/lib/motion/spring";

export interface CampView {
  id: string;
  title: string;
  line: string;
  need: string;
  next: string;
  products: { name: string; href: string }[];
}

const W = 1000;
const H = 340;
const LOW = 1250;
const HIGH = PROFILE.peak + 60;
const N = PROFILE.heights.length;
const px = (i: number) => (i / (N - 1)) * W;
const py = (h: number) => H - 26 - ((h - LOW) / (HIGH - LOW)) * (H - 70);
const at = (t: number) => {
  const x = Math.min(N - 1, Math.max(0, t * (N - 1)));
  const i = Math.min(N - 2, Math.floor(x));
  const h = PROFILE.heights[i]! + (PROFILE.heights[i + 1]! - PROFILE.heights[i]!) * (x - i);
  return { x: t * W, y: py(h), h };
};
const LINE = PROFILE.heights.map((h, i) => `${i ? "L" : "M"}${px(i).toFixed(1)} ${py(h).toFixed(1)}`).join("");
const AREA = `${LINE}L${W} ${H}L0 ${H}Z`;
/** Where the three camps stand along the climb. */
const STOPS = [0.1, 0.58, 0.985];
const fmt = new Intl.NumberFormat("en-GB");

export function Ascent({
  camps,
  labels,
  rope,
  figure,
}: {
  camps: CampView[];
  labels: { use: string; need: string; next: string };
  rope: string;
  figure: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const line = useRef<SVGPathElement>(null);
  const marker = useRef<SVGGElement>(null);
  const read = useRef<SVGTextElement>(null);
  const [active, setActive] = useState(2);
  const [pointed, setPointed] = useState<number | null>(null);
  const s = useRef({ scroll: 1, value: 1, pointed: null as number | null, active: 2 });

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = document.documentElement.dataset.motion === "reduce";
    const paint = (t: number) => {
      const p = at(t);
      line.current?.style.setProperty("stroke-dashoffset", String(1 - t));
      marker.current?.setAttribute("transform", `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
      if (read.current) read.current.textContent = `${fmt.format(Math.round(p.h / 10) * 10)} m`;
      const next = t < (STOPS[0]! + STOPS[1]!) / 2 ? 0 : t < (STOPS[1]! + STOPS[2]!) / 2 ? 1 : 2;
      if (next !== s.current.active) {
        s.current.active = next;
        setActive(next);
      }
    };
    if (reduced) {
      paint(1);
      return;
    }
    s.current.value = 0;
    const offFrame = onFrame((_, dt) => {
      const st = s.current;
      const target = st.pointed !== null ? STOPS[st.pointed]! : st.scroll;
      const next = damp(st.value, target, 0.14, dt);
      const done = Math.abs(next - target) < 0.0008;
      st.value = done ? target : next;
      paint(st.value);
      return !done;
    });
    const offScroll = trackScroll(
      el,
      "through",
      (p) => {
        s.current.scroll = segment(p, 0.22, 0.62);
      },
      0,
    );
    return () => {
      offFrame();
      offScroll();
    };
  }, []);

  const point = (i: number | null) => {
    s.current.pointed = i;
    setPointed(i);
    // Any frame task wakes the shared clock.
    onFrame(() => false)();
  };
  const shown = pointed ?? active;

  return (
    <div ref={root} className="flex flex-col gap-0">
      <figure className="flex flex-col gap-3">
        <svg viewBox={`0 0 ${W} ${H}`} className="hm-ascent" aria-hidden="true">
          <defs>
            <pattern id="hm-ascent-dots" width="9" height="9" patternUnits="userSpaceOnUse">
              <circle cx="4.5" cy="4.5" r="1.25" />
            </pattern>
            <clipPath id="hm-ascent-clip">
              <path d={AREA} />
            </clipPath>
          </defs>
          <rect
            width={W}
            height={H}
            fill="url(#hm-ascent-dots)"
            clipPath="url(#hm-ascent-clip)"
            className="hm-ascent__ground"
          />
          <path d={LINE} className="hm-ascent__ridge" />
          <path ref={line} d={LINE} pathLength={1} className="hm-ascent__path" />
          {STOPS.map((t, i) => {
            const p = at(t);
            return (
              <g
                key={i}
                className="hm-ascent__camp"
                data-on={shown === i || undefined}
                transform={`translate(${p.x} ${p.y})`}
              >
                <path d="M0 0V-34" />
                <path d="M0 -34H22L15 -27L22 -20H0Z" className="hm-ascent__flag" />
                <text x={i === 2 ? -8 : 30} y={-22} textAnchor={i === 2 ? "end" : "start"}>
                  {String(i + 1).padStart(2, "0")} {camps[i]?.title.toUpperCase()}
                </text>
              </g>
            );
          })}
          <g ref={marker} className="hm-ascent__marker" transform={`translate(${at(1).x} ${at(1).y})`}>
            <circle r={13} className="hm-ascent__halo" />
            <circle r={5.5} />
            <text ref={read} x={-12} y={26} textAnchor="end">
              {fmt.format(Math.round(at(1).h / 10) * 10)} m
            </text>
          </g>
        </svg>
        <figcaption className="hm-fig">{figure}</figcaption>
      </figure>

      <p className="hm-rope">
        <span>{rope}</span>
      </p>

      <ol className="grid md:grid-cols-3" onPointerLeave={() => point(null)}>
        {camps.map((c, i) => (
          <li
            key={c.id}
            className="hm-camp"
            data-on={shown === i || undefined}
            onPointerEnter={(e) => e.pointerType === "mouse" && point(i)}
            onFocus={() => point(i)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) point(null);
            }}
          >
            <p className="type-kicker flex items-center gap-3 text-ink-3">
              <span aria-hidden="true" className="hm-camp__dot" />
              Stage {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className="hm-camp__name">{c.title}</h3>
            <p className="type-body text-ink-2">{c.line}</p>
            <dl className="mt-2 flex flex-col">
              <div className="hm-camp__row">
                <dt>{labels.use}</dt>
                <dd className="flex flex-wrap gap-1">
                  {c.products.map((p) => (
                    <AppLink key={p.href} href={p.href} className="hm-chip">
                      {p.name}
                    </AppLink>
                  ))}
                </dd>
              </div>
              <div className="hm-camp__row">
                <dt>{labels.need}</dt>
                <dd>{c.need}</dd>
              </div>
              <div className="hm-camp__row">
                <dt>{i === camps.length - 1 ? "From here" : labels.next}</dt>
                <dd>{c.next}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ol>
    </div>
  );
}
