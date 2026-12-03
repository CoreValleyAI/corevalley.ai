"use client";

/**
 * "What the valley is for." (home, Use cases): a horizontal track of field
 * notes, one per illustrative workload, each with the picture of its
 * outcome (components/use-cases/vignettes.tsx). The track is a native
 * scroller, so a swipe or a trackpad moves it with the platform's own
 * momentum; a mouse can also take hold of it and drag, the arrow keys step
 * through it, and the ridge under it (a real ridgeline of the valley,
 * lib/art/home-terrain.ts) is a scrubber: grab the marker and walk it.
 *
 * Nothing advances by itself and the page's own scroll is never taken over.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { AppLink } from "@/components/system/app-link";
import { Arrow } from "@/components/system/button";
import { DotText } from "@/components/system/dot-text";
import { variantFor, Vignette } from "@/components/use-cases/vignettes";
import type { Art } from "@/copy/en/use-cases";
import { RIDGES } from "@/lib/art/home-terrain";
import { cn } from "@/lib/cn";

export interface CaseNote {
  slug: string;
  sector: string;
  title: string;
  problem: string;
  source?: string;
  does: string;
  why: string;
  runs: { name: string; href: string }[];
  art: Art;
}

const RIDGE = RIDGES[1];
const R_MIN = Math.min(...RIDGE);
const R_MAX = Math.max(...RIDGE);
const ridgeY = (t: number) => {
  const x = Math.min(RIDGE.length - 1, Math.max(0, t * (RIDGE.length - 1)));
  const i = Math.min(RIDGE.length - 2, Math.floor(x));
  const h = RIDGE[i]! + (RIDGE[i + 1]! - RIDGE[i]!) * (x - i);
  return 52 - ((h - R_MIN) / (R_MAX - R_MIN)) * 44;
};
const RIDGE_PATH = RIDGE.map(
  (_, i) =>
    `${i ? "L" : "M"}${((i / (RIDGE.length - 1)) * 1000).toFixed(1)} ${ridgeY(i / (RIDGE.length - 1)).toFixed(1)}`,
).join("");

export function CaseTrack({
  cases,
  labels,
  hint,
}: {
  cases: CaseNote[];
  labels: { problem: string; does: string; why: string; runs: string };
  hint: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const drag = useRef<{ x: number; left: number; moved: number; last: number; v: number } | null>(null);
  const scrub = useRef<HTMLDivElement>(null);

  const panels = () => Array.from(track.current?.querySelectorAll<HTMLElement>(":scope > .hm-note") ?? []);
  const go = useCallback((i: number) => {
    const t = track.current;
    const list = Array.from(t?.querySelectorAll<HTMLElement>(":scope > .hm-note") ?? []);
    const card = list[Math.min(list.length - 1, Math.max(0, i))];
    if (!t || !card) return;
    const pad = parseFloat(getComputedStyle(t).scrollPaddingLeft) || 0;
    const reduce = document.documentElement.dataset.motion === "reduce";
    t.scrollTo({ left: card.offsetLeft - pad, behavior: reduce ? "auto" : "smooth" });
  }, []);

  useEffect(() => {
    const t = track.current;
    if (!t) return;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const max = Math.max(1, t.scrollWidth - t.clientWidth);
      setProgress(Math.min(1, Math.max(0, t.scrollLeft / max)));
      const pad = parseFloat(getComputedStyle(t).scrollPaddingLeft) || 0;
      const line = t.scrollLeft + pad;
      let best = 0;
      let bestD = Infinity;
      panels().forEach((c, i) => {
        const d = Math.abs(c.offsetLeft - line);
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      });
      // At the very end the last panel is the one being read.
      setActive(t.scrollLeft >= max - 2 ? panels().length - 1 : best);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    t.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      t.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);

  const scrubTo = (clientX: number) => {
    const t = track.current;
    const r = scrub.current?.getBoundingClientRect();
    if (!t || !r) return;
    const p = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    t.scrollLeft = p * (t.scrollWidth - t.clientWidth);
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Use cases"
      className="flex flex-col gap-8"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          go(active + 1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          go(active - 1);
        }
      }}
    >
      <div
        ref={track}
        className="hm-track"
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse" || e.button !== 0) return;
          drag.current = { x: e.clientX, left: track.current!.scrollLeft, moved: 0, last: e.clientX, v: 0 };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          const t = track.current;
          if (!d || !t) return;
          const dx = e.clientX - d.x;
          d.moved = Math.max(d.moved, Math.abs(dx));
          if (d.moved > 6) {
            t.dataset.drag = "";
            t.setPointerCapture(e.pointerId);
            t.scrollLeft = d.left - dx;
            d.v = e.clientX - d.last;
            d.last = e.clientX;
          }
        }}
        onPointerUp={() => {
          const d = drag.current;
          const t = track.current;
          drag.current = null;
          if (!d || !t || d.moved <= 6) return;
          // Let the click that ends a drag pass by, then give the throw.
          window.setTimeout(() => delete t.dataset.drag, 0);
          const reduce = document.documentElement.dataset.motion === "reduce";
          t.scrollTo({ left: t.scrollLeft - d.v * 14, behavior: reduce ? "auto" : "smooth" });
        }}
        onPointerCancel={() => {
          drag.current = null;
          if (track.current) delete track.current.dataset.drag;
        }}
        onClickCapture={(e) => {
          if (track.current?.dataset.drag !== undefined) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
      >
        {cases.map((c, i) => (
          <div
            key={c.slug}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${cases.length}: ${c.title}`}
            className={cn("hm-note", i % 2 === 1 && "hm-note--flip")}
          >
            <div className="hm-note__text">
              <div className="flex items-end justify-between gap-6">
                <DotText text={String(i + 1).padStart(2, "0")} className="h-12 text-ink md:h-14" />
                <p className="type-kicker text-ink-3">{c.sector}</p>
              </div>
              <h3 className="type-title-2 mt-6 text-balance text-ink">
                <AppLink href={`/use-cases#${c.slug}`} className="hm-note__link" draggable={false}>
                  {c.title}
                </AppLink>
              </h3>
              <dl className="mt-6 flex flex-col">
                <div className="hm-note__row">
                  <dt>{labels.problem}</dt>
                  <dd>
                    {c.problem}
                    {c.source ? <span className="hm-note__source"> {c.source}</span> : null}
                  </dd>
                </div>
                <div className="hm-note__row">
                  <dt>{labels.does}</dt>
                  <dd>{c.does}</dd>
                </div>
                <div className="hm-note__row">
                  <dt>{labels.why}</dt>
                  <dd>{c.why}</dd>
                </div>
                <div className="hm-note__row">
                  <dt>{labels.runs}</dt>
                  <dd className="flex flex-wrap gap-1">
                    {c.runs.map((r) => (
                      <AppLink key={r.href} href={r.href} className="hm-chip" draggable={false}>
                        {r.name}
                      </AppLink>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
            <Vignette art={c.art} variant={variantFor(c.slug)} className="hm-note__art" />
          </div>
        ))}
      </div>

      <div className="container-page flex flex-col gap-4 md:flex-row md:items-center md:gap-8">
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="hm-tool hm-tool--icon"
            aria-label="Previous"
            onClick={() => go(active - 1)}
            disabled={active === 0}
          >
            <Arrow className="rotate-180" />
          </button>
          <button
            type="button"
            className="hm-tool hm-tool--icon"
            aria-label="Next"
            onClick={() => go(active + 1)}
            disabled={active === cases.length - 1}
          >
            <Arrow />
          </button>
          <p className="hm-fig ml-3 tabular-nums" aria-hidden="true">
            {String(active + 1).padStart(2, "0")} / {String(cases.length).padStart(2, "0")}
          </p>
        </div>

        <div
          ref={scrub}
          role="slider"
          tabIndex={0}
          aria-label="Position in the use cases"
          aria-valuemin={1}
          aria-valuemax={cases.length}
          aria-valuenow={active + 1}
          aria-valuetext={cases[active]?.title}
          className="hm-scrub"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            e.currentTarget.dataset.drag = "";
            scrubTo(e.clientX);
          }}
          onPointerMove={(e) => {
            if (e.currentTarget.dataset.drag !== undefined) scrubTo(e.clientX);
          }}
          onPointerUp={(e) => delete e.currentTarget.dataset.drag}
          onPointerCancel={(e) => delete e.currentTarget.dataset.drag}
          onKeyDown={(e) => {
            if (e.key === "Home") {
              e.preventDefault();
              go(0);
            } else if (e.key === "End") {
              e.preventDefault();
              go(cases.length - 1);
            }
          }}
        >
          <svg viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">
            <path d={RIDGE_PATH} className="hm-scrub__ridge" />
            <path
              d={RIDGE_PATH}
              className="hm-scrub__walked"
              style={{ clipPath: `inset(0 ${(1 - progress) * 100}% 0 0)` }}
            />
          </svg>
          <span
            aria-hidden="true"
            className="hm-scrub__thumb"
            style={{ left: `${progress * 100}%`, top: `${(ridgeY(progress) / 60) * 100}%` }}
          />
        </div>
        <p className="hm-fig shrink-0 max-md:hidden">{hint}</p>
        <p
          className="sr-only"
          aria-live="polite"
        >{`${active + 1} of ${cases.length}: ${cases[active]?.title ?? ""}`}</p>
      </div>
    </div>
  );
}
