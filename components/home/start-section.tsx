/**
 * "Tell us the work. We come back with a plan." (home, How to start): what
 * happens after the button, in three steps with their times, and a brief
 * the visitor can compose in a sentence
 * (components/home/brief-composer.tsx). It says plainly that CoreValley is
 * in early access and that our team brings each organisation on board.
 */
import { SectionHead } from "@/components/system/section";
import { HOME } from "@/copy/en/home";
import { ORG } from "@/lib/site";
import { BriefComposer } from "./brief-composer";

export function StartSection() {
  const s = HOME.start;
  return (
    <section
      id="start"
      aria-labelledby="start-title"
      className="hm-section hm-paper section-y scroll-mt-[var(--header-h)]"
    >
      <div className="container-page flex flex-col gap-12 md:gap-16">
        <SectionHead id="start-title" kicker={s.kicker} title={s.title} continuation={s.continuation} lead={s.lead} />
        <BriefComposer
          composer={s.composer}
          steps={s.steps}
          ticket={s.ticket}
          action={s.action}
          after={s.after}
          mail={s.mail}
          email={ORG.email}
        />
      </div>
    </section>
  );
}
