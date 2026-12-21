import type { PathStep } from "./office";

export type JourneyStep =
  | ({ kind: "lesson" } & PathStep)
  // Put each card in one of two piles
  | { kind: "sort"; id: string; title: string; intro: string; bins: [string, string]; cards: { t: string; bin: 0 | 1; why: string }[]; say: string }
  // Tap the wrong parts of an AI draft. A part with "why" is wrong.
  | { kind: "spot"; id: string; title: string; intro: string; facts: string[]; parts: { t: string; why?: string }[]; say: string }
  // A short conversation. Choose what to say.
  | { kind: "call"; id: string; title: string; intro: string; caller: string; turns: { says: string; options: { t: string; good: boolean; reply: string }[] }[]; say: string }
  // Answer aloud, then listen to yourself
  | { kind: "talk"; id: string; title: string; asker: string; question: string; points: string[]; sample: string };

export interface JourneyLevel {
  n: number;
  can: string;
  steps: JourneyStep[];
}
