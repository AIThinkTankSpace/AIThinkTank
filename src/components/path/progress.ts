"use client";

import { useSyncExternalStore } from "react";

// Finished steps are kept on this device only.
const KEY = "aitt-path-office-done";
const EVENT = "aitt-path-change";
const NONE = "[]";

function read() {
  try {
    return localStorage.getItem(KEY) || NONE;
  } catch {
    return NONE;
  }
}

function parse(raw: string): string[] {
  try {
    const v = JSON.parse(raw);
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

export function useDoneSteps() {
  return parse(useSyncExternalStore(subscribe, read, () => NONE));
}

export function markDone(id: string) {
  const done = parse(read());
  if (done.includes(id)) return;
  try {
    localStorage.setItem(KEY, JSON.stringify([...done, id]));
    window.dispatchEvent(new Event(EVENT));
  } catch {}
}

export function track(name: string, params: Record<string, string>) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", name, { path: "office-and-bank-staff", ...params });
  }
}
