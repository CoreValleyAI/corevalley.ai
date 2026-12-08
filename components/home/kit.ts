"use client";

/**
 * Shared by the home page's drawings (components/home/*): a 2D canvas kept
 * the size of its box and drawn from the site's one clock only while it is
 * on screen and has something to change, the colours read from the tokens
 * where the canvas sits (so a section on inverted ground just works), and a
 * pointer that never has to be asked for per frame.
 */
import { useEffect, useRef, type RefObject } from "react";
import { onFrame, wake } from "@/lib/motion/clock";
import { subscribePrefs } from "@/lib/theme";

export interface Field {
  ctx: CanvasRenderingContext2D;
  /** CSS pixels. */
  w: number;
  h: number;
  dpr: number;
  /** Token values, by name without the dashes ("ink", "hydro", "glow-2"). */
  color: Record<string, string>;
  reduced: boolean;
  /** 0–1 inside the canvas; `inside` is false when the pointer is away. */
  pointer: { x: number; y: number; inside: boolean };
}

const TOKENS = ["bg", "ink", "ink-2", "ink-3", "ink-4", "hydro", "dot-off", "line", "line-strong", "glow-2", "warn"];

/**
 * Draw `draw` into the canvas. It is called with seconds since mount and the
 * frame's dt, and returns true to ask for another frame. `invalidate()`
 * (returned) asks for one from outside: a prop changed, a scroll moved.
 */
export function useField(
  ref: RefObject<HTMLCanvasElement | null>,
  draw: (f: Field, time: number, dt: number) => boolean,
  { maxDpr = 2, pointer = false }: { maxDpr?: number; pointer?: boolean } = {},
) {
  const drawRef = useRef(draw);
  const invalidateRef = useRef<() => void>(() => {});

  useEffect(() => {
    drawRef.current = draw;
  });

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const field: Field = {
      ctx,
      w: 1,
      h: 1,
      dpr: 1,
      color: {},
      reduced: document.documentElement.dataset.motion === "reduce",
      pointer: { x: 0.5, y: 0.5, inside: false },
    };
    let visible = false;
    let needs = true;
    const start = performance.now();

    const readColors = () => {
      const cs = getComputedStyle(canvas);
      for (const t of TOKENS) field.color[t] = cs.getPropertyValue(`--${t}`).trim() || "currentColor";
      field.reduced = document.documentElement.dataset.motion === "reduce";
    };
    const measure = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      field.w = Math.max(1, r.width);
      field.h = Math.max(1, r.height);
      field.dpr = dpr;
      const w = Math.round(field.w * dpr);
      const h = Math.round(field.h * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      invalidate();
    };
    const invalidate = () => {
      needs = true;
      if (visible) wake();
    };
    invalidateRef.current = invalidate;

    readColors();
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(canvas);
    const io = new IntersectionObserver(
      ([e]) => {
        visible = Boolean(e?.isIntersecting);
        if (visible) invalidate();
      },
      { rootMargin: "80px 0px" },
    );
    io.observe(canvas);
    const offPrefs = subscribePrefs(() => {
      // The tokens change a frame after the attribute does.
      requestAnimationFrame(() => {
        readColors();
        invalidate();
      });
    });

    const host = canvas.parentElement ?? canvas;
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      field.pointer.x = (e.clientX - r.left) / Math.max(1, r.width);
      field.pointer.y = (e.clientY - r.top) / Math.max(1, r.height);
      field.pointer.inside = true;
      invalidate();
    };
    const onLeave = () => {
      field.pointer.inside = false;
      invalidate();
    };
    if (pointer) {
      host.addEventListener("pointermove", onMove, { passive: true });
      host.addEventListener("pointerdown", onMove, { passive: true });
      host.addEventListener("pointerleave", onLeave, { passive: true });
      host.addEventListener("pointercancel", onLeave, { passive: true });
    }

    const off = onFrame((now, dt) => {
      if (!visible || !needs || document.hidden) return false;
      ctx.setTransform(field.dpr, 0, 0, field.dpr, 0, 0);
      needs = drawRef.current(field, (now - start) / 1000, dt);
      return needs;
    });

    return () => {
      off();
      ro.disconnect();
      io.disconnect();
      offPrefs();
      if (pointer) {
        host.removeEventListener("pointermove", onMove);
        host.removeEventListener("pointerdown", onMove);
        host.removeEventListener("pointerleave", onLeave);
        host.removeEventListener("pointercancel", onLeave);
      }
    };
  }, [ref, maxDpr, pointer]);

  return { invalidate: () => invalidateRef.current() };
}

/** True while the element is on screen (for loops that should rest). */
export function useOnScreen(ref: RefObject<HTMLElement | null>, onChange: (on: boolean) => void, margin = "0px") {
  const cb = useRef(onChange);
  useEffect(() => {
    cb.current = onChange;
  });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => cb.current(Boolean(e?.isIntersecting)), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin]);
}

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
