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
    <div className="w-full max-w-xl mx-auto">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
        <label htmlFor="role" className="text-lg text-stone-700 sm:whitespace-nowrap">
          I am a
        </label>
        <select
          id="role"
          value={selected}
          onChange={(e) => {
            setSelected(e.target.value);
            setError(false);
          }}
          className="flex-1 min-w-0 px-4 py-3 text-base bg-white border border-stone-300 rounded-xl text-stone-800 focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-500"
        >
          <option value="">Choose one…</option>
          {roles.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={show}
          className="px-6 py-3 text-base font-semibold text-white bg-teal-700 rounded-xl hover:bg-teal-800 transition-colors"
        >
          Show me
        </button>
      </div>
      {error && (
        <p className="mt-2 text-sm text-red-700 text-center" role="alert">
          Choose one from the list first.
        </p>
      )}

      {shown && (
        <div className="mt-6 text-left bg-white border border-stone-200 rounded-2xl p-5 sm:p-6" aria-live="polite">
          <p className="text-sm font-medium text-teal-800 mb-1">For you: {shown.name}</p>
          <p className="text-lg text-stone-800 mb-4">{shown.intro}</p>
          {shown.page && (
            <Link
              href={shown.page}
              onClick={() => track("role_link_click", { role: shown.id, link: shown.page! })}
              className="flex items-center justify-between gap-3 px-4 py-4 mb-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-lg font-semibold transition-colors"
            >
              <span>Read your simple guide</span>
              <span aria-hidden="true">→</span>
            </Link>
          )}
          <ul className="space-y-2">
            {shown.links.map((l) => (
              <li key={l.href + l.label}>
                <Link
                  href={l.href}
                  onClick={() => track("role_link_click", { role: shown.id, link: l.href })}
                  className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-stone-50 hover:bg-teal-50 text-base text-stone-800 hover:text-teal-900 transition-colors"
                >
                  <span>{l.label}</span>
                  <span aria-hidden="true" className="text-teal-700">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-stone-500">
            {shown.page ? "All free, no sign-up." : "More pages for you are coming. All free, no sign-up."}
          </p>
        </div>
      )}
    </div>
  );
}
