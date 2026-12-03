"use client";

/**
 * "Why here, and not a cloud abroad." (home, Why CoreValley): one switch
 * and six rows. Flip it (click, drag the thumb, or the arrow keys) and
 * every row re-sets itself, the answer decoding into place the way a line
 * lands in a terminal (components/motion/decode.tsx). It rests on "Here".
 *
 * Both answers are in the page for assistive tech and for a browser with
 * no script: each row carries the other side in a visually hidden line.
 */
import { useRef, useState } from "react";
import { Decode } from "@/components/motion/decode";
import { cn } from "@/lib/cn";

export interface WhyRow {
  topic: string;
  abroad: string;
  here: string;
  note?: string;
}

export function HereAbroad({
  rows,
  labels,
}: {
  rows: WhyRow[];
  labels: { label: string; abroad: string; here: string };
}) {
  const [here, setHere] = useState(true);
  const track = useRef<HTMLButtonElement>(null);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);

  const fromPointer = (clientX: number) => {
    const r = track.current?.getBoundingClientRect();
    if (!r) return;
    setHere(clientX > r.left + r.width / 2);
  };

  return (
    <div className="hm-why" data-side={here ? "here" : "abroad"}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
        <p id="hm-why-label" className="type-kicker text-ink-3">
          {labels.label}
        </p>
        <button
          ref={track}
          type="button"
          role="switch"
          aria-checked={here}
          aria-labelledby="hm-why-label"
          className="hm-switch"
          onClick={() => {
            if (drag.current?.moved) return;
            setHere((h) => !h);
          }}
          onPointerDown={(e) => {
            drag.current = { x: e.clientX, moved: false };
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            const d = drag.current;
            if (!d || Math.abs(e.clientX - d.x) < 6) return;
            d.moved = true;
            fromPointer(e.clientX);
          }}
          onPointerUp={() => {
            // Let the click that follows see whether this was a drag.
            window.setTimeout(() => (drag.current = null), 0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") setHere(true);
            else if (e.key === "ArrowLeft") setHere(false);
          }}
        >
          <span aria-hidden="true" className="hm-switch__thumb" />
          <span aria-hidden="true" className="hm-switch__side" data-on={!here || undefined}>
            {labels.abroad}
          </span>
          <span aria-hidden="true" className="hm-switch__side" data-on={here || undefined}>
            {labels.here}
          </span>
          <span className="sr-only">{here ? labels.here : labels.abroad}</span>
        </button>
      </div>

      <ol className="mt-8 md:mt-10">
        {rows.map((row, i) => (
          <li key={row.topic} className="hm-why__row">
            <span aria-hidden="true" className="hm-why__n">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="hm-why__topic">{row.topic}</span>
            <span className="hm-why__value">
              <span className={cn("hm-why__answer")} aria-live="off">
                <Decode key={here ? "h" : "a"} text={here ? row.here : row.abroad} speed={14} spread={5} />
              </span>
              {row.note ? <span className="hm-why__note">{here ? row.note : " "}</span> : null}
              <span className="sr-only">
                {here ? `${labels.abroad}: ${row.abroad}` : `${labels.here}: ${row.here}`}
              </span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
