// Server only. Opens the locked lessons with the tester code.
import { createDecipheriv, scryptSync } from "crypto";
import { cookies } from "next/headers";
import { locked } from "./journey-locked";
import type { JourneyLevel, JourneyStep } from "./journey-types";
import { levelOneSteps, levelZeroSteps, type PathStep } from "./office";

const COOKIE = "aitt-tester";
export const journeyHome = "/for/office-and-bank-staff/try";

// The last code that worked, so we do not unlock again on every page
let opened: { code: string; levels: JourneyLevel[] } | null = null;

const lessons = (steps: PathStep[]): JourneyStep[] => steps.map((s) => ({ kind: "lesson", ...s }));

function unlock(typed: string) {
  const code = typed.toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (code.length !== 12) return null;
  if (opened?.code === code) return opened;
  try {
    const raw = Buffer.from(locked, "base64");
    const open = createDecipheriv("aes-256-gcm", scryptSync(code, raw.subarray(0, 16), 32), raw.subarray(16, 28));
    open.setAuthTag(raw.subarray(28, 44));
    const text = Buffer.concat([open.update(raw.subarray(44)), open.final()]).toString("utf8");
    const { extra, levels } = JSON.parse(text) as { extra: Record<string, JourneyStep[]>; levels: JourneyLevel[] };
    opened = {
      code,
      levels: [
        { n: 0, can: "I know what AI is", steps: [...lessons(levelZeroSteps), ...extra[0]] },
        { n: 1, can: "I can ask it for something useful", steps: [...lessons(levelOneSteps), ...extra[1]] },
        ...levels,
      ],
    };
    return opened;
  } catch {
    return null;
  }
}

// All levels, or null when this visitor has no tester code
export async function getJourney() {
  const code = (await cookies()).get(COOKIE)?.value;
  return code ? (unlock(code)?.levels ?? null) : null;
}

export async function enterCode(typed: string) {
  const ok = unlock(typed);
  if (!ok) return false;
  (await cookies()).set(COOKIE, ok.code, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: journeyHome,
    maxAge: 60 * 60 * 24 * 90,
  });
  return true;
}
