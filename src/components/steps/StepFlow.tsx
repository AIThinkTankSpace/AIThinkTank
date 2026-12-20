"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export interface SmallStep {
  id: string;
  week: number;
  title: string;
  intro: string;
  cover: string;
  cards: { text: string; image: string; caption?: { before: string; mark: string } }[];
  say: string;
  sayNote: string;
  showTitle: string;
  showIntro: string;
  prompt: string;
  showNote: string;
  done: string;
  doneImage: string;
  nextTitle: string;
}

const TOTAL_WEEKS = 12;
const STORE = "aitt-small-steps-done";

function track(name: string, params: Record<string, string | number>) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", name, params);
  }
}

export default function StepFlow({ step }: { step: SmallStep }) {
  const screens = 1 + step.cards.length + 3; // welcome, cards, say, show, done
  const [i, setI] = useState(0);
  const [copied, setCopied] = useState(false);
  const [doneCount, setDoneCount] = useState(0);
  const [didIt, setDidIt] = useState(true);

  useEffect(() => {
    try {
      const saved: string[] = JSON.parse(localStorage.getItem(STORE) || "[]");
      setDoneCount(saved.length);
    } catch {}
  }, []);

  function go(n: number) {
    setI(n);
    if (typeof window !== "undefined") window.scrollTo({ top: 0 });
  }

  function next() {
    if (i === 0) track("small_step_start", { step: step.id });
    go(Math.min(i + 1, screens - 1));
  }

  function finish(didIt: boolean) {
    setDidIt(didIt);
    track(didIt ? "small_step_done" : "small_step_later", { step: step.id });
    if (didIt) {
      try {
        const saved: string[] = JSON.parse(localStorage.getItem(STORE) || "[]");
        if (!saved.includes(step.id)) saved.push(step.id);
        localStorage.setItem(STORE, JSON.stringify(saved));
        setDoneCount(saved.length);
      } catch {}
    }
    go(screens - 1);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(step.prompt);
      setCopied(true);
      track("small_step_copy", { step: step.id });
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  }

  const cardIndex = i - 1;
  const isCard = cardIndex >= 0 && cardIndex < step.cards.length;
  const sayAt = 1 + step.cards.length;
  const showAt = sayAt + 1;

  return (
    <div className="ss-shell">
      <div className="ss-top">
        <div className="ss-bars" aria-hidden="true">
          {Array.from({ length: screens - 1 }).map((_, n) => (
            <i key={n} className={n < i ? "on" : ""} />
          ))}
        </div>
        {i > 0 && (
          <button type="button" className="ss-back" onClick={() => go(i - 1)}>
            Back
          </button>
        )}
      </div>

      <div className="ss-screen" key={i} aria-live="polite">
        {i === 0 && (
          <>
            <div className="ss-art ss-art-tall">
              <Image src={step.cover} alt="" fill sizes="(max-width: 520px) 100vw, 440px" priority />
            </div>
            <p className="ss-kicker">Week {step.week} · This week&apos;s small step</p>
            <h1 className="ss-h1">{step.title}</h1>
            <p className="ss-soft">{step.intro}</p>
            <div className="ss-grow" />
            <button type="button" className="ss-btn" onClick={next}>
              Start
            </button>
            <p className="ss-fine">About 3 minutes. Free. No sign-up.</p>
          </>
        )}

        {isCard && (
          <>
            <p className="ss-num">
              {cardIndex + 1} of {step.cards.length}
            </p>
            <div className="ss-art">
              <Image src={step.cards[cardIndex].image} alt="" fill sizes="(max-width: 520px) 100vw, 440px" />
              {step.cards[cardIndex].caption && (
                <div className="ss-caption">
                  {step.cards[cardIndex].caption!.before} <span>{step.cards[cardIndex].caption!.mark}</span>
                </div>
              )}
            </div>
            <p className="ss-big">{step.cards[cardIndex].text}</p>
            <div className="ss-grow" />
            <button type="button" className="ss-btn" onClick={next}>
              Next
            </button>
          </>
        )}

        {i === sayAt && (
          <>
            <h2 className="ss-h2">Say this</h2>
            <p className="ss-soft">When AI comes up at home or with friends:</p>
            <blockquote className="ss-quote">“{step.say}”</blockquote>
            <p className="ss-hand">{step.sayNote}</p>
            <div className="ss-grow" />
            <button type="button" className="ss-btn" onClick={next}>
              Next
            </button>
          </>
        )}

        {i === showAt && (
          <>
            <h2 className="ss-h2">{step.showTitle}</h2>
            <p className="ss-soft">{step.showIntro}</p>
            <div className="ss-prompt">{step.prompt}</div>
            <button type="button" className="ss-copy" onClick={copy}>
              {copied ? "Copied" : "Copy the words"}
            </button>
            <p className="ss-hand">{step.showNote}</p>
            <div className="ss-grow" />
            <button type="button" className="ss-btn ss-btn-sun" onClick={() => finish(true)}>
              I did it
            </button>
            <button type="button" className="ss-btn ss-btn-ghost" onClick={() => finish(false)}>
              I will do it later
            </button>
          </>
        )}

        {i === screens - 1 && (
          <>
            <div className="ss-art ss-art-short">
              <Image src={step.doneImage} alt="" fill sizes="(max-width: 520px) 100vw, 440px" />
            </div>
            <h2 className="ss-h2 ss-center">{didIt ? "Well done." : "That's fine."}</h2>
            <p className="ss-center">
              {didIt ? step.done : "Try it when you have a quiet moment. This page will be here."}
            </p>
            <div className="ss-track" aria-label={`${doneCount} of ${TOTAL_WEEKS} small steps done`}>
              {Array.from({ length: TOTAL_WEEKS }).map((_, n) => (
                <span key={n} className={n < doneCount ? "ok" : ""} />
              ))}
            </div>
            <p className="ss-fine ss-center">
              {doneCount} of {TOTAL_WEEKS} small steps done. Saved on this phone only.
            </p>
            <div className="ss-grow" />
            <p className="ss-center ss-next">
              <b>Next week:</b> {step.nextTitle}
            </p>
            <Link href="/" className="ss-btn ss-link">
              Done
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
