"use client";

/**
 * The closing field (home, Close): the valley's rim as rows of dots, one
 * row per line of latitude (lib/art/home-terrain.ts), like a relief seen
 * from the south. The ground rises under the pointer and lights, and
 * settles when it leaves. Still at rest and with reduced motion; a hand or
 * finger still lifts it (direct manipulation).
 */
import { useRef } from "react";
import { GRID, grid } from "@/lib/art/home-terrain";
import { damp } from "@/lib/motion/spring";
import { useField } from "./kit";

const ROWS = 22;

export function RidgeField({ className }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const s = useRef({ x: 0.5, y: 0.5, on: 0 });
  useField(
    canvas,
    (f, _t, dt) => {
      const { ctx, w, h, color } = f;
      const st = s.current;
      const want = f.pointer.inside ? 1 : 0;
      const on = f.reduced ? want : damp(st.on, want, 0.18, dt);
      const x = f.reduced ? f.pointer.x : damp(st.x, f.pointer.x, 0.07, dt);
      const y = f.reduced ? f.pointer.y : damp(st.y, f.pointer.y, 0.07, dt);
      const moving =
        Math.abs(on - want) > 0.003 || Math.abs(x - f.pointer.x) > 0.002 || Math.abs(y - f.pointer.y) > 0.002;
      st.on = on;
      st.x = x;
      st.y = y;
      ctx.clearRect(0, 0, w, h);
      const { h: heights } = grid();
      const cols = Math.min(GRID.cols, Math.max(40, Math.round(w / 13)));
      const amp = h * 0.46;
      const reach = Math.max(120, w * 0.14);
      for (let j = 0; j < ROWS; j++) {
        const v = j / (ROWS - 1);
        const row = Math.round(v * (GRID.rows - 1) * 0.62);
        const base = h * 0.36 + v * h * 0.62;
        const r = 0.9 + v * 1.0;
        for (let i = 0; i < cols; i++) {
          const u = i / (cols - 1);
          const hn = heights[row * GRID.cols + Math.round(u * (GRID.cols - 1))]! / 255;
          const px = u * w;
          let py = base - hn * amp * (0.45 + v * 0.55);
          const d = Math.hypot(px - x * w, (base - y * h) * 1.6);
          const near = on * Math.exp(-(d * d) / (reach * reach));
          py -= near * 34;
          ctx.globalAlpha = Math.min(1, 0.26 + hn * hn * 0.9 + near * 0.8);
          ctx.fillStyle = near > 0.12 ? color.hydro! : hn > 0.52 ? color.ink! : color["ink-3"]!;
          ctx.beginPath();
          ctx.arc(px, py, r * (1 + near * 0.9), 0, 6.2832);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      return moving;
    },
    { pointer: true },
  );
  return <canvas ref={canvas} aria-hidden="true" className={className} />;
}
