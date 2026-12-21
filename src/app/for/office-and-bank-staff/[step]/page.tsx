import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { levelOneSteps, levelZeroSteps, officePath } from "@/lib/paths/office";
import { officeLevelTwo, paymentsOpen } from "@/lib/products";
import PathStepFlow from "@/components/path/PathStepFlow";
import "@/app/small-steps/[step]/small-step.css";
import "../path.css";

const home = officePath.href;

const levels = [
  {
    name: "Level 0",
    steps: levelZeroSteps,
    end: {
      note: "You finished Level 0. Print a card for your desk, or go on to Level 1. Both are free.",
      main: { href: `${home}/${levelOneSteps[0].id}`, label: "Start Level 1" },
      other: { href: `${home}#print`, label: "Get your desk card" },
    },
  },
  {
    name: "Level 1",
    steps: levelOneSteps,
    end: {
      note: `You finished Level 1. Level 2 teaches you to spot when AI is wrong. ${officeLevelTwo.price}, paid once.${paymentsOpen ? "" : " It opens soon."} Everything you have used so far stays free.`,
      main: { href: officeLevelTwo.href, label: "See Level 2" },
      other: { href: `${home}#print`, label: "Not now. Get my free page to print" },
    },
  },
];

function find(id: string) {
  const level = levels.find((l) => l.steps.some((s) => s.id === id));
  return level && { level, n: level.steps.findIndex((s) => s.id === id) };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return levels.flatMap((l) => l.steps).map((s) => ({ step: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ step: string }> }): Promise<Metadata> {
  const { step } = await params;
  const f = find(step);
  if (!f) return {};
  const s = f.level.steps[f.n];
  return {
    title: `${s.title.replace(/\?$/, "")}: AI for Office and Bank Staff`,
    description: `${s.question} A free step of about 3 minutes, in plain words.`,
    alternates: { canonical: `https://www.aithinktank.space${home}/${s.id}` },
    // Short interactive steps. The path page is the one to find in search.
    robots: { index: false, follow: true },
  };
}

export default async function PathStepPage({ params }: { params: Promise<{ step: string }> }) {
  const { step } = await params;
  const f = find(step);
  if (!f) notFound();
  const { level, n } = f;
  const next = level.steps[n + 1];
  return (
    <div className="ss-page">
      <PathStepFlow
        key={step}
        step={level.steps[n]}
        level={level.name}
        ids={level.steps.map((s) => s.id)}
        home={home}
        next={next && { href: `${home}/${next.id}`, title: next.title }}
        end={level.end}
      />
    </div>
  );
}
