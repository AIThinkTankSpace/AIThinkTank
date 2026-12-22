import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Learn AI With Your Child: Games and Simple Guides",
  description:
    "Short AI games to play with your child, and simple guides on safety and screen time. You do not need to know AI first. No sign-up.",
  alternates: { canonical: "https://www.aithinktank.space/with-your-child" },
};

const play = [
  { title: "Spot the AI", text: "Find where AI hides in everyday life.", time: "4 minutes", href: "/ai-for-kids/explore/spot-the-ai" },
  { title: "How does AI learn?", text: "Tap through a short story together.", time: "5 minutes", href: "/ai-for-kids/explore/how-ai-learns" },
  { title: "What kind of AI explorer are you?", text: "A fun quiz. Take turns.", time: "3 minutes", href: "/ai-for-kids/explore/ai-explorer-quiz" },
];

const groups = [
  {
    title: "When you want to keep them safe",
    links: [
      { label: "Is ChatGPT safe for children?", href: "/ai-for-kids/is-chatgpt-safe-for-children" },
      { label: "How to set safety controls on AI apps", href: "/ai-for-kids/parental-controls-for-ai-apps" },
      { label: "AI and screen time", href: "/ai-for-kids/ai-and-screen-time-finding-the-balance" },
    ],
  },
  {
    title: "When they ask you a question",
    links: [
      { label: "How to explain AI to a 10-year-old", href: "/ai-for-kids/how-to-explain-ai-to-a-10-year-old" },
      { label: "Where your child already uses AI", href: "/ai-for-kids/what-is-ai-and-how-kids-use-it-everyday" },
      { label: "Talking about right and wrong with AI", href: "/ai-for-kids/teaching-kids-ai-ethics-right-and-wrong" },
    ],
  },
];

export default function WithYourChildPage() {
  return (
    <div className="sp wash">
      <div className="sp-wrap">
        <div className="sp-split sp-split-mid">
          <div>
            <h1>Learn it together.</h1>
            <p className="sp-lede">
              You do not have to know AI before your child does. Sit next to them, play a short game, and find out at the
              same time.
            </p>
            <Link className="sp-btn" href={play[0].href}>
              Play the first game
            </Link>
          </div>
          <div className="sp-pic">
            <Image
              src="/pictures/with-your-child.webp"
              alt="A father and daughter laughing at a phone together at a kitchen table"
              fill
              sizes="(max-width: 860px) 100vw, 560px"
              priority
            />
          </div>
        </div>

        <section className="sp-sun">
          <h2>Three games to play side by side</h2>
          <ul className="sp-play">
            {play.map((g) => (
              <li key={g.href}>
                <Link href={g.href}>{g.title}</Link>
                <span>{g.text}</span>
                <span className="sp-time">{g.time}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="sp-two">
          {groups.map((g) => (
            <section key={g.title}>
              <h2>{g.title}</h2>
              <ul className="sp-list">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
