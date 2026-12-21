import type { Metadata } from "next";
import Link from "next/link";
import { getJourney, journeyHome } from "@/lib/paths/journey";
import { officePath } from "@/lib/paths/office";
import { Continue, Levels, Proof, StartAgain } from "@/components/path/JourneyHome";
import { submitCode } from "./actions";
import "../path.css";
import "./journey.css";

// For testers with a code. Not linked from anywhere.
export const metadata: Metadata = { title: "The Full Journey: Testers Only", robots: { index: false, follow: false } };

export default async function TryPage({ searchParams }: { searchParams: Promise<{ wrong?: string }> }) {
  const levels = await getJourney();

  if (!levels) {
    const { wrong } = await searchParams;
    return (
      <div className="sp hm">
        <div className="hm-wrap jn-gate">
          <h1>Enter your tester code</h1>
          <p className="sp-lede">It opens every level on this device. You need to type it only once.</p>
          <form action={submitCode}>
            <label htmlFor="code">Your code</label>
            <input id="code" name="code" required autoComplete="off" autoCapitalize="characters" spellCheck={false} aria-describedby={wrong ? "wrong" : undefined} />
            {wrong && <p id="wrong" role="alert">That code did not work. Check each letter and try again.</p>}
            <button className="sp-btn" type="submit">Open the journey</button>
          </form>
          <p className="hm-fine">No code? <Link href={officePath.href}>The free steps are open to everyone.</Link></p>
        </div>
      </div>
    );
  }

  const outline = levels.map((l) => ({ n: l.n, can: l.can, steps: l.steps.map(({ id, title, kind }) => ({ id, title, kind })) }));
  return (
    <div className="sp hm">
      <div className="hm-wrap jn-home">
        <div className="jn-hero">
          <div>
            <h1>AI for government staff</h1>
            <p className="sp-lede">Eleven levels. Each one ends with something you can do at work. Go as fast or as slowly as you like.</p>
            <Continue levels={outline} home={journeyHome} />
          </div>
          <Proof />
        </div>
        <Levels levels={outline} home={journeyHome} />
        <StartAgain />
      </div>
    </div>
  );
}
