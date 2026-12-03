"use client";

/**
 * The one drawn figure of "The valley, in figures." (home, Infrastructure):
 * hydropower's share of Nepal's installed capacity as a hundred dots, with
 * water moving through the lit ones while the strip is on screen.
 */
import { useRef } from "react";
import { cn } from "@/lib/cn";
import { usePlay } from "@/lib/motion/hooks";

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
