"use client";

/**
 * "One platform. Three elevations." (home, What we do): the real Kathmandu
 * Valley as a field of dots seen from the south (lib/art/home-terrain.ts),
 * lit from the floor up as the section scrolls by — the valley floor is
 * Scale, its slopes are Build and the ridgeline is Run. The same three
 * layers are listed beside it with their products; pointing at one lights
 * its band, and the terrain leans a little toward the pointer.
 *
 * Complete at rest: every layer and every product link is in the page from
 * the server, readable before the canvas draws. On a wide screen the scene
 * holds while the bands light (a short sticky stage). Where that screen is
 * also short (a laptop, or a zoomed-in window) the three layers would not
 * fit beside the valley, so each one opens as its band lights and the
 * others keep to their names. Elsewhere, and with reduced motion, the whole
 * valley is lit and only pointing changes it.
 */
import { useEffect, useRef, useState } from "react";
import { AppLink } from "@/components/system/app-link";
import { GRID, grid } from "@/lib/art/home-terrain";
import { cn } from "@/lib/cn";
import { trackScroll, segment } from "@/lib/motion/scroll";
import { damp } from "@/lib/motion/spring";
import { clamp, mix, useField } from "./kit";

export type LayerId = "run" | "build" | "scale";

export interface Layer {
  id: LayerId;
  name: string;
  band: string;
  who: string;
  line: string;
  products: { name: string; href: string }[];
}

/** Metres: below FLOOR is the valley floor, above RIDGE the ridgeline. */
const FLOOR = 1430;
const RIDGE = 1900;
const ORDER: LayerId[] = ["scale", "build", "run"];
const TONE: Record<LayerId, string> = { scale: "hydro", build: "glow-2", run: "ink" };

interface Dot {
  u: number;
  v: number;
  hn: number;
  band: 0 | 1 | 2;
  /** 0–1 within its band, low to high: the order it lights in. */
  rank: number;
  river: number;
}

function buildDots(): Dot[] {
  const { h, r } = grid();
  const span = GRID.max - GRID.min;
  const dots: Dot[] = [];
  for (let j = 0; j < GRID.rows; j++)
    for (let i = 0; i < GRID.cols; i++) {
      const m = GRID.min + (h[j * GRID.cols + i]! / 255) * span;
      const band = m < FLOOR ? 0 : m < RIDGE ? 1 : 2;
      const rank =
        band === 0
          ? clamp((m - 1250) / (FLOOR - 1250))
          : band === 1
            ? (m - FLOOR) / (RIDGE - FLOOR)
            : clamp((m - RIDGE) / (GRID.max - RIDGE));
      dots.push({
        u: i / (GRID.cols - 1),
        v: j / (GRID.rows - 1),
        hn: clamp((m - 1200) / (GRID.max - 1200)),
        band,
        rank,
        river: r[j * GRID.cols + i]! / 255,
      });
    }
  return dots;
}

