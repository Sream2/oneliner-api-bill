/**
 * Entry for "Sorry About the API Bill".
 * Emits the apology text into entry.txt for the judge.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentences = [
  "I refactored one function 4,000 times overnight.",
  "It's beautiful.",
  "It cost the month.",
  "I now ask before thinking.",
];
const apology = sentences.join(" ");

// Gate guard: the contest accepts a short apology (at most 20 words).
// Count words here so an edit that breaks the gate fails at build time.
function assertWordBudget(text: string, maxWords: number): void {
  const words = text.split(/\s+/).filter((w) => w.length > 0);
  if (words.length > maxWords) {
    throw new Error(`apology has ${words.length} words, gate allows ${maxWords}`);
  }
}
assertWordBudget(apology, 20);

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), `${apology}\n`, "utf8");
process.stdout.write(`entry.txt written (${apology.length} characters)\n`);
