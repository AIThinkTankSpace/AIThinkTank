"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Focus } from "@/lib/focus";
import { officePath, officeFree } from "@/lib/paths/office";
import { officeLevelTwo, paymentsOpen } from "@/lib/products";
import { StartButton } from "@/components/path/PathOverview";

const TABS = [
  // An open book
  { id: "words", label: "Words to know", icon: "M12 6c-2-1.6-5-2-9-2v14c4 0 7 .4 9 2 2-1.6 5-2 9-2V4c-4 0-7 .4-9 2zm0 0v14" },
  // A public building
  { id: "uses", label: "How it is used", icon: "M3 9l9-6 9 6zM5 9v8M10 9v8M14 9v8M19 9v8M3 20h18" },
  // A printer
  { id: "prints", label: "Things to print", icon: "M7 8V3h10v5M7 17H4V8h16v9h-3M7 13h10v8H7z" },
  // A small flag
  { id: "start", label: "Start learning", icon: "M6 21V4M6 4h12l-3 4 3 4H6" },
] as const;

type TabId = (typeof TABS)[number]["id"];

function track(event: string, params: Record<string, string>) {
  if (typeof window.gtag === "function") window.gtag("event", event, params);
}

export default function FocusPanel({ role, focus }: { role: string; focus: Focus }) {
  const [tab, setTab] = useState<TabId>("words");
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  function open(id: TabId) {
    setTab(id);
    track("focus_tab", { role, tab: id });
  }

  const next = TABS[TABS.findIndex((t) => t.id === tab) + 1];

  function onKey(e: React.KeyboardEvent) {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const i = TABS.findIndex((t) => t.id === tab);
    const to = TABS[(i + step + TABS.length) % TABS.length].id;
    open(to);
    refs.current[to]?.focus();
  }

  return (
    <>
      <div className="fp-tabs" role="tablist" aria-label="Choose what to see" onKeyDown={onKey}>
        {TABS.map((t) => (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[t.id] = el;
            }}
            type="button"
            role="tab"
            id={`fp-tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls="fp-body"
            tabIndex={tab === t.id ? 0 : -1}
            onClick={() => open(t.id)}
          >
            <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={t.icon} />
            </svg>
            {t.label}
          </button>
        ))}
      </div>

      <div id="fp-body" className="fp-body" role="tabpanel" aria-labelledby={`fp-tab-${tab}`}>
        {tab === "words" && (
          <dl className="fp-words">
            {focus.words.map((w) => (
              <div key={w.term}>
                <dt>{w.term}</dt>
                <dd>{w.meaning}</dd>
                <dd className="fp-soft">{w.atWork}</dd>
              </div>
            ))}
          </dl>
        )}

        {tab === "uses" && (
          <>
            <h3>{focus.usesTitle}</h3>
            <ul className="fp-uses">
              {focus.uses.map((u) => (
                <li key={u.where}>
                  <b>{u.where}</b>
                  <p>{u.text}</p>
                  <p className="fp-source">Source: {u.source}</p>
                </li>
              ))}
            </ul>
            <p className="fp-rule">{focus.rule}</p>
          </>
        )}

        {tab === "prints" && (
          <>
          <h3>{focus.printsTitle}</h3>
          <p className="fp-lede">{focus.printsText}</p>
          <ul className="fp-prints">
            {focus.prints.map((p) => (
              <li key={p.title}>
                <div className="fp-shot">
                  <Image src={p.image} alt="" fill sizes="(max-width: 700px) 90vw, 480px" />
                </div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <div className="fp-files">
                  {p.files.map((f) => (
                    <a key={f.file} href={`/printables/${f.file}`} download onClick={() => track("printable_open", { role, file: f.file })}>
                      {/* An arrow into a tray */}
                      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M4 17v3h16v-3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      {f.label}
                    </a>
                  ))}
                </div>
              </li>
            ))}
          </ul>
          </>
        )}

        {tab === "start" && (
          <div className="fp-start">
            <div>
              <h3>Small steps, about 3 minutes each</h3>
              <p>In each step, a colleague asks you something about AI. You learn what to say.</p>
              <p className="fp-soft">Free. No sign-up. You can keep it on your phone like an app.</p>
            </div>
            <ol className="fp-levels">
              <li><b>Level 0</b> I know what AI is <span>Free</span></li>
              <li><b>Level 1</b> I asked it something <span>Free</span></li>
              <li><b>Level 2</b> I know when it is wrong <span>{officeLevelTwo.price}, paid once.{paymentsOpen ? "" : " Opens soon."} <Link href={officeLevelTwo.href}>See what is inside</Link></span></li>
            </ol>
            <div className="fp-go">
              <StartButton levels={officeFree} home={officePath.href} />
            </div>
          </div>
        )}

        {next && (
          <button
            type="button"
            className="sp-btn fp-next"
            onClick={() => {
              open(next.id);
              refs.current[next.id]?.focus();
            }}
          >
            Next: {next.label}
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        )}
      </div>
    </>
  );
}
