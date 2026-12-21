import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StepFlow from "@/components/steps/StepFlow";
import { smallSteps } from "@/lib/small-steps";
import "./small-step.css";


export const dynamicParams = false;

export function generateStaticParams() {
  return smallSteps.map((s) => ({ step: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ step: string }> }): Promise<Metadata> {
  const { step } = await params;
  const s = smallSteps.find((x) => x.id === step);
  if (!s) return {};
  const url = `https://www.aithinktank.space/small-steps/${s.id}`;
  return {
    title: `${s.title} A 3-Minute Small Step`,
    description: `${s.intro} Free, simple, no sign-up.`,
    alternates: { canonical: url },
    openGraph: { title: s.title, description: s.intro, url, images: [{ url: s.cover }] },
  };
}

export default async function SmallStepPage({ params }: { params: Promise<{ step: string }> }) {
  const { step } = await params;
  const s = smallSteps.find((x) => x.id === step);
  if (!s) notFound();
  return (
    <main className="ss-page">
      <StepFlow step={s} />
    </main>
  );
}
