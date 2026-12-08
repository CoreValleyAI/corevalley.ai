/**
 * "What is underneath, and who runs it." (home, Why CoreValley): a cut
 * through the valley as five strata of dots — your work at the surface, the
 * platform and the GPUs we run under it, then the datacentre and the grid
 * they stand on. The surface is the real ground: a west-to-east section of
 * the Kathmandu Valley (lib/art/home-terrain.ts), the rim at either end and
 * the floor between.
 *
 * It answers the list beside it: pointing at a reason brings forward the
 * layers it is about, and pointing at a layer marks its reasons
 * (app/styles/home.css, .hm-core; plain CSS, no script). At rest, on touch
 * screens and with reduced motion every layer is lit and labelled, so the
 * drawing reads without being touched.
 */
import { heightAt } from "@/lib/art/home-terrain";

export interface CoreLayer {
  id: string;
  /** Who runs it, in two or three words. */
  owner: string;
  title: string;
  /** The reasons (their ids) this layer belongs to. */
  reasons: readonly string[];
}

/** The section's latitude (0–1, north at 0): through the middle of the valley floor. */
const CUT = 0.46;
const SAMPLES = 44;

/** The surface as a clip polygon: the valley's profile in the top part of the first layer. */
function surface(): string {
  const metres = Array.from({ length: SAMPLES + 1 }, (_, i) => heightAt(i / SAMPLES, CUT));
  const lo = Math.min(...metres);
  const hi = Math.max(...metres);
  const points = metres.map((m, i) => {
    const x = (i / SAMPLES) * 100;
    const y = (1 - (m - lo) / (hi - lo)) * 64;
    return `${x.toFixed(2)}% ${y.toFixed(2)}%`;
  });
  return `polygon(${points.join(", ")}, 100% 100%, 0 100%)`;
}

export function CoreSection({ layers, figure }: { layers: readonly CoreLayer[]; figure: string }) {
  const clip = surface();
  return (
    <figure className="hm-core">
      <ol className="hm-core__stack">
        {layers.map((l, i) => (
          <li key={l.id} className="hm-core__layer" data-layer={l.id} data-reasons={l.reasons.join(" ")}>
            <span
              aria-hidden="true"
              className="hm-core__dots"
              style={i === 0 ? { clipPath: clip, WebkitClipPath: clip } : undefined}
            />
            <span className="hm-core__label">
              <span className="hm-core__owner">{l.owner}</span>
              <span className="hm-core__title">{l.title}</span>
            </span>
          </li>
        ))}
      </ol>
      <figcaption className="hm-fig">{figure}</figcaption>
    </figure>
  );
}
