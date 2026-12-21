"use client";

import Link from "next/link";
import { clearProgress, useDoneSteps, useScores } from "./progress";

export interface LevelOutline {
  n: number;
  can: string;
  steps: { id: string; title: string; kind: string }[];
}

const groups = [
  { title: "Start here", from: 0, to: 1 },
  { title: "Use it at my desk", from: 2, to: 4 },
  { title: "Work with people", from: 5, to: 7 },
  { title: "Be the one others ask", from: 8, to: 10 },
];

const kinds: Record<string, string> = {
  sort: "Two piles",
  spot: "Find the mistakes",
  call: "What would you say?",
  talk: "Say it aloud",
};

function Tick() {
  return <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M3 11l5 5L17 5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function Continue({ levels, home }: { levels: LevelOutline[]; home: string }) {
  const done = useDoneSteps();
  for (const l of levels) {
    const at = l.steps.findIndex((s) => !done.includes(s.id));
    if (at < 0) continue;
    return (
      <Link className="sp-btn hm-start" href={`${home}/${l.n}/${l.steps[at].id}`}>
        {l.n === 0 && at === 0 ? "Start the first step" : `Go on: Level ${l.n}, step ${at + 1}`}
      </Link>
    );
  }
  return <p className="jn-all">You have finished all {levels.length} levels.</p>;
}

export function Proof() {
  const scores = useScores();
  const first = scores["first-letter-check"];
  const later = scores["second-letter-check"];
  if (!first) return null;
  return (
    <div className="jn-proof">
      <h2>Mistakes you caught</h2>
      <p>First letter: <b>{first.first} of {first.of}</b></p>
      {later ? <p>After Level 2: <b>{later.first} of {later.of}</b></p> : <p>You will try a new letter at the end of Level 2.</p>}
    </div>
  );
}

export function Levels({ levels, home }: { levels: LevelOutline[]; home: string }) {
  const done = useDoneSteps();
  return (
    <div className="jn-groups">
      {groups.map((g) => (
        <section key={g.title}>
          <h2>{g.title}</h2>
          <ol>
            {levels.filter((l) => l.n >= g.from && l.n <= g.to).map((l) => {
              const count = l.steps.filter((s) => done.includes(s.id)).length;
              const ok = count === l.steps.length;
              return (
                <li key={l.n}>
                  <Link href={`${home}/${l.n}`}>
                    <span className={ok ? "pt-dot ok" : "pt-dot"}>{ok ? <Tick /> : l.n}</span>
                    <span>
                      <span className="sr-only">Level {l.n}: </span>{l.can}
                      <small>{ok ? "Done" : count ? `${count} of ${l.steps.length} steps done` : `${l.steps.length} steps`}</small>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}

export function LevelSteps({ level, home }: { level: LevelOutline; home: string }) {
  const done = useDoneSteps();
  return (
    <ol className="jn-steps">
      {level.steps.map((s, n) => {
        const ok = done.includes(s.id);
        return (
          <li key={s.id}>
            <Link href={`${home}/${level.n}/${s.id}`}>
              <span className={ok ? "pt-dot ok" : "pt-dot"}>{ok ? <Tick /> : n + 1}</span>
              <span>
                {s.title}{ok && <span className="sr-only"> (done)</span>}
                {kinds[s.kind] && kinds[s.kind] !== s.title && <small>{kinds[s.kind]}</small>}
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

export function StartAgain() {
  const done = useDoneSteps();
  if (done.length === 0) return null;
  return (
    <button type="button" className="jn-reset" onClick={() => { if (window.confirm("Clear all your ticks and scores on this device?")) clearProgress(); }}>
      Clear my ticks and scores
    </button>
  );
}
