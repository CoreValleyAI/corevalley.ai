"use client";

/**
 * "Your workload data does not leave Nepal." (home, Security and data): a
 * survey map of the real Kathmandu Valley (contours every 100 m,
 * lib/art/valley.ts) with a line drawn round it. Workload data sits inside
 * the line as five markers; pick one up and try to carry it out, and it is
 * held at the line and springs home. The account services that do run
 * outside Nepal are drawn outside, in amber, joined to the account across
 * the line: the honest half of the picture (copy/en/trust.ts).
 *
 * The pointer reads the ground under it (height and position, from
 * lib/art/home-terrain.ts). The six commitments are listed beside the map;
 * pointing at or focusing one lights the part of the drawing it is about.
 * Markers are illustrative: nothing here is a location of ours.
 */
import { useEffect, useRef, useState } from "react";
import type { TrustId } from "@/copy/en/home";
import { BOUNDS, heightAt, PLACES } from "@/lib/art/home-terrain";
import { valleyArt } from "@/lib/art/valley";
import type { ContourArt } from "@/lib/art/contours";
import { cn } from "@/lib/cn";
import { onFrame } from "@/lib/motion/clock";
import { Spring, SPRINGS } from "@/lib/motion/spring";

const W = 640;
const H = 545;
/** The line: an ellipse round the valley, leaving the east edge outside. */
const RING = { cx: 262, cy: 274, rx: 236, ry: 232 };
const ACCOUNT = { x: 420, y: 274 };
const OUTSIDE = [
  { x: 584, y: 150 },
  { x: 596, y: 274 },
  { x: 584, y: 398 },
];
const HOMES = [
  { x: 128, y: 196 },
  { x: 286, y: 110 },
  { x: 150, y: 372 },
  { x: 318, y: 404 },
  { x: 232, y: 262 },
];
/** Which part of the drawing each commitment is about. */
const PART: Record<TrustId, "ring" | "tokens" | "account"> = {
  residency: "ring",
  incident: "ring",
  isolation: "tokens",
  access: "tokens",
  training: "tokens",
  account: "account",
};

const fmt = new Intl.NumberFormat("en-GB");

