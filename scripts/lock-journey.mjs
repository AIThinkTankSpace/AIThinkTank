// Locks private/office-journey.mjs with the tester code, so the lessons can sit in a public repo.
// Run: node scripts/lock-journey.mjs
import { createCipheriv, randomBytes, randomInt, scryptSync } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { extra, levels } from "../private/office-journey.mjs";

const codeFile = new URL("../private/tester-code.txt", import.meta.url);
if (!existsSync(codeFile)) {
  // Letters and numbers that are easy to tell apart. 12 of them cannot be guessed.
  const abc = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const part = () => Array.from({ length: 4 }, () => abc[randomInt(abc.length)]).join("");
  writeFileSync(codeFile, `${part()}-${part()}-${part()}\n`);
}
const code = readFileSync(codeFile, "utf8").toUpperCase().replace(/[^A-Z0-9]/g, "");
const salt = randomBytes(16);
const iv = randomBytes(12);
const cipher = createCipheriv("aes-256-gcm", scryptSync(code, salt, 32), iv);
const body = Buffer.concat([cipher.update(JSON.stringify({ extra, levels })), cipher.final()]);
const locked = Buffer.concat([salt, iv, cipher.getAuthTag(), body]).toString("base64");
writeFileSync(new URL("../src/lib/paths/journey-locked.ts", import.meta.url), `// Made by scripts/lock-journey.mjs. Do not edit.\nexport const locked =\n  "${locked}";\n`);
console.log("Locked", levels.length + 2, "levels,", locked.length, "characters");
