import Image from "next/image";
import Link from "next/link";
import RolePicker from "@/components/role/RolePicker";
import { roles, tipOfTheWeek } from "@/lib/roles";
import { currentStep } from "@/lib/small-steps";

export default function Home() {
  return (
    <div className="sp hm">
      {/* This week's step */}
      <section className="hm-wrap hm-hero">
        <div>
          <h1>
            AI feels big.
            <br />
            Let&apos;s take small steps.
          </h1>
          <p className="sp-lede">
            Understand one thing about AI each week, in plain words. Then show it to your family.
          </p>
          <Link href={`/small-steps/${currentStep.id}`} className="sp-btn hm-start">
            Start this week&apos;s step
          </Link>
          <p className="hm-fine">3 minutes. Free to read. No sign-up.</p>
        </div>
        <Link href={`/small-steps/${currentStep.id}`} className="hm-card">
          <span className="sp-pic">
            <Image src={currentStep.cover} alt="A family laughing together at the table while the mother reads from her phone" fill sizes="(max-width: 860px) 100vw, 560px" priority />
          </span>
          <span className="hm-card-text">
            <span className="sp-time">This week</span>
            <strong>{currentStep.title}</strong>
          </span>
        </Link>
      </section>

      {/* For you */}
      <section className="hm-for">
        <div className="hm-wrap">
          <h2>Which one is most like you?</h2>
          <p>Tap a picture. We will show you where to start.</p>
          <RolePicker first={8} />
          <Link className="sp-btn hm-more" href="/for">See all {roles.length} people</Link>
        </div>
      </section>

      {/* With your child + tip */}
      <section className="hm-wrap hm-child">
        <div className="sp-pic">
          <Image src="/pictures/with-your-child.webp" alt="A father and daughter laughing at a phone together" fill sizes="(max-width: 860px) 100vw, 560px" />
        </div>
        <div>
          <h2>Learn it with your child</h2>
          <p className="sp-lede">Short games to play side by side. You do not need to know AI first.</p>
          <Link href="/with-your-child" className="sp-btn">
            See the games
          </Link>
        </div>
      </section>

      <section id="tip" className="hm-wrap hm-tip-wrap">
        <div className="hm-tip">
          <div>
            <p className="sp-time">Tip of the week</p>
            <h2>{tipOfTheWeek.title}</h2>
          </div>
          <ol>
            {tipOfTheWeek.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
