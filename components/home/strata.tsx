"use client";

/**
 * "One platform. Three elevations." (home, What we do): the real Kathmandu
 * Valley as a field of dots seen from the south (lib/art/home-terrain.ts),
 * its floor, slopes and ridgeline in three tones — the valley floor is
 * Scale, its slopes are Build and the ridgeline is Run. The same three
 * layers are listed beside it with their products; pointing at one, or
 * tabbing into it, brings its band forward.
 *
 * A still picture. The whole valley is drawn once and the section scrolls
 * like any other: nothing holds the page and nothing follows the scroll or
 * the pointer (owner, Dec 2026: the scroll-lit stage was intrusive and made
 * scrolling stutter). Every layer and product link is in the page from the
 * server, readable before the canvas draws.
 */
import { useRef, useState } from "react";
import { AppLink } from "@/components/system/app-link";
import { GRID, grid } from "@/lib/art/home-terrain";
import { damp } from "@/lib/motion/spring";
import { clamp, useField } from "./kit";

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
      dots.push({
        u: i / (GRID.cols - 1),
        v: j / (GRID.rows - 1),
        hn: clamp((m - 1200) / (GRID.max - 1200)),
        band,
        river: r[j * GRID.cols + i]! / 255,
      });
    }
  return dots;
}

export function Strata({ layers, figure }: { layers: Layer[]; figure: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const dots = useRef<Dot[] | null>(null);
  /** The layer being pointed at or tabbed into. */
  const [active, setActive] = useState<LayerId | null>(null);
  const activeRef = useRef<LayerId | null>(null);
  const focus = useRef([1, 1, 1]);

  const { invalidate } = useField(canvas, (f, _t, dt) => {
    if (!dots.current) dots.current = buildDots();
    const { ctx, w, h, color } = f;
    ctx.clearRect(0, 0, w, h);

    // How bright each band stands: the active one full, the others back.
    let moving = false;
    for (let b = 0; b < 3; b++) {
      const want = activeRef.current === null || ORDER[b] === activeRef.current ? 1 : 0.34;
      const next = f.reduced ? want : damp(focus.current[b]!, want, 0.1, dt);
      if (Math.abs(next - want) > 0.002) moving = true;
      focus.current[b] = next;
    }

    // The view: from the south, looking down the valley, the north narrower.
    const padX = w * 0.04;
    const fieldW = w - padX * 2;
    const lift = Math.min(h * 0.34, fieldW * 0.2);
    const top = lift + h * 0.06;
    const depth = h - top - h * 0.08;
    const size = Math.max(0.85, Math.min(1.9, fieldW / 430));
    const tones = [color[TONE.scale]!, color[TONE.build]!, color[TONE.run]!];
    const water = color["glow-2"]!;

    for (const d of dots.current) {
      const far = 1 - d.v;
      const x = w / 2 + (d.u - 0.5) * fieldW * (1 - far * 0.26);
      const y = top + Math.pow(d.v, 1.18) * depth - d.hn * lift;
      const isRiver = d.band === 0 && d.river > 0.42;
      ctx.globalAlpha = clamp((0.5 + d.hn * 0.5 + (isRiver ? 0.3 : 0)) * focus.current[d.band]!);
      ctx.fillStyle = isRiver ? water : tones[d.band]!;
      ctx.beginPath();
      ctx.arc(x, y, size * (0.7 + d.v * 0.55), 0, 6.2832);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    return moving;
  });

  const point = (id: LayerId | null) => {
    activeRef.current = id;
    setActive(id);
    invalidate();
  };

  return (
    <div className="hm-strata">
      <div className="hm-strata__stage">
        <div className="container-page grid h-full items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <ol className="hm-layers order-2 flex flex-col lg:order-1" onPointerLeave={() => point(null)}>
            {layers.map((l, i) => (
              <li
                key={l.id}
                data-layer={l.id}
                data-active={active === l.id ? "" : undefined}
                data-dim={active !== null && active !== l.id ? "" : undefined}
                className="hm-layer"
                onPointerEnter={(e) => e.pointerType === "mouse" && point(l.id)}
                onFocus={() => point(l.id)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node)) point(null);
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
              </li>
            ))}
          </ol>

          <figure className="order-1 flex min-w-0 flex-col gap-3 lg:order-2">
            <div className="hm-strata__canvas relative">
              <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full" />
            </div>
            <figcaption className="hm-fig">{figure}</figcaption>
          </figure>
        </div>
      </div>
    </div>
  );
}
