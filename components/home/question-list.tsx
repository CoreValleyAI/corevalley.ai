/**
 * The home page's questions: full-width numbered rows. Native <details>,
 * so they work without script and with find-in-page; sharing one name
 * makes them open one at a time, and the .faq class takes the open
 * animation from app/styles/motion.css. The inner pages keep the shared
 * components/system/faq.tsx.
 */
import type { QA } from "@/components/system/faq";

export function QuestionList({ items }: { items: readonly QA[] }) {
  return (
    <div className="hm-qa">
      {items.map((item, i) => (
        <details key={item.q} name="faq" open={i === 0} className="faq hm-q">
          <summary className="hm-q__head">
            <span aria-hidden="true" className="hm-q__n">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="hm-q__text">{item.q}</span>
            <span aria-hidden="true" className="hm-q__sign" />
          </summary>
          <p className="hm-q__a">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
