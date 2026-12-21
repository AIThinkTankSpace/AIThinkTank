import type { Metadata } from "next";
import Image from "next/image";
import RoleList from "@/components/role/RoleList";

export const metadata: Metadata = {
  title: "AI Help for You: Homemakers, Teachers, Office Workers and More",
  description: "Choose who you are and get a few simple guides to start with AI. Free to read, no sign-up.",
  alternates: { canonical: "https://www.aithinktank.space/for" },
};

export default function ForYouPage() {
  return (
    <div className="sp">
      <div className="sp-wrap sp-split">
        <div className="sp-side">
          <h1>People like you are learning this too.</h1>
          <p className="sp-lede">Tap the one that sounds most like you. We will show you where to start.</p>
          <div className="sp-pic sp-pic-people">
            <Image
              src="/pictures/people.webp"
              alt="Four adults at home, each reading calmly on a tablet"
              fill
              sizes="(max-width: 860px) 100vw, 520px"
              priority
            />
          </div>
        </div>
        <RoleList />
      </div>
    </div>
  );
}
