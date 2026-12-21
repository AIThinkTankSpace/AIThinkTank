"use client";

import Link from "next/link";
import type { PathOutline } from "@/lib/paths/office";
import { track, useDoneSteps } from "./progress";

// Opens the next free step. "levels" are the free levels, in order.
export function StartButton({ levels, home }: { levels: PathOutline[][]; home: string }) {
  const done = useDoneSteps();
  for (const [n, weeks] of levels.entries()) {
    const steps = weeks.flatMap((w) => w.steps);
    const at = steps.findIndex((s) => !done.includes(s.id));
    if (at < 0) continue;
    return (
      <Link className="sp-btn hm-start" href={`${home}/${steps[at].id}`}>
        {done.length === 0 ? "Start step 1" : `Continue: Level ${n}, step ${at + 1}`}
      </Link>
    );
  }
  return <Link className="sp-btn hm-start" href={`${home}/level-2`}>See Level 2</Link>;
}

export function StepList({ weeks, home }: { weeks: PathOutline[]; home: string }) {
  const done = useDoneSteps();
  const steps = weeks.flatMap((w) => w.steps);
  return (
    <div className="pt-weeks">
      {weeks.map((w, n) => (
        <section key={w.title}>
          <h3><span className="sp-time">Week {n + 1}</span> {w.title}</h3>
          <ol>
            {w.steps.map((s) => {
              const ok = done.includes(s.id);
              return (
                <li key={s.id}>
                  <Link href={`${home}/${s.id}`}>
                    <span className={ok ? "pt-dot ok" : "pt-dot"} aria-hidden="true">
                      {ok ? (
                        <svg viewBox="0 0 20 20" width="18" height="18"><path d="M3 11l5 5L17 5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      ) : (
                        steps.indexOf(s) + 1
                      )}
                    </span>
                    <span>{s.title}{ok && <span className="sr-only"> (done)</span>}</span>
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

export function CardLink({ file, label }: { file: string; label: string }) {
  return (
    <a className="sp-btn" href={`/printables/${file}`} target="_blank" rel="noopener" onClick={() => track("printable_open", { file })}>
      {label}
    </a>
  );
}
