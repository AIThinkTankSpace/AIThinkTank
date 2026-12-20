import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { rolePages, rolePageIds } from "@/lib/role-pages";

export const dynamicParams = false;

export function generateStaticParams() {
  return rolePageIds.map((role) => ({ role }));
}

export async function generateMetadata({ params }: { params: Promise<{ role: string }> }): Promise<Metadata> {
  const { role } = await params;
  const page = rolePages[role];
  if (!page) return {};
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: `https://www.aithinktank.space/for/${page.id}` },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url: `https://www.aithinktank.space/for/${page.id}`,
    },
  };
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-12">
      <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 mb-5">{title}</h2>
      {children}
    </section>
  );
}

export default async function RolePage({ params }: { params: Promise<{ role: string }> }) {
  const { role } = await params;
  const page = rolePages[role];
  if (!page) notFound();

  return (
    <div className="bg-stone-50 text-stone-800">
      <article className="max-w-3xl mx-auto px-4 sm:px-6 pt-12 pb-20 sm:pt-16">
        <nav className="text-base text-stone-500 mb-6">
          <Link href="/" className="hover:text-teal-800">Home</Link>
          <span aria-hidden="true"> / </span>
          <span>For you: {page.roleName}</span>
        </nav>

        <header className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-stone-900 leading-tight tracking-tight mb-5">
            {page.title}
          </h1>
          <p className="text-xl text-stone-700 leading-relaxed mb-3">{page.intro}</p>
          <p className="text-base text-stone-500">{page.readTime} · Free · No sign-up</p>
        </header>

        <Section title="What is AI? (2 minutes)">
          <div className="space-y-4 text-lg leading-relaxed text-stone-700">
            {page.whatIsAI.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Section>

        <Section title="3 safe things to try today">
          <p className="text-lg text-stone-700 mb-6">{page.tryToday.intro}</p>
          <ol className="space-y-5">
            {page.tryToday.items.map((item, i) => (
              <li key={item.title} className="bg-white border border-stone-200 rounded-2xl p-5 sm:p-6">
                <h3 className="text-xl font-semibold text-stone-900 mb-1">
                  {i + 1}. {item.title}
                </h3>
                <p className="text-lg text-stone-600 mb-4">{item.why}</p>
                <p className="text-sm font-medium text-stone-500 mb-1">Type this:</p>
                <p className="text-lg text-stone-800 bg-stone-100 rounded-xl px-4 py-3">{item.type}</p>
              </li>
            ))}
          </ol>
        </Section>

        {page.safety && (
          <Section title="Is AI safe for my child?">
            <div className="space-y-4 text-lg leading-relaxed text-stone-700 mb-6">
              {page.safety.yes.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <h3 className="text-xl font-semibold text-stone-900 mb-3">Things to watch for</h3>
            <ul className="list-disc pl-6 space-y-2 text-lg text-stone-700 mb-8">
              {page.safety.watch.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
            <div className="bg-teal-50 border border-teal-200 rounded-2xl p-5 sm:p-6">
              <h3 className="text-xl font-semibold text-teal-950 mb-3">5 family rules for AI</h3>
              <ol className="list-decimal pl-6 space-y-2 text-lg text-teal-950">
                {page.safety.rules.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ol>
              <p className="mt-4 text-base text-teal-900">Tip: read these rules with your child. Put them near the computer.</p>
            </div>
          </Section>
        )}

        <Section title="What AI cannot do">
          <ul className="space-y-3 text-lg text-stone-700">
            {page.cannotDo.map((c) => (
              <li key={c} className="flex gap-3">
                <span aria-hidden="true" className="text-teal-700">•</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Words on this page">
          <dl className="bg-white border border-stone-200 rounded-2xl divide-y divide-stone-200">
            {page.words.map((w) => (
              <div key={w.word} className="px-5 py-4 sm:flex sm:gap-4">
                <dt className="text-lg font-semibold text-stone-900 sm:w-32 shrink-0">{w.word}</dt>
                <dd className="text-lg text-stone-700">{w.meaning}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <section className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-stone-900 mb-5">Your next step</h2>
          <ul className="space-y-3">
            {page.next.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className="flex items-center justify-between gap-3 px-4 py-4 rounded-xl bg-stone-50 hover:bg-teal-50 transition-colors"
                >
                  <span>
                    <span className="block text-lg font-medium text-stone-900">{n.label}</span>
                    <span className="block text-base text-stone-600">{n.text}</span>
                  </span>
                  <span aria-hidden="true" className="text-teal-700 text-xl">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-base text-stone-600">
            Not a parent? <Link href="/" className="text-teal-800 underline underline-offset-2">Choose another role</Link>.
          </p>
        </section>
      </article>
    </div>
  );
}
