"use client";

import Link from "next/link";
import { roles } from "@/lib/roles";

function track(event: string, params: Record<string, string>) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", event, params);
  }
}

export default function RoleList() {
  return (
    <div className="sp-folds">
      {roles.map((r) => (
        <details
          key={r.id}
          name="role"
          onToggle={(e) => e.currentTarget.open && track("role_select", { role: r.id })}
        >
          <summary>{r.name}</summary>
          <div className="sp-fold">
            <p>{r.intro}</p>
            <ul className="sp-list">
              {r.page && (
                <li>
                  <Link href={r.page} onClick={() => track("role_link_click", { role: r.id, link: r.page! })}>
                    <b>Your own page: start here</b>
                  </Link>
                </li>
              )}
              {r.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={() => track("role_link_click", { role: r.id, link: l.href })}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </details>
      ))}
    </div>
  );
}
