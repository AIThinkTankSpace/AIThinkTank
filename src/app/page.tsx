import Image from "next/image";
import Link from "next/link";
import RolePicker from "@/components/role/RolePicker";
import { tipOfTheWeek } from "@/lib/roles";

export default function Home() {
  return (
    <div className="sp hm">
      {/* Who are you? The cards come first. */}
      <section className="sp-wrap hm-top">
        <h1>
          Not sure about AI?
          <br />
          Start with the work you already do.
        </h1>
        <p className="sp-lede">Tap the picture that is most like you. Small steps, plain words. Free, no sign-up.</p>
        <RolePicker />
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
