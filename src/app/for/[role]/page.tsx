import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Young_Serif, Atkinson_Hyperlegible, Caveat } from "next/font/google";
import { rolePages, rolePageIds } from "@/lib/role-pages";
import PracticeChat from "@/components/role/PracticeChat";
import CopyButton from "@/components/role/CopyButton";
import "./role-page.css";

const serif = Young_Serif({ weight: "400", subsets: ["latin"], variable: "--font-rp-serif", display: "swap" });
const sans = Atkinson_Hyperlegible({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-rp-sans", display: "swap" });
const hand = Caveat({ weight: ["500", "700"], subsets: ["latin"], variable: "--font-rp-hand", display: "swap" });

export const dynamicParams = false;

export function generateStaticParams() {
  return rolePageIds.map((role) => ({ role }));
}

export async function generateMetadata({ params }: { params: Promise<{ role: string }> }): Promise<Metadata> {
  const { role } = await params;
  const page = rolePages[role];
  if (!page) return {};
  const url = `https://www.aithinktank.space/for/${page.id}`;
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: page.metaTitle, description: page.metaDescription, url },
  };
}

export default async function RolePage({ params }: { params: Promise<{ role: string }> }) {
  const { role } = await params;
  const page = rolePages[role];
  if (!page) notFound();

  return (
    <div className={`rp ${serif.variable} ${sans.variable} ${hand.variable}`}>
      <div className="rp-wrap">
        <div className="rp-hero">
          <div>
            <p className="rp-crumb">
              <Link href="/">Home</Link> / For you: {page.roleName}
            </p>
            <h1>
              {page.headline} <span className="rp-mark">{page.headlineMark}</span>
            </h1>
            <p className="rp-lede">{page.lede}</p>
            <ul className="rp-promises">
              {page.promises.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          <div className="rp-phone-zone">
            <PracticeChat convos={page.convos} role={page.id} />
            <p className="rp-note rp-hand" aria-hidden="true">That&apos;s all AI is. You type, it answers.</p>
          </div>
        </div>
      </div>

      <section className="rp-band rp-band-ink">
        <div className="rp-wrap">
          <h2>Your small steps</h2>
          <p className="rp-intro">Do one step at a time. Come back when you are ready for the next.</p>
          <ol className="rp-path">
            {page.steps.map((s, i) => (
              <li key={s.title} className={`rp-stop${i === 0 ? " rp-stop-now" : ""}`}>
                <div className="rp-pin" aria-hidden="true">{i + 1}</div>
                <span className="rp-when rp-hand">{s.when}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="rp-band">
        <div className="rp-wrap rp-helps">
          <div>
            <h2>Three everyday helps</h2>
            <p className="rp-intro">
              Copy the words. Paste them into ChatGPT, Gemini or any AI app. Change them to fit your life.
            </p>
            <ul className="rp-help-list">
              {page.helps.map((h) => (
                <li key={h.title}>
                  <h3>{h.title}</h3>
                  <div className="rp-say">
                    <q>{h.say}</q>
                    <CopyButton text={h.say} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="rp-wrong">
            <h3>AI can be wrong</h3>
            <p>{page.wrong.text}</p>
            <div className="rp-mini">
              <span className="rp-circle rp-hand" aria-hidden="true">check this!</span>
              <strong>You:</strong> {page.wrong.you}
              <br />
              <span className="rp-mini-ai"><strong>AI:</strong> {page.wrong.ai}</span>
            </div>
            <p>{page.wrong.after}</p>
          </div>
        </div>
      </section>

      {page.family && (
        <section className="rp-band rp-band-leaf">
          <div className="rp-wrap rp-child">
            <div className="rp-fridge">
              <h3>Our AI rules</h3>
              <ol>
                {page.family.rules.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ol>
            </div>
            <div>
              <h2>{page.family.title}</h2>
              <p className="rp-intro">{page.family.text}</p>
              <div className="rp-btns">
                <Link className="rp-btn" href="/ai-for-kids/explore">Play AI games together</Link>
                <Link className="rp-btn rp-btn-ghost" href="/ai-for-kids/is-chatgpt-safe-for-children">Read the safety guide</Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="rp-end">
        <div className="rp-wrap">
          <h2>{page.end.title}</h2>
          <p>{page.end.text}</p>
          <Link className="rp-btn" href="/#tip">See this week&apos;s tip</Link>
          <p className="rp-end-links">
            Not a {page.roleName.toLowerCase()}? <Link href="/">Choose another role</Link>.
          </p>
        </div>
      </section>
    </div>
  );
}
