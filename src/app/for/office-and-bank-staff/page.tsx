import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { levelOne, levelZero, officePath, outline } from "@/lib/paths/office";
import { officeLevelTwo, paymentsOpen } from "@/lib/products";
import InstallApp from "@/components/path/InstallApp";
import { CardLink, StartButton, StepList } from "@/components/path/PathOverview";
import "./path.css";

const url = `https://www.aithinktank.space${officePath.href}`;
const title = "AI for Office and Bank Staff: Free Small Steps";
const description =
  "Learn what AI is in plain words. Small steps of about 3 minutes each for office, bank and government staff. Free, no sign-up.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url },
};

const posters = [
  { file: "five-things-office", label: "5 things to ask AI" },
  { file: "noticeboard-office", label: "What never to paste" },
  { file: "check-ai-office", label: "Check AI in 3 steps" },
];

export default function OfficePathPage() {
  const zero = outline(levelZero);
  const one = outline(levelOne);
  return (
    <div className="sp hm">
      <div className="hm-wrap hm-hero">
        <div>
          <h1>AI for office and bank staff</h1>
          <p className="sp-lede">
            Next time a colleague talks about AI, you will know what to say. Small steps, about 3 minutes each.
          </p>
          <StartButton levels={[zero, one]} home={officePath.href} />
          <p className="hm-fine">Levels 0 and 1 are free. No sign-up. Go at your own pace.</p>
        </div>
        <div className="pt-pair">
          <div><Image src="/roles/government-employee.webp" alt="A man in a blue shirt at an office desk with files" fill sizes="(max-width: 860px) 50vw, 260px" priority /></div>
          <div><Image src="/roles/office-worker.webp" alt="A man working at a desk with a tablet and a notebook" fill sizes="(max-width: 860px) 50vw, 260px" priority /></div>
        </div>
      </div>

      <div className="pt-level">
        <div className="hm-wrap">
          <h2>Level <span className="pt-zero">0</span>: I know what AI is</h2>
          <p className="sp-lede">Free. Three steps a week is plenty. You can also start with the one you like.</p>
          <StepList weeks={zero} home={officePath.href} />
        </div>
      </div>

      <div className="pt-level pt-alt">
        <div className="hm-wrap">
          <h2>Level 1: I asked it something</h2>
          <p className="sp-lede">Free. Emails, long notices and one Excel formula. Use your own phone and made-up examples, never real office papers.</p>
          <StepList weeks={one} home={officePath.href} />
        </div>
      </div>

      <div className="pt-level pt-dark">
        <div className="hm-wrap">
          <h2>Level 2: I know when it is wrong</h2>
          <p className="sp-lede">12 steps to catch invented rules, missing words and promises nobody made. {officeLevelTwo.price}, paid once.{paymentsOpen ? "" : " Opens soon."}</p>
          <Link className="sp-btn" href={officeLevelTwo.href}>See what is inside</Link>
        </div>
      </div>

      <div className="hm-wrap pt-end">
        <section id="print" className="pt-card">
          <Image src="/printables/desk-card-preview.webp" alt="A desk card with a line for your name, and the words: is learning AI, one small step at a time" width={1240} height={531} sizes="(max-width: 860px) 100vw, 560px" />
          <div>
            <h2>A card for your desk</h2>
            <p>Print it on one A4 page, write your name and fold. Your colleagues see your name. You see what to ask AI, and what never to type.</p>
            <div className="pt-btns">
              <CardLink file="desk-card-office-1.pdf" label="Card with a man" />
              <CardLink file="desk-card-office-2.pdf" label="Card with a woman" />
            </div>
          </div>
        </section>

        <section>
          <h2>Pages for the office wall</h2>
          <p>Free to print. Ask before you use an office noticeboard.</p>
          <ul className="pt-posters">
            {posters.map((p) => (
              <li key={p.file}>
                <Image src={`/printables/${p.file}-preview.webp`} alt="" width={620} height={877} sizes="(max-width: 860px) 45vw, 300px" />
                <CardLink file={`${p.file}.pdf`} label={p.label} />
              </li>
            ))}
          </ul>
        </section>

        <InstallApp />
      </div>
    </div>
  );
}
