"use client";

import { useEffect } from "react";
import { track } from "./progress";

export interface InstallEvent extends Event {
  prompt: () => Promise<void>;
}

declare global {
  interface Window {
    aittInstall?: InstallEvent;
  }
}

const OPENED = "aitt-app-opened";

// True when the page was opened from the home screen icon. The second check is for iPhone.
function openedAsApp() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

// Counts one "app_open" each time the app is started, not on every page.
function countOpen() {
  try {
    if (sessionStorage.getItem(OPENED)) return;
    sessionStorage.setItem(OPENED, "1");
  } catch {
    return;
  }
  track("app_open", {});
}

// Registers the small offline helper and keeps the browser's "install" offer for our own button.
export default function AppSetup() {
  useEffect(() => {
    navigator.serviceWorker?.register("/office-sw.js", { scope: "/for/office-and-bank-staff" }).catch(() => {});
    const keep = (e: Event) => {
      e.preventDefault();
      window.aittInstall = e as InstallEvent;
      window.dispatchEvent(new Event("aitt-install"));
    };
    window.addEventListener("beforeinstallprompt", keep);
    const installed = () => track("app_installed", {});
    window.addEventListener("appinstalled", installed);

    // Google Analytics loads a moment after the page, so wait for it.
    let tries = 0;
    const timer = openedAsApp()
      ? window.setInterval(() => {
          tries += 1;
          if (typeof window.gtag === "function") countOpen();
          if (typeof window.gtag === "function" || tries > 20) window.clearInterval(timer);
        }, 500)
      : undefined;

    return () => {
      window.removeEventListener("beforeinstallprompt", keep);
      window.removeEventListener("appinstalled", installed);
      window.clearInterval(timer);
    };
  }, []);
  return null;
}