export function Strata({ layers, figure }: { layers: Layer[]; figure: string }) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const dots = useRef<Dot[] | null>(null);
  /** The layer the scroll has reached, and the one being pointed at. */
  const [reached, setReached] = useState<LayerId | null>(null);
  const [pointed, setPointed] = useState<LayerId | null>(null);
  const [focused, setFocused] = useState<LayerId | null>(null);
  const state = useRef({ progress: 1, lit: [1, 1, 1], focus: [1, 1, 1], px: 0, py: 0, pinned: false });
  const pointedRef = useRef<LayerId | null>(null);
  const reachedRef = useRef<LayerId | null>(null);

  const { invalidate } = useField(
    canvas,
    (f, _t, dt) => {
      const s = state.current;
      if (!dots.current) dots.current = buildDots();
      const { ctx, w, h, color } = f;
      ctx.clearRect(0, 0, w, h);

      // Where each band stands: how much of it is lit, and how bright.
      const p = s.progress;
      const want = s.pinned ? [segment(p, 0.04, 0.3), segment(p, 0.36, 0.62), segment(p, 0.68, 0.94)] : [1, 1, 1];
      const active = pointedRef.current ?? reachedRef.current;
      let moving = false;
      for (let b = 0; b < 3; b++) {
        const focusWant = active === null ? 1 : ORDER[b] === active ? 1 : 0.34;
        const nl = f.reduced ? want[b]! : damp(s.lit[b]!, want[b]!, 0.09, dt);
        const nf = f.reduced ? focusWant : damp(s.focus[b]!, focusWant, 0.1, dt);
        if (Math.abs(nl - want[b]!) > 0.002 || Math.abs(nf - focusWant) > 0.002) moving = true;
        s.lit[b] = nl;
        s.focus[b] = nf;
      }
      const tx = f.pointer.inside ? f.pointer.x - 0.5 : 0;
      const ty = f.pointer.inside ? f.pointer.y - 0.5 : 0;
      const nx = f.reduced ? tx : damp(s.px, tx, 0.12, dt);
      const ny = f.reduced ? ty : damp(s.py, ty, 0.12, dt);
      if (Math.abs(nx - tx) > 0.002 || Math.abs(ny - ty) > 0.002) moving = true;
      s.px = nx;
      s.py = ny;

      // The view: from the south, looking down the valley, the north narrower.
      const padX = w * 0.04;
      const fieldW = w - padX * 2;
      const lift = Math.min(h * 0.34, fieldW * 0.2);
      const top = lift + h * 0.06;
      const depth = h - top - h * 0.08;
      const size = Math.max(0.85, Math.min(1.9, fieldW / 430));
      const tones = [color[TONE.scale]!, color[TONE.build]!, color[TONE.run]!];
      const off = color["dot-off"]!;
      const water = color["glow-2"]!;

      for (const d of dots.current) {
        const far = 1 - d.v;
        const x = w / 2 + (d.u - 0.5) * fieldW * (1 - far * 0.26) + nx * 26 * (d.hn - 0.25);
        const y = top + Math.pow(d.v, 1.18) * depth - d.hn * lift * (1 + ny * -0.25);
        const lit = s.lit[d.band]!;
        // The lit edge climbs through the band, low ground first.
        const edge = lit * 1.12 - d.rank;
        const on = clamp(edge / 0.12);
        const front = on > 0 && on < 1 ? 1 : 0;
        const r = size * (0.7 + d.v * 0.55) * (1 + front * 0.7);
        if (on <= 0) {
          ctx.globalAlpha = 0.42;
          ctx.fillStyle = off;
        } else {
          const isRiver = d.band === 0 && d.river > 0.42;
          ctx.globalAlpha = clamp(
            mix(0.42, 0.5 + d.hn * 0.5 + (isRiver ? 0.3 : 0), on) * s.focus[d.band]! + front * 0.3,
          );
          ctx.fillStyle = isRiver ? water : tones[d.band]!;
        }
        ctx.beginPath();
        ctx.arc(x, y, r, 0, 6.2832);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      return moving;
    },
    { pointer: true },
  );

  // Scroll: the bands light one after another while the stage holds.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    // Keep in step with the media queries in app/styles/home.css.
    const mq = window.matchMedia("(min-width: 64rem) and (min-height: 38rem)");
    const short = window.matchMedia("(max-height: 45.99rem)");
    let offScroll: (() => void) | null = null;
    const apply = () => {
      offScroll?.();
      offScroll = null;
      const reduced = document.documentElement.dataset.motion === "reduce";
      const pinned = mq.matches && !reduced;
      state.current.pinned = pinned;
      el.dataset.pinned = pinned ? "" : "off";
      if (pinned && short.matches) el.dataset.compact = "";
      else delete el.dataset.compact;
      if (!pinned) {
        state.current.progress = 1;
        reachedRef.current = null;
        setReached(null);
        invalidate();
        return;
      }
      offScroll = trackScroll(
        el,
        "pin",
        (p) => {
          state.current.progress = p;
          const next: LayerId = p < 0.34 ? "scale" : p < 0.66 ? "build" : "run";
          if (next !== reachedRef.current) {
            reachedRef.current = next;
            setReached(next);
          }
          invalidate();
        },
        0.1,
      );
    };
    apply();
    mq.addEventListener("change", apply);
    short.addEventListener("change", apply);
    return () => {
      mq.removeEventListener("change", apply);
      short.removeEventListener("change", apply);
      offScroll?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const point = (id: LayerId | null) => {
    pointedRef.current = id;
    setPointed(id);
    invalidate();
  };
  const active = pointed ?? reached;
  // On a short screen one layer is open at a time: the one the scroll has
  // reached, or the one the keyboard is in. Pointing lights a band without
  // opening its layer, so nothing moves under the pointer.
  const open = focused ?? reached;

  return (
    <div ref={root} className="hm-strata">
      <div className="hm-strata__stage">
        <div className="container-page grid h-full items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <ol className="hm-layers order-2 flex flex-col lg:order-1" onPointerLeave={() => point(null)}>
            {layers.map((l, i) => (
              <li
                key={l.id}
                data-layer={l.id}
                data-active={active === l.id ? "" : undefined}
                data-dim={active !== null && active !== l.id ? "" : undefined}
                data-open={open === l.id ? "" : undefined}
                className="hm-layer"
                onPointerEnter={(e) => e.pointerType === "mouse" && point(l.id)}
                onFocus={() => {
                  setFocused(l.id);
                  point(l.id);
                }}
                onBlur={(e) => {
                  if (e.currentTarget.contains(e.relatedTarget as Node)) return;
                  setFocused(null);
                  point(null);
                }}
              >
                <p className="type-kicker flex items-center gap-3 text-ink-3">
                  <span className="hm-layer__n">0{layers.length - i}</span>
                  <span>{l.band}</span>
                </p>
                <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h3 className="hm-layer__name">{l.name}</h3>
                  <p className="type-small text-ink-2">{l.who}</p>
                </div>
                <div className="hm-layer__more">
                  <div>
                    <p className="type-body mt-2 max-w-[34rem] text-ink-2">{l.line}</p>
                    <ul className="mt-3 flex flex-wrap gap-x-1 gap-y-1">
                      {l.products.map((p) => (
                        <li key={p.href}>
                          <AppLink href={p.href} className="hm-chip">
                            {p.name}
                          </AppLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <figure className="order-1 flex min-w-0 flex-col gap-3 lg:order-2">
            <div className={cn("hm-strata__canvas relative")}>
              <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full" />
            </div>
            <figcaption className="hm-fig">{figure}</figcaption>
          </figure>
        </div>
      </div>
    </div>
  );
}
