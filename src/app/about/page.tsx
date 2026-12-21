import type { Metadata } from "next";
import Link from "next/link";
import { mainNav } from "@/lib/nav";

export const metadata: Metadata = {
  title: "About Us: AI, Explained Kindly",
  description:
    "AI Think Tank is for ordinary adults who feel left behind by AI: homemakers, teachers, government employees, shop owners and more.",
  alternates: { canonical: "https://www.aithinktank.space/about" },
};

export default function AboutPage() {
  return (
    <div className="sp">
      <div className="sp-wrap sp-narrow sp-text">
        <h1>AI is for you too.</h1>
        <p className="sp-lede">
          Everyone seems to be talking about AI. Your children, your friends, the news. If you sometimes stay quiet because
          you are not sure what it means, this place is for you.
        </p>

        <h2>Who we help</h2>
        <p>
          Homemakers. Teachers. Government employees. Shop owners. Grandparents. People who do not need AI to get a job, but
          who want to understand it and feel part of the conversation.
        </p>

        <h2>How we do it</h2>
        <p>
          One small step at a time. Each step takes about 3 minutes. You learn one idea, get one sentence you can say, and
          one small thing to show your family.
        </p>
        <p>We use plain words. We also tell you what AI gets wrong, and what you should never type into it.</p>

        <h2>What we promise</h2>
        <ul className="sp-promise">
          <li>You can read everything here without signing up.</li>
          <li>If we ever charge for something, you will see the price before you start.</li>
          <li>We never ask children for their email.</li>
          <li>We will not try to scare you or rush you.</li>
        </ul>

        <p>The paintings on our pages were made with the help of AI.</p>

        <Link className="sp-btn" href={mainNav[0].href}>
          Try this week&apos;s step
        </Link>
      </div>
    </div>
  );
}
