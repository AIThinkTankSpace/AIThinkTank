"use client";

import { useEffect, useRef, useState } from "react";
import type { Convo } from "@/lib/role-pages";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export default function PracticeChat({ convos, role }: { convos: Convo[]; role: string }) {
  const [active, setActive] = useState<number | null>(null);
  const [typing, setTyping] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  function pick(i: number) {
    if (typing) return;
    setActive(i);
    setTyping(true);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timer.current = setTimeout(() => setTyping(false), reduce ? 50 : 1300);
    if (typeof window.gtag === "function") {
      window.gtag("event", "practice_chat_try", { role, question: convos[i].chip });
    }
  }

  const c = active === null ? null : convos[active];

  return (
    <div className="rp-phone" role="region" aria-label="Practice chat with AI">
      <div className="rp-screen">
        <div className="rp-screen-top">
          <span className="rp-dot-ai" aria-hidden="true">AI</span> Practice chat
        </div>
        <div className="rp-chat" aria-live="polite">
          {!c && <p className="rp-empty">This is how AI works. You ask. It answers. Pick a question below.</p>}
          {c && <div className="rp-msg rp-you">{c.you}</div>}
          {c && typing && (
            <div className="rp-typing" aria-label="AI is writing">
              <span /><span /><span />
            </div>
          )}
          {c && !typing && <div className="rp-msg rp-ai">{c.ai}</div>}
        </div>
        <div className="rp-chips">
          {convos.map((cv, i) => (
            <button
              key={cv.chip}
              type="button"
              className="rp-chip"
              aria-pressed={active === i}
              onClick={() => pick(i)}
            >
              {cv.chip}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