export function TrustBoard({
  items,
  copy,
}: {
  items: { id: TrustId; title: string; body: string }[];
  copy: {
    figure: string;
    inside: string;
    outside: string;
    workload: { title: string; items: readonly string[]; held: string; hint: string };
    account: { title: string; items: readonly string[] };
  };
}) {
  const [art, setArt] = useState<ContourArt | null>(null);
  const [focus, setFocus] = useState<TrustId | null>(null);
  const [held, setHeld] = useState(false);
  const [probe, setProbe] = useState<{ x: number; y: number } | null>(null);
  const map = useRef<HTMLDivElement>(null);
  const tokens = useRef<(HTMLButtonElement | null)[]>([]);
  const springs = useRef(HOMES.map((h) => ({ x: new Spring(h.x, SPRINGS.throw), y: new Spring(h.y, SPRINGS.throw) })));
  const dragging = useRef<number | null>(null);
  const heldTimer = useRef(0);

  // The contours: fetched once, when the map is near the screen.
  useEffect(() => {
    const el = map.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        io.disconnect();
        valleyArt()
          .then(setArt)
          .catch(() => {});
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const place = (i: number) => {
    const el = tokens.current[i];
    const s = springs.current[i]!;
    if (el) {
      el.style.left = `${(s.x.value / W) * 100}%`;
      el.style.top = `${(s.y.value / H) * 100}%`;
    }
  };

  // Springs run only while a marker is away from home.
  const run = () =>
    onFrame((_, dt) => {
      let more = false;
      springs.current.forEach((s, i) => {
        if (dragging.current === i) return;
        s.x.step(dt);
        s.y.step(dt);
        place(i);
        if (!s.x.settled || !s.y.settled) more = true;
      });
      return more;
    });
  const offRun = useRef<(() => void) | null>(null);
  const kick = () => {
    offRun.current?.();
    offRun.current = run();
  };
  useEffect(() => () => offRun.current?.(), []);

  const flag = () => {
    setHeld(true);
    window.clearTimeout(heldTimer.current);
    heldTimer.current = window.setTimeout(() => setHeld(false), 1600);
  };

  /** Hold a point inside the line; true when it had to be pulled back. */
  const contain = (x: number, y: number) => {
    const dx = (x - RING.cx) / RING.rx;
    const dy = (y - RING.cy) / RING.ry;
    const d = Math.hypot(dx, dy);
    const limit = 0.93;
    if (d <= limit) return { x, y, blocked: false };
    // A little give past the line, then it holds.
    const over = Math.min(0.5, d - limit);
    const k = (limit + over * 0.16) / d;
    return { x: RING.cx + dx * k * RING.rx, y: RING.cy + dy * k * RING.ry, blocked: true };
  };

  const toMap = (clientX: number, clientY: number) => {
    const r = map.current!.getBoundingClientRect();
    return { x: ((clientX - r.left) / r.width) * W, y: ((clientY - r.top) / r.height) * H };
  };

  const part = focus ? PART[focus] : null;
  const probeText = probe
    ? `${fmt.format(Math.round(heightAt(probe.x / W, probe.y / H) / 10) * 10)} m · ${(BOUNDS.north - (probe.y / H) * (BOUNDS.north - BOUNDS.south)).toFixed(2)}°N ${(BOUNDS.west + (probe.x / W) * (BOUNDS.east - BOUNDS.west)).toFixed(2)}°E`
    : null;

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
      <figure className="flex min-w-0 flex-col gap-3">
        <div
          ref={map}
          className="hm-map"
          data-part={part ?? undefined}
          data-held={held || undefined}
          onPointerMove={(e) => {
            if (dragging.current !== null || e.pointerType === "touch") return;
            setProbe(toMap(e.clientX, e.clientY));
          }}
          onPointerLeave={() => setProbe(null)}
        >
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full" aria-hidden="true">
            <defs>
              <clipPath id="hm-inside">
                <ellipse cx={RING.cx} cy={RING.cy} rx={RING.rx} ry={RING.ry} />
              </clipPath>
            </defs>
            {art ? (
              <>
                <g className="hm-map__land hm-map__land--out">
                  {art.levels.map((l, i) => (
                    <path key={i} d={l.d} />
                  ))}
                </g>
                <g className="hm-map__land" clipPath="url(#hm-inside)">
                  {art.levels.map((l, i) => (
                    <path
                      key={i}
                      d={l.d}
                      data-index={i % 5 === 1 || undefined}
                      data-accent={i === art.accent || undefined}
                    />
                  ))}
                </g>
              </>
            ) : null}
            {/* Account services: joined to the account across the line. */}
            <g className="hm-map__account">
              {OUTSIDE.map((o, i) => (
                <path key={i} d={`M${ACCOUNT.x} ${ACCOUNT.y}L${o.x} ${o.y}`} />
              ))}
              <circle cx={ACCOUNT.x} cy={ACCOUNT.y} r={5} />
            </g>
            <ellipse cx={RING.cx} cy={RING.cy} rx={RING.rx} ry={RING.ry} className="hm-map__ring" />
            {PLACES.map((p) => (
              <g key={p.name} className="hm-map__place" transform={`translate(${p.x * W} ${p.y * H})`}>
                <rect x={-2.5} y={-2.5} width={5} height={5} />
                <text x={9} y={4}>
                  {p.name}
                </text>
              </g>
            ))}
            {probe ? (
              <g className="hm-map__probe">
                <path d={`M${probe.x} 0V${H}M0 ${probe.y}H${W}`} />
                <circle cx={probe.x} cy={probe.y} r={6} />
              </g>
            ) : null}
          </svg>

          <p className="hm-map__zone hm-map__zone--in">{copy.inside}</p>
          <p className="hm-map__zone hm-map__zone--out">{copy.outside}</p>
          <p
            className="hm-map__label"
            style={{ left: `${(ACCOUNT.x / W) * 100}%`, top: `${((ACCOUNT.y + 16) / H) * 100}%` }}
          >
            Account
          </p>
          {copy.account.items.map((name, i) => (
            <p
              key={name}
              className="hm-map__label hm-map__label--out"
              style={{ left: `${(OUTSIDE[i]!.x / W) * 100}%`, top: `${(OUTSIDE[i]!.y / H) * 100}%` }}
            >
              <i aria-hidden="true" />
              {name}
            </p>
          ))}

          {copy.workload.items.map((name, i) => (
            <button
              key={name}
              ref={(el) => {
                tokens.current[i] = el;
              }}
              type="button"
              className="hm-token"
              style={
                {
                  left: `${(HOMES[i]!.x / W) * 100}%`,
                  top: `${(HOMES[i]!.y / H) * 100}%`,
                  "--k": i,
                } as React.CSSProperties
              }
              aria-label={`${name}: ${copy.workload.held}. ${copy.workload.hint}.`}
              onPointerDown={(e) => {
                dragging.current = i;
                setProbe(null);
                e.currentTarget.setPointerCapture(e.pointerId);
                e.currentTarget.dataset.drag = "";
              }}
              onPointerMove={(e) => {
                if (dragging.current !== i) return;
                const p = toMap(e.clientX, e.clientY);
                const c = contain(p.x, p.y);
                const s = springs.current[i]!;
                s.x.snap(c.x);
                s.y.snap(c.y);
                place(i);
                if (c.blocked) flag();
              }}
              onPointerUp={(e) => {
                if (dragging.current !== i) return;
                dragging.current = null;
                delete e.currentTarget.dataset.drag;
                const s = springs.current[i]!;
                s.x.target = HOMES[i]!.x;
                s.y.target = HOMES[i]!.y;
                kick();
              }}
              onPointerCancel={(e) => {
                dragging.current = null;
                delete e.currentTarget.dataset.drag;
                const s = springs.current[i]!;
                s.x.target = HOMES[i]!.x;
                s.y.target = HOMES[i]!.y;
                kick();
              }}
              onKeyDown={(e) => {
                // The keyboard's version of the drag: it runs for the line,
                // is held there, and comes home.
                if (e.key !== "Enter" && e.key !== " " && e.key !== "ArrowRight") return;
                e.preventDefault();
                const s = springs.current[i]!;
                const c = contain(W, HOMES[i]!.y);
                s.x.target = c.x;
                s.y.target = c.y;
                kick();
                flag();
                window.setTimeout(() => {
                  s.x.target = HOMES[i]!.x;
                  s.y.target = HOMES[i]!.y;
                  kick();
                }, 520);
              }}
            >
              <span aria-hidden="true" className="hm-token__dot" />
              <span aria-hidden="true">{name}</span>
            </button>
          ))}

          <p className="hm-map__held" role="status">
            {held ? copy.workload.held : ""}
          </p>
          <p className="hm-map__read" aria-hidden="true">
            {probeText ?? copy.workload.hint}
          </p>
        </div>
        <figcaption className="hm-fig">{copy.figure}</figcaption>
      </figure>

      <ul className="flex flex-col" onPointerLeave={() => setFocus(null)}>
        {items.map((it, i) => (
          <li
            key={it.id}
            tabIndex={0}
            className={cn("hm-commit")}
            data-on={focus === it.id || undefined}
            data-part={PART[it.id]}
            onPointerEnter={(e) => e.pointerType === "mouse" && setFocus(it.id)}
            onFocus={() => setFocus(it.id)}
            onBlur={() => setFocus(null)}
            onClick={() => setFocus(it.id)}
          >
            <h3 className="type-title-3 flex items-baseline gap-3 text-ink">
              <span aria-hidden="true" className="hm-commit__n">
                {String(i + 1).padStart(2, "0")}
              </span>
              {it.title}
            </h3>
            <p className="type-small mt-1.5 pl-[2.5rem] text-ink-2">{it.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
