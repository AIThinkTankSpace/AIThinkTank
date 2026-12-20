import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Young_Serif, Atkinson_Hyperlegible, Caveat } from "next/font/google";
import { rolePages, rolePageIds } from "@/lib/role-pages";
import PracticeChat from "@/components/role/PracticeChat";
import CopyButton from "@/components/role/CopyButton";
import WorryPicker from "@/components/role/WorryPicker";
import FeelingCheck from "@/components/role/FeelingCheck";
import { Teacup, Envelope, Pencil, Calendar, Plant, House, SpeechQuestion, Sparkle, Heart } from "@/components/role/Doodles";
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
      <div className="rp-scene">
        <Teacup className="rp-doodle" style={{ width: 130, left: "37%", top: 590, transform: "rotate(-8deg)" }} />
        <Plant className="rp-doodle rp-doodle-wide" style={{ width: 128, left: "44%", top: 40, transform: "rotate(6deg)" }} />
        <Sparkle className="rp-doodle rp-doodle-wide" style={{ width: 54, right: "6%", top: 70 }} />
        <Sparkle className="rp-doodle rp-doodle-wide" style={{ width: 35, left: "47%", top: 520 }} />
        <Heart className="rp-doodle rp-doodle-wide" style={{ width: 74, right: "4%", top: 560, transform: "rotate(10deg)" }} />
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
      </div>

      <section className="rp-band rp-band-sun">
        <SpeechQuestion className="rp-doodle" style={{ width: 192, right: "6%", top: 40, transform: "rotate(6deg)" }} />
        <Sparkle className="rp-doodle rp-doodle-wide" style={{ width: 45, left: "4%", bottom: 50 }} />
        <div className="rp-wrap">
          <h2>What worries you about AI?</h2>
          <p className="rp-intro">Many people feel the same. Tap the one that is most true for you.</p>
          <WorryPicker worries={page.worries} role={page.id} />
        </div>
      </section>

      <section className="rp-band rp-band-ink">
        <Sparkle className="rp-doodle" style={{ width: 48, right: "8%", top: 60 }} />
        <Sparkle className="rp-doodle rp-doodle-wide" style={{ width: 29, right: "14%", top: 110 }} />
        <Sparkle className="rp-doodle rp-doodle-wide" style={{ width: 38, left: "3%", bottom: 60 }} />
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
        <Envelope className="rp-doodle rp-doodle-wide" style={{ width: 100, left: "1%", bottom: 8, transform: "rotate(-10deg)" }} />
        <Calendar className="rp-doodle rp-doodle-wide" style={{ width: 144, right: "3%", bottom: 40, transform: "rotate(8deg)" }} />
        <Pencil className="rp-doodle rp-doodle-wide" style={{ width: 192, left: "40%", bottom: 24, transform: "rotate(-4deg)" }} />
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
          <House className="rp-doodle" style={{ width: 150, right: "3%", bottom: 24, transform: "rotate(4deg)" }} />
          <Heart className="rp-doodle rp-doodle-wide" style={{ width: 64, left: "46%", bottom: 40 }} />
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
        <Teacup className="rp-doodle rp-doodle-wide" style={{ width: 134, left: "8%", top: 70, transform: "rotate(6deg)" }} />
        <Plant className="rp-doodle rp-doodle-wide" style={{ width: 112, right: "9%", bottom: 60 }} />
        <div className="rp-wrap">
          <h2>How do you feel now?</h2>
          <FeelingCheck feelings={page.feelings} role={page.id} />
          <p className="rp-end-text">{page.end.text}</p>
          <Link className="rp-btn" href="/#tip">See this week&apos;s tip</Link>
          <p className="rp-end-links">
            Not a {page.roleName.toLowerCase()}? <Link href="/">Choose another role</Link>.
          </p>
        </div>
      </section>
    </div>
  );
}
