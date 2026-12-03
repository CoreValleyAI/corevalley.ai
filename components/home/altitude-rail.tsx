"use client";

/**
 * The rail beside the home page on wide screens: one mark per section, the
 * one being read lit, each a link to its section. It appears once the hero
 * has gone by and leaves with the last section, so it never sits over the
 * valley or the footer. Hidden below 1280 px, where the page has no margin
 * to spare, and from assistive tech's point of view it is a small "on this
 * page" navigation.
 */
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

export function AltitudeRail({ items }: { items: readonly { id: string; label: string }[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const seen = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) seen.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0);
        // The section crossing the middle band of the screen is the one read.
        let best: string | null = null;
        let bestR = 0;
        for (const [id, r] of seen)
          if (r > bestR) {
            best = id;
            bestR = r;
          }
        setActive(best);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.01] },
    );
    for (const it of items) {
      const el = document.getElementById(it.id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label="On this page" className="hm-rail" data-on={active !== null || undefined}>
      <ol>
        {items.map((it, i) => (
          <li key={it.id}>
            <a
              href={`#${it.id}`}
              className={cn("hm-rail__item")}
              aria-current={active === it.id ? "location" : undefined}
            >
              <span aria-hidden="true" className="hm-rail__tick" />
              <span className="hm-rail__label">
                {String(i + 1).padStart(2, "0")} {it.label}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
