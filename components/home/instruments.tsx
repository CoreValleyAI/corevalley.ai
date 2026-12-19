/**
 * The one drawn figure of "The valley, in figures." (home, Infrastructure):
 * a share of a whole as a hundred dots, with what it shows said under it.
 * Still and exact: the lit count is computed, nothing moves. Decorative; the
 * sentence beside it carries the meaning.
 */
import { cn } from "@/lib/cn";

export function ShareStrip({ share, label, className }: { share: number; label: string; className?: string }) {
  const lit = Math.round(share);
  return (
    <figure className={cn("flex flex-col gap-3", className)}>
      <div aria-hidden="true" className="hm-share">
        {Array.from({ length: 100 }, (_, i) => (
          <span key={i} data-on={i < lit || undefined} />
        ))}
      </div>
      <figcaption className="type-caption text-ink-3">{label}</figcaption>
    </figure>
  );
}
