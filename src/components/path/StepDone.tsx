"use client";

import Link from "next/link";
import { useDoneSteps } from "./progress";

// Where a step sits in its level
export interface StepPlace {
  // Step ids of this level, in order
  ids: string[];
  home: string;
  next?: { href: string; title: string };
  // Shown after the last step, once every step is done ("always" skips that check)
  end: { always?: boolean; note?: string; main: { href: string; label: string }; other: { href: string; label: string } };
}

// The last screen of every step
export default function StepDone({ say, ids, home, next, end }: StepPlace & { say: string }) {
  const all = useDoneSteps();
  const done = ids.filter((id) => all.includes(id)).length;
  const total = ids.length;
  return (
    <>
      <h2 className="ss-num">Now you can say</h2>
      <blockquote className="ss-quote">“{say}”</blockquote>
      <div className="ss-track" role="img" aria-label={`${done} of ${total} steps done`}>
        {Array.from({ length: total }).map((_, n) => (
          <span key={n} className={n < done ? "ok" : ""} />
        ))}
      </div>
      <p className="ss-fine">{done} of {total} steps done. Saved on this device only.</p>
      <div className="ss-grow" />
      {next ? (
        <>
          <Link href={next.href} className="ss-btn">Next: {next.title}</Link>
          <Link href={home} className="ss-btn ss-btn-ghost">That is enough for today</Link>
        </>
      ) : !end.always && done < total ? (
        <Link href={home} className="ss-btn">See the steps you have left</Link>
      ) : (
        <>
          {end.note && <p className="ss-soft pt-endnote">{end.note}</p>}
          <Link href={end.main.href} className="ss-btn ss-btn-sun">{end.main.label}</Link>
          <Link href={end.other.href} className="ss-btn ss-btn-ghost">{end.other.label}</Link>
        </>
      )}
    </>
  );
}
