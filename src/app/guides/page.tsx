import type { Metadata } from "next";
import Link from "next/link";
import { getArticlesByCategory, type Category } from "@/lib/articles";
import { getInteractivesByCategory } from "@/lib/interactive-config";
import { mainNav } from "@/lib/nav";

export const metadata: Metadata = {
  title: "All Guides and Activities",
  description: "Every AI Think Tank guide and activity in one place: home and family, studying, work and business.",
  alternates: { canonical: "https://www.aithinktank.space/guides" },
};

const groups: { category: Category; name: string; text: string; extra?: { label: string; href: string }[] }[] = [
  { category: "ai-for-kids", name: "Home and family", text: "For parents, grandparents and children." },
  {
    category: "ai-for-teens",
    name: "Studying",
    text: "For students, and the teachers who help them.",
    extra: [{ label: "Homework checker: is this AI use OK?", href: "/tools/homework-zone" }],
  },
  { category: "ai-for-corporates", name: "Work and business", text: "For people at work. Some of these are written for managers." },
];

export default function GuidesPage() {
  return (
    <div className="sp">
      <div className="sp-wrap sp-narrow">
        <h1>All guides</h1>
        <p className="sp-lede">
          You do not need to read all of these. If you are new, <Link href={mainNav[0].href}>start with this week&apos;s step</Link>.
          Or open the part you need.
        </p>
        <div className="sp-folds">
          {groups.map((g) => (
            <details key={g.category}>
              <summary>{g.name}</summary>
              <div className="sp-fold">
                <p>{g.text}</p>
                <h2>To read</h2>
                <ul className="sp-list">
                  {getArticlesByCategory(g.category).map((a) => (
                    <li key={a.slug}>
                      <Link href={`/${g.category}/${a.slug}`}>{a.title}</Link>
                    </li>
                  ))}
                </ul>
                <h2>To try</h2>
                <ul className="sp-list">
                  {(g.extra ?? []).map((e) => (
                    <li key={e.href}>
                      <Link href={e.href}>{e.label}</Link>
                    </li>
                  ))}
                  {getInteractivesByCategory(g.category).map((i) => (
                    <li key={i.slug}>
                      <Link href={`/${g.category}/explore/${i.slug}`}>{i.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
