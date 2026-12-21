"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { JourneyStep } from "@/lib/paths/journey-types";
import PathStepFlow from "./PathStepFlow";
import StepDone, { type StepPlace } from "./StepDone";
import { markDone, saveScore, track, useScores } from "./progress";

type Of<K extends JourneyStep["kind"]> = Extract<JourneyStep, { kind: K }>;
type Finish = () => void;

// The same test, before and after Level 2
const FIRST = "first-letter-check";
const SECOND = "second-letter-check";

// Reads a line aloud with the phone's own voice
function Hear({ text }: { text: string }) {
  useEffect(() => () => window.speechSynthesis?.cancel(), [text]);
  return (
    <button
      type="button"
      className="jn-hear"
      onClick={() => {
        if (!window.speechSynthesis) return;
        window.speechSynthesis.cancel();
        const line = new SpeechSynthesisUtterance(text);
        line.lang = "en-IN";
        line.rate = 0.92;
        window.speechSynthesis.speak(line);
      }}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      Hear it
    </button>
  );
}

function Asker({ who, says }: { who: string; says: string }) {
  return (
    <div className="pt-ask">
      <p className="pt-bubble">{says}</p>
      <div className="jn-who">
        <div className="pt-face"><Image src={`/roles/${who}.webp`} alt="" fill sizes="190px" priority /></div>
        <Hear text={says} />
      </div>
    </div>
  );
}

