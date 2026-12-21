"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { PathStep } from "@/lib/paths/office";
import { markDone, track, useDoneSteps } from "./progress";

interface Props {
  step: PathStep;
  level: string;
  // Step ids of this level, in order
  ids: string[];
  home: string;
  next?: { href: string; title: string };
  // Shown after the last step, once every step is done ("always" skips that check)
  end: { always?: boolean; note?: string; main: { href: string; label: string }; other: { href: string; label: string } };
}

function CopyPrompt({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="pt-prompt">
      <p>{text}</p>
      <button
        type="button"
        onClick={() =>
          navigator.clipboard?.writeText(text).then(
            () => setCopied(true),
            () => {},
          )
        }
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

function Puzzle({ puzzle }: { puzzle: NonNullable<PathStep["puzzle"]> }) {
  const [shown, setShown] = useState(false);
  return (
    <div className="pt-puzzle">
      {puzzle.source && (
        <div>
          <b>The real notice</b>
          <p>{puzzle.source}</p>
        </div>
      )}
      <div className="pt-draft">
        <b>What AI wrote</b>
        <p>{puzzle.draft}</p>
      </div>
      {shown ? (
        <ul>
          {puzzle.answers.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      ) : (
        <button type="button" className="ss-copy" onClick={() => setShown(true)}>Show me the answers</button>
      )}
    </div>
  );
}

// Four screens: a colleague asks, know, try, say.
export default function PathStepFlow({ step, level, ids, home, next, end }: Props) {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const all = useDoneSteps();
  const done = ids.filter((id) => all.includes(id));
  const total = ids.length;

  function go(n: number) {
    setI(n);
    window.scrollTo({ top: 0 });
  }

  function pick(n: number) {
    if (picked === null) track("path_step_start", { step: step.id });
    setPicked(n);
  }

  function finish(choice: "did_it" | "later") {
    markDone(step.id);
    track("path_step_done", { step: step.id, choice });
    go(3);
  }

  return (
    <div className="ss-shell">
      <div className="ss-top">
        <div className="ss-bars" aria-hidden="true">
          {[0, 1, 2, 3].map((n) => (
            <i key={n} className={n <= i ? "on" : ""} />
          ))}
        </div>
        {i === 0 ? (
          <Link href={home} className="ss-back">All steps</Link>
        ) : (
          <button type="button" className="ss-back" onClick={() => go(i - 1)}>Back</button>
        )}
      </div>

      <div className="ss-screen" key={i}>
        {i === 0 && (
          <>
            <p className="ss-kicker">{level}, step {ids.indexOf(step.id) + 1} of {total}</p>
            <h1 className="ss-h2">{step.title}</h1>
            <div className="pt-ask">
              <p className="pt-bubble">{step.question}</p>
              <div className="pt-face">
                <Image src={`/roles/${step.asker}.webp`} alt="" fill sizes="190px" priority />
              </div>
            </div>
            <p className="ss-soft">What would you say?</p>
            <div className="pt-answers">
              {step.answers.map((a, n) => (
                <button key={a} type="button" aria-pressed={picked === n} onClick={() => pick(n)}>
                  {a}
                </button>
              ))}
            </div>
            <div aria-live="polite">
              {picked !== null && (
                <p className="pt-reply">
                  {step.right !== undefined && (picked === step.right ? "That's right. " : "Many people think so. ")}
                  {step.reply}
                </p>
              )}
            </div>
            <div className="ss-grow" />
            {picked !== null && (
              <button
                type="button"
                className="ss-btn pt-more"
                // Bring the button into view on small phones
                ref={(el) => {
                  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                  el?.scrollIntoView({ block: "nearest", behavior: still ? "auto" : "smooth" });
                }}
                onClick={() => go(1)}
              >
                Tell me more
              </button>
            )}
          </>
        )}

        {i === 1 && (
          <>
            <h2 className="ss-num">Know this</h2>
            <div className="pt-know">
              {step.know.map((k) => (
                <p key={k} className="ss-big">{k}</p>
              ))}
              {step.never && (
                <ul className="pt-never">
                  {step.never.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              )}
            </div>
            <div className="ss-grow" />
            <button type="button" className="ss-btn" onClick={() => go(2)}>Next</button>
          </>
        )}

        {i === 2 && (
          <>
            <h2 className="ss-num">Try this</h2>
            <p className="ss-big">{step.tryIt}</p>
            {step.prompts?.map((p) => <CopyPrompt key={p} text={p} />)}
            {step.puzzle && <Puzzle puzzle={step.puzzle} />}
            <div className="ss-grow" />
            <button type="button" className="ss-btn ss-btn-sun" onClick={() => finish("did_it")}>I did it</button>
            <button type="button" className="ss-btn ss-btn-ghost" onClick={() => finish("later")}>I will do it later</button>
          </>
        )}

        {i === 3 && (
          <>
            <h2 className="ss-num">Now you can say</h2>
            <blockquote className="ss-quote">“{step.say}”</blockquote>
            <div className="ss-track" role="img" aria-label={`${done.length} of ${total} steps done`}>
              {Array.from({ length: total }).map((_, n) => (
                <span key={n} className={n < done.length ? "ok" : ""} />
              ))}
            </div>
            <p className="ss-fine">{done.length} of {total} steps done. Saved on this device only.</p>
            <div className="ss-grow" />
            {next ? (
              <>
                <Link href={next.href} className="ss-btn">Next: {next.title}</Link>
                <Link href={home} className="ss-btn ss-btn-ghost">That is enough for today</Link>
              </>
            ) : !end.always && done.length < total ? (
              <Link href={home} className="ss-btn">See the steps you have left</Link>
            ) : (
              <>
                {end.note && <p className="ss-soft pt-endnote">{end.note}</p>}
                <Link href={end.main.href} className="ss-btn ss-btn-sun">{end.main.label}</Link>
                <Link href={end.other.href} className="ss-btn ss-btn-ghost">{end.other.label}</Link>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
