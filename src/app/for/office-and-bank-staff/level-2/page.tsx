import type { Metadata } from "next";
import Link from "next/link";
import { officePath } from "@/lib/paths/office";
import { officeLevelTwo } from "@/lib/products";
import "../path.css";

export const metadata: Metadata = {
  title: "Level 2: Know When AI Is Wrong",
  description: "12 small steps for office and bank staff: check facts, catch invented rules and missing words, and know when not to use AI.",
  alternates: { canonical: `https://www.aithinktank.space${officeLevelTwo.href}` },
};

// Titles only. The lessons are added when payments open.
const weeks = [
  { title: "Why it goes wrong", steps: ["It sounds sure, even when it is wrong", "It may be out of date", "It can miscount"] },
  { title: "The 3-step check", steps: ["Step 1: Find the facts", "Step 2: Go to the source", "Step 3: Fix it or leave it out"] },
  { title: "Office mistakes to catch", steps: ["The invented rule", "The missing “not”", "The letter that promises too much"] },
  { title: "Use it with confidence", steps: ["Give it the text", "When not to use AI at all", "Find the 4 mistakes"] },
];

export default function LevelTwoPage() {
  return (
    <div className="sp hm">
      <div className="hm-wrap pt-offer">
        <div>
          <h1>Level 2: I know when it is wrong</h1>
          <p className="sp-lede">AI can invent a rule number, drop the word “not”, or promise something your office cannot give. Learn to catch it before you sign.</p>
          <ul className="pt-get">
            <li>12 steps, about 3 minutes each</li>
            <li>A 3-step check you can use on any AI answer</li>
            <li>Made-up office drafts with mistakes to find</li>
            <li>A new card for your desk</li>
          </ul>
        </div>
        <div className="pt-buy">
          <p className="pt-price">{officeLevelTwo.price}</p>
          <p>Paid once. No monthly payment.</p>
          <p className="pt-soon">Opens soon. Levels 0 and 1 are free today.</p>
          <div className="pt-two">
            <Link href={officePath.href} className="sp-btn">Go to the free steps</Link>
          </div>
        </div>
      </div>
      <div className="pt-level">
        <div className="hm-wrap">
          <h2>What is inside</h2>
          <div className="pt-weeks">
            {weeks.map((w, n) => (
              <section key={w.title}>
                <h3><span className="sp-time">Week {n + 1}</span> {w.title}</h3>
                <ul className="pt-plain">
                  {w.steps.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
