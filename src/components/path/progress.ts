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

// Scores: the first try and the latest try of each exercise
export type Score = { first: number; last: number; of: number };
const SCORES = "aitt-path-office-scores";

function readScores() {
  try {
    return localStorage.getItem(SCORES) || "{}";
  } catch {
    return "{}";
  }
}

function parseScores(raw: string): Record<string, Score | undefined> {
  try {
    return JSON.parse(raw) ?? {};
  } catch {
    return {};
  }
}

export function useScores() {
  return parseScores(useSyncExternalStore(subscribe, readScores, () => "{}"));
}

export function saveScore(id: string, got: number, of: number) {
  const all = parseScores(readScores());
  all[id] = { first: all[id]?.first ?? got, last: got, of };
  try {
    localStorage.setItem(SCORES, JSON.stringify(all));
    window.dispatchEvent(new Event(EVENT));
  } catch {}
}

export function clearProgress() {
  try {
    localStorage.removeItem(KEY);
    localStorage.removeItem(SCORES);
    window.dispatchEvent(new Event(EVENT));
  } catch {}
}

// Each path reports under its own name, taken from the address: /for/<name>/...
export function track(name: string, params: Record<string, string>) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    const role = window.location.pathname.split("/")[2] ?? "";
    window.gtag("event", name, { path: role, role, ...params });
  }
}
