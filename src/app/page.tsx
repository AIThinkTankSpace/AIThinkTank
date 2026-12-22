import Image from "next/image";
import Link from "next/link";
import RolePicker from "@/components/role/RolePicker";
import { tipOfTheWeek } from "@/lib/roles";

export default function Home() {
  return (
    <div className="sp hm">
      {/* Who are you? The cards come first. */}
      <section className="hm-band">
        <div className="hm-wrap hm-band-in">
          <div className="hm-band-text">
            <h1>
              AI is moving fast.
              <br />
              You don&apos;t have to.
            </h1>
            <p>If AI makes you feel left behind, or a little afraid, you are not alone. Most people feel this way.</p>
            <p className="hm-band-promise">
              We will go slowly, together: one small step, a few minutes, in plain words. Start with the work you
              already do.
            </p>
            <ul className="hm-assure">
              <li>You are not late</li>
              <li>You cannot break it</li>
              <li>Go at your own pace</li>
            </ul>
          </div>
          <svg className="hm-stones" viewBox="0 0 420 420" aria-hidden="true" focusable="false">
            <ellipse cx="70" cy="360" rx="34" ry="15" />
            <ellipse cx="150" cy="300" rx="38" ry="17" />
            <ellipse cx="226" cy="236" rx="42" ry="19" />
            <ellipse cx="292" cy="166" rx="46" ry="21" />
            <ellipse cx="350" cy="88" rx="50" ry="23" />
          </svg>
        </div>
      </section>

      <section className="sp-wrap hm-top">
        <p className="hm-pick">Tap the picture that is most like you.</p>
        <p className="hm-fine hm-pick-fine">The first steps are free. No sign-up.</p>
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
