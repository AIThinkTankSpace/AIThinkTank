import Link from "next/link";
import RoleChooser from "@/components/RoleChooser";
import Image from "next/image";
import { tipOfTheWeek } from "@/lib/roles";
import { currentStep } from "@/lib/small-steps";

const firstSteps = [
  {
    title: "What is AI? Plain words",
    text: "Common AI words, explained simply.",
    href: "/ai-for-corporates/ai-glossary-in-plain-english",
  },
  {
    title: "Is AI safe for my child?",
    text: "What to watch for, and what to do.",
    href: "/ai-for-kids/is-chatgpt-safe-for-children",
  },
  {
    title: "Try AI with your child",
    text: "Small things to do together at home.",
    href: "/ai-for-kids/ai-projects-kids-can-try-at-home",
  },
];

const olderGuides = [
  { label: "Guides for families", href: "/ai-for-kids" },
  { label: "Guides for students", href: "/ai-for-teens" },
  { label: "Guides for work", href: "/ai-for-corporates" },
  { label: "Free tools", href: "/tools" },
];

export default function Home() {
  return (
    <div className="bg-stone-50 text-stone-800">
      {/* Welcome + I am a… */}
      <section className="px-4 sm:px-6 pt-16 pb-14 sm:pt-24 sm:pb-20">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-stone-900 leading-tight tracking-tight mb-5">
            AI feels big.
            <br />
            Let&apos;s take small steps.
          </h1>
          <p className="text-lg sm:text-xl text-stone-600 mb-10">
            AI, explained kindly. Free, simple help for grown-ups. No sign-up needed.
          </p>
          <RoleChooser />
        </div>
      </section>

      {/* This week's small step */}
      <section className="px-4 sm:px-6 pb-14">
        <Link
          href={`/small-steps/${currentStep.id}`}
          className="group max-w-5xl mx-auto grid sm:grid-cols-2 overflow-hidden rounded-3xl bg-[#FBE6B5] text-[#1E2A44] hover:shadow-lg transition-shadow"
        >
          <div className="relative h-56 sm:h-auto sm:min-h-[300px]">
            <Image src={currentStep.cover} alt="" fill sizes="(max-width: 640px) 100vw, 512px" className="object-cover" />
          </div>
          <div className="p-6 sm:p-10 flex flex-col justify-center">
            <p className="text-base text-[#4D5B78] mb-2">This week&apos;s small step · 3 minutes</p>
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight mb-3">{currentStep.title}</h2>
            <p className="text-lg text-[#4D5B78] mb-6">{currentStep.intro}</p>
            <span className="self-start px-6 py-3 rounded-xl bg-[#1E2A44] text-white text-lg font-semibold group-hover:bg-[#2A3A5C]">
              Start
            </span>
          </div>
        </Link>
      </section>

      {/* Free first steps */}
      <section className="px-4 sm:px-6 pb-14">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-stone-900 mb-2">Free first steps</h2>
          <p className="text-base text-stone-600 mb-6">Start with one. Each takes a few minutes.</p>
          <div className="grid gap-4 sm:grid-cols-3">
            {firstSteps.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="block bg-white border border-stone-200 rounded-2xl p-6 hover:border-teal-400 transition-colors"
              >
                <h3 className="text-lg font-semibold text-stone-900 mb-1">{s.title}</h3>
                <p className="text-base text-stone-600 mb-4">{s.text}</p>
                <span className="text-base font-medium text-teal-800">Read →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Kids */}
      <section className="px-4 sm:px-6 pb-14">
        <div className="max-w-5xl mx-auto bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h2 className="text-2xl font-bold text-amber-950 mb-1">For kids: play and learn</h2>
            <p className="text-base text-amber-900">
              Spot the AI picture, see how AI learns, and take a quiz. No sign-up.
            </p>
          </div>
          <Link
            href="/ai-for-kids/explore"
            className="shrink-0 text-center px-6 py-3 text-base font-semibold text-amber-950 bg-amber-200 rounded-xl hover:bg-amber-300 transition-colors"
          >
            Go to games
          </Link>
        </div>
      </section>

      {/* Tip of the week */}
      <section id="tip" className="px-4 sm:px-6 pb-14 scroll-mt-24">
        <div className="max-w-5xl mx-auto bg-white border border-stone-200 rounded-2xl p-6 sm:p-8">
          <p className="text-sm text-stone-500 mb-1">Tip of the week · {tipOfTheWeek.date}</p>
          <h2 className="text-2xl font-bold text-stone-900 mb-4">{tipOfTheWeek.title}</h2>
          <ol className="list-decimal pl-6 space-y-2 text-lg text-stone-700">
            {tipOfTheWeek.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </section>

      {/* Promise */}
      <section className="px-4 sm:px-6 pb-14">
        <div className="max-w-5xl mx-auto grid gap-4 sm:grid-cols-3 text-center">
          {[
            ["Free to read", "Every guide and game here is free."],
            ["No sign-up", "Just open a page and start."],
            ["Plain words", "We explain every AI word we use."],
          ].map(([t, d]) => (
            <div key={t} className="p-5">
              <h3 className="text-lg font-semibold text-stone-900 mb-1">{t}</h3>
              <p className="text-base text-stone-600">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Older guides */}
      <section className="px-4 sm:px-6 pb-20">
        <div className="max-w-5xl mx-auto border-t border-stone-200 pt-8">
          <p className="text-base text-stone-600 mb-3">Looking for all our guides?</p>
          <div className="flex flex-wrap gap-3">
            {olderGuides.map((g) => (
              <Link
                key={g.href}
                href={g.href}
                className="px-4 py-2 text-base text-stone-700 bg-white border border-stone-200 rounded-xl hover:border-teal-400 hover:text-teal-900 transition-colors"
              >
                {g.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
