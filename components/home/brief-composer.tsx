"use client";

/**
 * "Tell us the work." (home, How to start): a sentence the visitor
 * completes with three choices, and beside it the request it becomes — the
 * brief, the plan and firm quote, the onboarding — with how long each
 * takes. "Send this brief" carries the sentence to the contact form
 * (components/forms/ascent.tsx reads ?brief), where nothing is sent until
 * the visitor sends it.
 *
 * Native <select>s on purpose: the platform's own picker on a phone, full
 * keyboard support, and a finished sentence without script.
 */
import { useId, useState } from "react";
import { Decode } from "@/components/motion/decode";
import { ButtonLink } from "@/components/system/button";
import { DotText } from "@/components/system/dot-text";

export function BriefComposer({
  composer,
  steps,
  ticket,
  action,
  after,
  mail,
  email,
}: {
  composer: {
    label: string;
    parts: readonly string[];
    goal: readonly string[];
    who: readonly string[];
    when: readonly string[];
  };
  steps: readonly { title: string; body: string; time: string }[];
  ticket: string;
  action: { href: string; label: string };
  after: string;
  mail: string;
  email: string;
}) {
  const uid = useId();
  const [goal, setGoal] = useState(0);
  const [who, setWho] = useState(0);
  const [when, setWhen] = useState(0);
  const sentence = `${composer.parts[0]} ${composer.goal[goal]} ${composer.parts[1]} ${composer.who[who]}, ${composer.parts[2]} ${composer.when[when]}.`;
  const href = `${action.href}&brief=${encodeURIComponent(sentence)}`;

  const pick = (id: string, label: string, options: readonly string[], value: number, set: (n: number) => void) => (
    <span className="hm-pick">
      <label htmlFor={`${uid}-${id}`} className="sr-only">
        {label}
      </label>
      <select id={`${uid}-${id}`} value={value} onChange={(e) => set(Number(e.target.value))}>
        {options.map((o, i) => (
          <option key={o} value={i}>
            {o}
          </option>
        ))}
      </select>
    </span>
  );

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
      <div className="flex flex-col gap-8">
        <p className="type-kicker text-ink-3">{composer.label}</p>
        <p className="hm-brief">
          {composer.parts[0]} {pick("goal", "What you want to do", composer.goal, goal, setGoal)} {composer.parts[1]}{" "}
          <span className="whitespace-nowrap">{pick("who", "Who it is for", composer.who, who, setWho)},</span>{" "}
          {composer.parts[2]}{" "}
          <span className="whitespace-nowrap">{pick("when", "When", composer.when, when, setWhen)}.</span>
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <ButtonLink href={href} size="lg" arrow>
            {action.label}
          </ButtonLink>
          <p className="type-small text-ink-2">
            {after} {mail}:{" "}
            <a className="underline decoration-line-strong underline-offset-4 hover:text-ink" href={`mailto:${email}`}>
              {email}
            </a>
          </p>
        </div>
      </div>

      <div className="hm-ticket">
        <div className="hm-ticket__head">
          <span>{ticket}</span>
          <span>Draft</span>
        </div>
        <ol>
          {steps.map((st, i) => (
            <li key={st.title} className="hm-ticket__step">
              <DotText
                text={String(i + 1).padStart(2, "0")}
                className="h-7 shrink-0 text-ink"
                litClassName={i === 0 ? "text-hydro" : "text-current"}
              />
              <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="type-title-3 text-ink">{st.title}</h3>
                  <p className="hm-fig">{st.time}</p>
                </div>
                {i === 0 ? (
                  <p className="hm-ticket__brief">
                    <Decode key={sentence} text={sentence} speed={9} spread={6} />
                  </p>
                ) : null}
                <p className="type-small text-ink-2">{st.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
