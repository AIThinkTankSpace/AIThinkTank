"use client";

import { Fragment, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { focus } from "@/lib/focus";
import { roles, type Role } from "@/lib/roles";
import FocusPanel from "./FocusPanel";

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

// Free steps for office staff. They also work for anyone who uses a phone or computer at work.
const officeSteps = "/for/office-and-bank-staff";

function Guides({ role }: { role: Role }) {
  const own = role.id === "office-worker";
  const links = role.page
    ? [{ label: role.pageLabel ?? "Your own page: start here", href: role.page }]
    : [{ label: own ? "Start your free steps" : "Try the free steps for office staff", href: officeSteps }];
  return (
    <div
      id="role-guides"
      className={focus[role.id] ? "rk-panel fp" : "rk-panel"}
      // Bring the guides into view when they open below the fold
      ref={(el) => {
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        el?.scrollIntoView({ block: "nearest", behavior: still ? "auto" : "smooth" });
      }}
    >
      {focus[role.id] ? (
        <FocusPanel role={role.id} focus={focus[role.id]} />
      ) : (
        <>
          <p>{role.intro}</p>
          {!role.page && !own && <p className="rk-soon">Steps made just for you are coming soon. Until then, the steps for office staff are free, and most of them work for anyone.</p>}
          <ul className="sp-list">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => track("role_link_click", { role: role.id, link: l.href })}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

// Picture cards. Tapping one opens its guides just below that row.
export default function RolePicker({ first }: { first?: number }) {
  const [openId, setOpenId] = useState("");

  return (
    <div className={first ? "rk" : "rk rk-all"}>
      {roles.slice(0, first).map((r) => {
        const open = r.id === openId;
        return (
          <Fragment key={r.id}>
            <button
              type="button"
              className="rk-card"
              aria-expanded={open}
              aria-controls={open ? "role-guides" : undefined}
              onClick={() => {
                setOpenId(open ? "" : r.id);
                if (!open) track("role_select", { role: r.id });
              }}
            >
              <span className="rk-pic">
                <Image src={`/roles/${r.id}.webp`} alt="" fill sizes="(max-width: 700px) 50vw, 260px" />
              </span>
              <span className="rk-name">{r.name}</span>
            </button>
            {open && <Guides role={r} />}
          </Fragment>
        );
      })}
    </div>
  );
}
