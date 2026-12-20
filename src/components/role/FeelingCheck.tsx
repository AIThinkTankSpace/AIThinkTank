"use client";

import { useState } from "react";
import type { Feeling } from "@/lib/role-pages";
import { Face } from "./Doodles";

export default function FeelingCheck({ feelings, role }: { feelings: Feeling[]; role: string }) {
  const [picked, setPicked] = useState<string | null>(null);
  const f = feelings.find((x) => x.id === picked);

  return (
    <div>
      <div className="rp-faces" role="group" aria-label="How do you feel now?">
        {feelings.map((x) => (
          <button
            key={x.id}
            type="button"
            className="rp-face"
            aria-pressed={picked === x.id}
            onClick={() => {
              setPicked(x.id);
              if (typeof window !== "undefined" && typeof window.gtag === "function") {
                window.gtag("event", "feeling_check", { role, feeling: x.id });
              }
            }}
          >
            <Face kind={x.face} className="rp-face-svg" />
            <span>{x.label}</span>
          </button>
        ))}
      </div>
      <p className="rp-face-reply" aria-live="polite">{f ? f.reply : ""}</p>
    </div>
  );
}
