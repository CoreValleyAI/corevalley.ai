"use client";

/**
 * "What the valley is for." (home, Use cases): a horizontal track of plain
 * cards, one per illustrative workload. The track is a native scroller, so
 * a swipe or a trackpad moves it with the platform's own momentum; a mouse
 * can also take hold of it and drag, the arrow keys step through it, and a
 * thin line under it shows how far along it is. Each card carries its
 * story's picture (components/use-cases/vignettes.tsx), which moves only
 * while it is on screen, and opens the story's own page (/use-cases/[slug]).
 *
 * Nothing advances by itself and the page's own scroll is never taken over.
 */
import { useEffect, useRef, useState } from "react";
import { AppLink } from "@/components/system/app-link";
import { Arrow } from "@/components/system/button";
import { DotText } from "@/components/system/dot-text";
import { Vignette } from "@/components/use-cases/vignettes";
import type { Art } from "@/copy/en/use-cases";

export interface CaseNote {
  slug: string;
  art: Art;
  variant?: string;
  sector: string;
  title: string;
  line: string;
  runs: { name: string; href: string }[];
}

/**
 * Where the track rests with each card at the leading edge, in scroll
 * pixels. The first card sits at the track's own inset, so measuring from
 * it leaves that inset out; the last few are held to the end of the track.
 */
function stops(t: HTMLElement): number[] {
  const cards = Array.from(t.querySelectorAll<HTMLElement>(":scope > .hm-note"));
  const lead = cards[0]?.offsetLeft ?? 0;
  const max = Math.max(0, t.scrollWidth - t.clientWidth);
  return cards.map((c) => Math.min(max, c.offsetLeft - lead));
}

export function CaseTrack({ cases, labels, hint }: { cases: CaseNote[]; labels: { runs: string }; hint: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [ends, setEnds] = useState({ start: true, end: false });
  const drag = useRef<{ x: number; left: number; moved: number; last: number; v: number } | null>(null);

  const glide = (left: number) => {
    const reduce = document.documentElement.dataset.motion === "reduce";
    track.current?.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
  };
  const go = (i: number) => {
    const list = track.current ? stops(track.current) : [];
    const left = list[Math.min(list.length - 1, Math.max(0, i))];
    if (left !== undefined) glide(left);
  };
  /**
   * One card along, from where the track is now. Several cards show at once,
   * so the last few can never reach the leading edge: stepping by position,
   * not by the card being counted, is what lets Previous leave the end.
   */
  const step = (dir: 1 | -1) => {
    const t = track.current;
    if (!t) return;
    const list = stops(t);
    const here = t.scrollLeft;
    const left = dir > 0 ? list.find((s) => s > here + 2) : list.findLast((s) => s < here - 2);
    if (left !== undefined) glide(left);
  };

  useEffect(() => {
    const t = track.current;
    if (!t) return;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const max = Math.max(1, t.scrollWidth - t.clientWidth);
      setProgress(Math.min(1, Math.max(0, t.scrollLeft / max)));
      const start = t.scrollLeft <= 2;
      const end = t.scrollLeft >= max - 2;
      setEnds((e) => (e.start === start && e.end === end ? e : { start, end }));
      const list = stops(t);
      let best = 0;
      let bestD = Infinity;
      list.forEach((left, i) => {
        const d = Math.abs(left - t.scrollLeft);
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      });
      // At the very end the last panel is the one being read.
      setActive(end ? list.length - 1 : best);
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

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Use cases"
      className="flex flex-col gap-8 md:gap-10"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          step(1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          step(-1);
        } else if (e.key === "Home") {
          e.preventDefault();
          go(0);
        } else if (e.key === "End") {
          e.preventDefault();
          go(cases.length - 1);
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
            className="hm-note"
          >
            <div className="flex items-start justify-between gap-6">
              <DotText text={String(i + 1).padStart(2, "0")} className="hm-note__n h-7" />
              <p className="type-kicker text-right text-ink-3">{c.sector}</p>
            </div>
            <Vignette art={c.art} variant={c.variant} className="hm-note__art" />
            <h3 className="type-title-3 mt-6 text-balance text-ink">
              <AppLink href={`/use-cases/${c.slug}`} className="hm-note__link" draggable={false}>
                {c.title}
              </AppLink>
            </h3>
            <p className="type-small mt-3 mb-8 text-ink-2">{c.line}</p>
            <div className="hm-note__runs">
              <p className="type-kicker text-ink-3">{labels.runs}</p>
              <div className="flex flex-wrap gap-1">
                {c.runs.map((r) => (
                  <AppLink key={r.href} href={r.href} className="hm-chip" draggable={false}>
                    {r.name}
                  </AppLink>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="container-page flex flex-col gap-4 md:flex-row md:items-center md:gap-8">
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="hm-tool hm-tool--icon"
            aria-label="Previous"
            onClick={() => step(-1)}
            disabled={ends.start}
          >
            <Arrow className="rotate-180" />
          </button>
          <button
            type="button"
            className="hm-tool hm-tool--icon"
            aria-label="Next"
            onClick={() => step(1)}
            disabled={ends.end}
          >
            <Arrow />
          </button>
          <p className="hm-fig ml-3 tabular-nums" aria-hidden="true">
            {String(active + 1).padStart(2, "0")} / {String(cases.length).padStart(2, "0")}
          </p>
        </div>

        <div aria-hidden="true" className="hm-progress">
          <span style={{ scale: `${Math.max(0.04, progress)} 1` }} />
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