function Sort({ step, finish }: { step: Of<"sort">; finish: Finish }) {
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [right, setRight] = useState(0);
  const total = step.cards.length;

  if (at === total) {
    return (
      <Result title={`${right} of ${total}`} note={right === total ? "You put every card in the right pile." : "Good practice. The more you do this, the quicker you see it."} finish={finish} again={() => { setAt(0); setRight(0); }} />
    );
  }
  const card = step.cards[at];
  return (
    <>
      {at === 0 && <p className="ss-soft">{step.intro}</p>}
      <p className="jn-count">Card {at + 1} of {total}</p>
      <div className="jn-card" key={at}>{card.t}</div>
      <div className="jn-bins">
        {step.bins.map((b, n) => (
          <button
            key={b}
            type="button"
            disabled={picked !== null}
            className={picked === null ? "" : n === card.bin ? "ok" : n === picked ? "no" : ""}
            onClick={() => {
              setPicked(n);
              if (n === card.bin) setRight(right + 1);
            }}
          >
            {b}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {picked !== null && <p className="pt-reply"><b>{picked === card.bin ? "Yes. " : `Not this time. It goes in “${step.bins[card.bin]}”. `}</b>{card.why}</p>}
      </div>
      <div className="ss-grow" />
      {picked !== null && (
        <Forward
          label={at + 1 === total ? "See how I did" : "Next card"}
          onClick={() => {
            if (at + 1 === total) saveScore(step.id, right, total);
            setPicked(null);
            setAt(at + 1);
          }}
        />
      )}
    </>
  );
}

function Spot({ step, finish }: { step: Of<"spot">; finish: Finish }) {
  const [tapped, setTapped] = useState<number[]>([]);
  const [shown, setShown] = useState(false);
  const before = useScores()[FIRST];
  const wrong = step.parts.filter((p) => p.why).length;
  const caught = tapped.filter((n) => step.parts[n].why).length;
  const extra = tapped.length - caught;

  return (
    <>
      {!shown && <p className="ss-soft">{step.intro}</p>}
      {shown && (
        <div aria-live="polite" className="jn-score">
          <strong>You caught {caught} of {wrong}</strong>
          {extra > 0 && <span>You also tapped {extra} {extra === 1 ? "part that was" : "parts that were"} fine. Being careful is no bad thing.</span>}
          {step.id === FIRST && <span>{caught === wrong ? "Very sharp. You may already know much of Level 2. Try its check first." : "Level 2 teaches you to catch the rest. Then you try a new letter."}</span>}
          {step.id === SECOND && before && <span>The first time, you caught {before.first} of {before.of}. {caught > before.first ? "Look how far you have come." : caught === before.first && caught === wrong ? "You were sharp then, and you still are." : "Not every day is the same. You can try again."}</span>}
        </div>
      )}
      <div className="jn-facts">
        <b>The facts</b>
        <ul>{step.facts.map((f) => <li key={f}>{f}</li>)}</ul>
      </div>
      <div className="jn-letter">
        <b>What AI wrote</b>
        <p>
          {step.parts.map((p, n) => {
            const on = tapped.includes(n);
            const mark = shown ? (p.why ? (on ? "caught" : "missed") : on ? "fine" : "") : on ? "on" : "";
            return (
              <span key={p.t}>
                <button type="button" disabled={shown} aria-pressed={on} className={mark} onClick={() => setTapped(on ? tapped.filter((x) => x !== n) : [...tapped, n])}>{p.t}</button>{" "}
              </span>
            );
          })}
        </p>
      </div>
      {shown ? (
        <ul className="jn-why">
          {step.parts.map((p, n) => p.why && (
            <li key={p.t}><b>{tapped.includes(n) ? "Caught:" : "Missed:"} “{p.t}”</b> {p.why}</li>
          ))}
        </ul>
      ) : (
        <p className="jn-count">Find {wrong}. You have tapped {tapped.length}.</p>
      )}
      <div className="ss-grow" />
      {shown ? (
        <>
          <button type="button" className="ss-btn ss-btn-sun" onClick={finish}>Go on</button>
          <button type="button" className="ss-btn ss-btn-ghost" onClick={() => { setShown(false); setTapped([]); window.scrollTo({ top: 0 }); }}>Try this one again</button>
        </>
      ) : (
        <button
          type="button"
          className="ss-btn"
          disabled={tapped.length === 0}
          onClick={() => {
            saveScore(step.id, caught, wrong);
            track("journey_score", { step: step.id, score: `${caught}/${wrong}` });
            setShown(true);
            window.scrollTo({ top: 0 });
          }}
        >
          Check my answers
        </button>
      )}
    </>
  );
}

function Call({ step, finish }: { step: Of<"call">; finish: Finish }) {
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [good, setGood] = useState(0);
  const total = step.turns.length;

  if (at === total) {
    return (
      <Result title={`${good} of ${total} good answers`} note={good === total ? "You stayed calm all the way." : "It is better to practise here than to learn it on a real day. Try it again if you like."} finish={finish} again={() => { setAt(0); setGood(0); }} />
    );
  }
  const turn = step.turns[at];
  return (
    <>
      {at === 0 && <p className="ss-soft">{step.intro}</p>}
      <div key={at}><Asker who={step.caller} says={turn.says} /></div>
      <p className="ss-soft">What do you say?</p>
      <div className="pt-answers">
        {turn.options.map((o, n) => (
          <button
            key={o.t}
            type="button"
            aria-pressed={picked === n}
            disabled={picked !== null}
            onClick={() => {
              setPicked(n);
              if (o.good) setGood(good + 1);
            }}
          >
            {o.t}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {picked !== null && <p className="pt-reply"><b>{turn.options[picked].good ? "Good. " : "Careful. "}</b>{turn.options[picked].reply}</p>}
      </div>
      <div className="ss-grow" />
      {picked !== null && (
        <Forward
          label={at + 1 === total ? "See how I did" : "What happens next?"}
          onClick={() => {
            if (at + 1 === total) saveScore(step.id, good, total);
            setPicked(null);
            setAt(at + 1);
            window.scrollTo({ top: 0 });
          }}
        />
      )}
    </>
  );
}

const LONGEST = 60; // seconds

function Talk({ step, finish }: { step: Of<"talk">; finish: Finish }) {
  const [mode, setMode] = useState<"ready" | "recording" | "review" | "typing">("ready");
  const [sound, setSound] = useState<string | null>(null);
  const [typed, setTyped] = useState("");
  const [problem, setProblem] = useState(false);
  const [left, setLeft] = useState(LONGEST);
  const [said, setSaid] = useState<number[]>([]);
  const recorder = useRef<MediaRecorder | null>(null);

  // Turn the microphone off if they leave the page
  useEffect(() => () => recorder.current?.stream.getTracks().forEach((t) => t.stop()), []);
  useEffect(() => () => { if (sound) URL.revokeObjectURL(sound); }, [sound]);
  useEffect(() => {
    if (mode !== "recording") return;
    const tick = setInterval(() => setLeft((s) => s - 1), 1000);
    const stop = setTimeout(() => recorder.current?.stop(), LONGEST * 1000);
    return () => { clearInterval(tick); clearTimeout(stop); };
  }, [mode]);

  async function record() {
    window.speechSynthesis?.cancel();
    setProblem(false);
    try {
      const mic = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(mic);
      const parts: Blob[] = [];
      rec.ondataavailable = (e) => parts.push(e.data);
      rec.onstop = () => {
        mic.getTracks().forEach((t) => t.stop());
        setSound(URL.createObjectURL(new Blob(parts, { type: rec.mimeType })));
        setMode("review");
      };
      recorder.current = rec;
      setLeft(LONGEST);
      rec.start();
      setMode("recording");
    } catch {
      setProblem(true);
      setMode("typing");
    }
  }

  function again() {
    setSound(null);
    setSaid([]);
    setMode("ready");
  }

  if (mode === "review") {
    return (
      <>
        <h2 className="ss-num">{sound ? "Listen to yourself" : "Read it once more"}</h2>
        {sound ? <audio className="jn-audio" controls src={sound} /> : <p className="jn-typed">{typed}</p>}
        <p className="ss-soft">Which of these did you say?</p>
        <div className="jn-points">
          {step.points.map((p, n) => (
            <label key={p}>
              <input type="checkbox" checked={said.includes(n)} onChange={() => setSaid(said.includes(n) ? said.filter((x) => x !== n) : [...said, n])} />
              <span>{p}</span>
            </label>
          ))}
        </div>
        <details className="jn-sample">
          <summary>One good way to say it</summary>
          <p>“{step.sample}”</p>
          <Hear text={step.sample} />
        </details>
        <div className="ss-grow" />
        <button type="button" className="ss-btn ss-btn-sun" onClick={() => { saveScore(step.id, said.length, step.points.length); finish(); }}>Go on</button>
        <button type="button" className="ss-btn ss-btn-ghost" onClick={again}>Say it again</button>
      </>
    );
  }

  return (
    <>
      <Asker who={step.asker} says={step.question} />
      {mode === "typing" ? (
        <>
          {problem && <p className="ss-soft" role="alert">We could not use your microphone. You can type instead.</p>}
          <label className="jn-type">
            <span>Type what you would say</span>
            <textarea rows={4} value={typed} onChange={(e) => setTyped(e.target.value)} />
          </label>
          <div className="ss-grow" />
          <button type="button" className="ss-btn" disabled={!typed.trim()} onClick={() => { setSound(null); setMode("review"); }}>I am done</button>
          <button type="button" className="ss-btn ss-btn-ghost" onClick={() => setMode("ready")}>I will say it aloud</button>
        </>
      ) : (
        <>
          <p className="ss-soft">
            {mode === "recording" ? "Speak now. Take your time." : "Answer aloud, as you would to a colleague. Nobody else can hear it. Your voice stays on this phone and is gone when you leave the page."}
          </p>
          <div className="ss-grow" />
          {mode === "recording" ? (
            <button type="button" className="ss-btn jn-rec" onClick={() => recorder.current?.stop()}>Stop <span aria-hidden="true">({left} seconds left)</span></button>
          ) : (
            <>
              <button type="button" className="ss-btn ss-btn-sun" onClick={record}>Record my answer</button>
              <button type="button" className="ss-btn ss-btn-ghost" onClick={() => setMode("typing")}>I would rather type</button>
            </>
          )}
        </>
      )}
    </>
  );
}

function Forward({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      className="ss-btn pt-more"
      ref={(el) => {
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        el?.scrollIntoView({ block: "nearest", behavior: still ? "auto" : "smooth" });
      }}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

function Result({ title, note, finish, again }: { title: string; note: string; finish: Finish; again: () => void }) {
  return (
    <>
      <div className="jn-score"><strong>{title}</strong><span>{note}</span></div>
      <div className="ss-grow" />
      <button type="button" className="ss-btn ss-btn-sun" onClick={finish}>Go on</button>
      <button type="button" className="ss-btn ss-btn-ghost" onClick={again}>Try it again</button>
    </>
  );
}

export default function JourneyStepFlow({ step, level, ...place }: StepPlace & { step: JourneyStep; level: string }) {
  const [done, setDone] = useState(false);
  if (step.kind === "lesson") return <PathStepFlow step={step} level={level} {...place} />;

  function finish() {
    markDone(step.id);
    track("path_step_done", { step: step.id, choice: "did_it" });
    setDone(true);
    window.scrollTo({ top: 0 });
  }

  return (
    <div className="ss-shell">
      <div className="ss-top">
        <div className="ss-bars" aria-hidden="true"><i className="on" /><i className={done ? "on" : ""} /></div>
        <Link href={place.home} className="ss-back">All steps</Link>
      </div>
      <div className="ss-screen">
        {done ? (
          <StepDone say={step.kind === "talk" ? step.sample : step.say} {...place} />
        ) : (
          <>
            <p className="ss-kicker">{level}, step {place.ids.indexOf(step.id) + 1} of {place.ids.length}</p>
            <h1 className="ss-h2">{step.title}</h1>
            {step.kind === "sort" && <Sort step={step} finish={finish} />}
            {step.kind === "spot" && <Spot step={step} finish={finish} />}
            {step.kind === "call" && <Call step={step} finish={finish} />}
            {step.kind === "talk" && <Talk step={step} finish={finish} />}
          </>
        )}
      </div>
    </div>
  );
}
