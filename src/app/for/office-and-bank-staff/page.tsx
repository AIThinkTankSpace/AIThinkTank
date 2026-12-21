import type { Metadata } from "next";
import Image from "next/image";
import { levelZero, officePath } from "@/lib/paths/office";
import { CardLink, StartButton, StepList } from "@/components/path/PathOverview";
import "./path.css";

const url = `https://www.aithinktank.space${officePath.href}`;
const title = "AI for Office and Bank Staff: 12 Free Small Steps";
const description =
  "Learn what AI is in plain words. 12 steps of about 3 minutes each for office, bank and government staff. Free, no sign-up.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url },
};

export default function OfficePathPage() {
  return (
    <div className="sp hm">
      <div className="hm-wrap hm-hero">
        <div>
          <h1>AI for office and bank staff</h1>
          <p className="sp-lede">
            Next time a colleague talks about AI, you will know what to say. 12 small steps, about 3 minutes each.
          </p>
          <StartButton weeks={levelZero} home={officePath.href} />
          <p className="hm-fine">Free. No sign-up. Go at your own pace.</p>
        </div>
        <div className="pt-pair">
          <div><Image src="/roles/government-employee.webp" alt="A man in a blue shirt at an office desk with files" fill sizes="(max-width: 860px) 50vw, 260px" priority /></div>
          <div><Image src="/roles/office-worker.webp" alt="A man working at a desk with a tablet and a notebook" fill sizes="(max-width: 860px) 50vw, 260px" priority /></div>
        </div>
      </div>

      <div className="pt-level">
        <div className="hm-wrap">
          <h2>Level <span className="pt-zero">0</span>: I know what AI is</h2>
          <p className="sp-lede">Three steps a week is plenty. You can also start with the one you like.</p>
          <StepList weeks={levelZero} home={officePath.href} />
        </div>
      </div>

      <div className="hm-wrap pt-end">
        <section id="desk-card" className="pt-card">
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
          <h2>What comes next</h2>
          <ul className="pt-next">
            <li><b>Level 1: I asked it something.</b> Emails, long notices and one Excel formula. Free. Coming next.</li>
            <li><b>Level 2: I know when it is wrong.</b> How to check what AI tells you. This will be a paid level. You will see the price before you start.</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
