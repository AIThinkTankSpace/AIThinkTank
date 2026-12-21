import type { Metadata } from "next";
import RolePicker from "@/components/role/RolePicker";

export const metadata: Metadata = {
  title: "AI Help for You: Homemakers, Teachers, Office Workers and More",
  description: "Choose who you are and get a few simple guides to start with AI. Free to read, no sign-up.",
  alternates: { canonical: "https://www.aithinktank.space/for" },
};

export default function ForYouPage() {
  return (
    <div className="sp">
      <div className="sp-wrap">
        <h1>People like you are learning this too.</h1>
        <p className="sp-lede">Tap the picture that is most like you. We will show you where to start.</p>
        <RolePicker />
      </div>
    </div>
  );
}
