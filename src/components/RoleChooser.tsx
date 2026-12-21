"use client";

import Link from "next/link";
import { useState } from "react";
import { roles } from "@/lib/roles";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function track(event: string, params: Record<string, string>) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", event, params);
  }
}

export default function RoleChooser() {
  const [selected, setSelected] = useState("");
  const [shownId, setShownId] = useState("");
  const [error, setError] = useState(false);

  const shown = roles.find((r) => r.id === shownId);

  function show() {
    if (!selected) {
      setError(true);
      return;
    }
    setError(false);
    setShownId(selected);
    track("role_select", { role: selected });
  }

  return (
    <div className="hm-chooser">
      <div className="hm-pick">
        <label htmlFor="role">I am a</label>
        <select
          id="role"
          value={selected}
          aria-describedby={error ? "role-error" : undefined}
          onChange={(e) => {
            setSelected(e.target.value);
            setError(false);
          }}
        >
          <option value="">Choose one…</option>
          {roles.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name}
            </option>
          ))}
        </select>
        <button type="button" onClick={show}>
          Show me
        </button>
      </div>
      {error && (
        <p id="role-error" className="hm-error" role="alert">
          Choose one from the list first.
        </p>
      )}

      <div aria-live="polite">
        {shown && (
          <div className="hm-result">
            <h3>{shown.name}</h3>
            <p>{shown.intro}</p>
            <ul className="sp-list">
              {shown.page && (
                <li>
                  <Link
                    href={shown.page}
                    onClick={() => track("role_link_click", { role: shown.id, link: shown.page! })}
                  >
                    <b>Your own page: start here</b>
                  </Link>
                </li>
              )}
              {shown.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={() => track("role_link_click", { role: shown.id, link: l.href })}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
