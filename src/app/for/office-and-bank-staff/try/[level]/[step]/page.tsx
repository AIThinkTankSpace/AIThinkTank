import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getJourney, journeyHome } from "@/lib/paths/journey";
import JourneyStepFlow from "@/components/path/JourneyStepFlow";
import "@/app/small-steps/[step]/small-step.css";
import "../../../path.css";
import "../../journey.css";

export const metadata: Metadata = { title: "The Full Journey: Testers Only", robots: { index: false, follow: false } };

export default async function JourneyStepPage({ params }: { params: Promise<{ level: string; step: string }> }) {
  const levels = await getJourney();
  if (!levels) redirect(journeyHome);
  const { level: ln, step: id } = await params;
  const level = levels.find((l) => String(l.n) === ln);
  const at = level?.steps.findIndex((s) => s.id === id) ?? -1;
  if (!level || at < 0) notFound();
  const next = level.steps[at + 1];
  const after = levels.find((l) => l.n === level.n + 1);
  const home = `${journeyHome}/${level.n}`;
  return (
    <div className="ss-page">
      <JourneyStepFlow
        key={id}
        step={level.steps[at]}
        level={`Level ${level.n}`}
        ids={level.steps.map((s) => s.id)}
        home={home}
        next={next && { href: `${home}/${next.id}`, title: next.title }}
        end={{
          note: `You finished Level ${level.n}. ${level.can}.`,
          main: after ? { href: `${journeyHome}/${after.n}/${after.steps[0].id}`, label: `Start Level ${after.n}` } : { href: journeyHome, label: "See all I can do" },
          other: { href: journeyHome, label: "That is enough for today" },
        }}
      />
    </div>
  );
}
