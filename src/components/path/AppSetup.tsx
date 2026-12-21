"use client";

import { useEffect } from "react";

export interface InstallEvent extends Event {
  prompt: () => Promise<void>;
}

declare global {
  interface Window {
    aittInstall?: InstallEvent;
  }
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
    return () => window.removeEventListener("beforeinstallprompt", keep);
  }, []);
  return null;
}
