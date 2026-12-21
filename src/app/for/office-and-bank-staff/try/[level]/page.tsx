import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getJourney, journeyHome } from "@/lib/paths/journey";
import { LevelSteps } from "@/components/path/JourneyHome";
import "../../path.css";
import "../journey.css";

export const metadata: Metadata = { title: "The Full Journey: Testers Only", robots: { index: false, follow: false } };

export default async function LevelPage({ params }: { params: Promise<{ level: string }> }) {
  const levels = await getJourney();
  if (!levels) redirect(journeyHome);
  const { level: n } = await params;
  const level = levels.find((l) => String(l.n) === n);
  if (!level) notFound();
  // Every level from 1 up ends with a check. Someone who knows this already can go straight there.
  const check = level.steps.findLast((s) => s.kind === "spot");
  return (
    <div className="sp hm">
      <div className="hm-wrap jn-level">
        <Link className="jn-up" href={journeyHome}>All levels</Link>
        <p className="sp-time">Level {level.n}</p>
        <h1>{level.can}</h1>
        {check && (
          <p className="sp-lede">Know this already? <Link href={`${journeyHome}/${level.n}/${check.id}`}>Try the check first.</Link> If you find every mistake, move on.</p>
        )}
        <LevelSteps level={{ n: level.n, can: level.can, steps: level.steps.map(({ id, title, kind }) => ({ id, title, kind })) }} home={journeyHome} />
      </div>
    </div>
  );
}
