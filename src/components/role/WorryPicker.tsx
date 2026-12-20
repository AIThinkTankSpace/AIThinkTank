"use client";

import { useState } from "react";
import type { Worry } from "@/lib/role-pages";

export default function WorryPicker({ worries, role }: { worries: Worry[]; role: string }) {
  const [picked, setPicked] = useState<string | null>(null);
  const w = worries.find((x) => x.id === picked);

  return (
    <div className="rp-worry">
      <div className="rp-worry-chips" role="group" aria-label="Pick your worry">
        {worries.map((x) => (
          <button
            key={x.id}
            type="button"
            className="rp-worry-chip"
            aria-pressed={picked === x.id}
            onClick={() => {
              setPicked(x.id);
              if (typeof window !== "undefined" && typeof window.gtag === "function") {
                window.gtag("event", "worry_pick", { role, worry: x.id });
              }
            }}
          >
            {x.label}
          </button>
        ))}
      </div>
      <div className="rp-worry-reply" aria-live="polite">
        {w ? (
          <>
            <p className="rp-worry-you">You said: “{w.label}.”</p>
            <p className="rp-worry-answer">{w.reply}</p>
          </>
        ) : (
          <p className="rp-worry-wait rp-hand">Tap one. We will answer it.</p>
        )}
      </div>
    </div>
  );
}
