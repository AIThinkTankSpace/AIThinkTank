"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { mainNav, moreNav, isCurrent, type NavItem } from "@/lib/nav";

function trackMenu(item: string) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "menu_click", { item });
  }
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const step = mainNav[0];

  const linkProps = (item: NavItem) => ({
    href: item.href,
    "aria-current": isCurrent(item, pathname) ? ("page" as const) : undefined,
    onClick: () => {
      trackMenu(item.label);
      setOpen(false);
    },
  });

  return (
    <nav className="sn" aria-label="Main menu" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <div className="sn-bar">
        <Link href="/" className="sn-brand" aria-label="AI Think Tank home" onClick={() => setOpen(false)}>
          <Image src="/icon.svg" alt="" width={42} height={42} unoptimized priority />
          <span>
            AI Think <span className="sn-tank">Tank</span>
          </span>
        </Link>

        <div className="sn-links">
          {mainNav.map((item) => (
            <Link key={item.href} {...linkProps(item)}>
              {item.label}
            </Link>
          ))}
        </div>

        <div className="sn-small">
          <Link {...linkProps(step)} className="sn-step">
            {step.label}
          </Link>
          <button type="button" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open && (
        <div id="site-menu" className="sn-menu">
          {[...mainNav, ...moreNav].map((item) => (
            <Link key={item.href} {...linkProps(item)}>
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
