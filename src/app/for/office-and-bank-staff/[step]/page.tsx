import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { levelZeroSteps, officePath } from "@/lib/paths/office";
import PathStepFlow from "@/components/path/PathStepFlow";
import "@/app/small-steps/[step]/small-step.css";
import "../path.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return levelZeroSteps.map((s) => ({ step: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ step: string }> }): Promise<Metadata> {
  const { step } = await params;
  const s = levelZeroSteps.find((x) => x.id === step);
  if (!s) return {};
  return {
    title: `${s.title.replace(/\?$/, "")}: AI for Office and Bank Staff`,
    description: `${s.question} A free step of about 3 minutes, in plain words.`,
    alternates: { canonical: `https://www.aithinktank.space${officePath.href}/${s.id}` },
    // Short interactive steps. The path page is the one to find in search.
    robots: { index: false, follow: true },
  };
}

export default async function PathStepPage({ params }: { params: Promise<{ step: string }> }) {
  const { step } = await params;
  const n = levelZeroSteps.findIndex((x) => x.id === step);
  if (n < 0) notFound();
  const next = levelZeroSteps[n + 1];
  return (
    <div className="ss-page">
      <PathStepFlow
        key={step}
        step={levelZeroSteps[n]}
        number={n + 1}
        total={levelZeroSteps.length}
        home={officePath.href}
        next={next && { href: `${officePath.href}/${next.id}`, title: next.title }}
      />
    </div>
  );
}
