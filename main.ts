// The Agent's Uh-Oh entry for make.fun.
// Writes exactly one word — the word an agent blurts out when it has no
// idea what to do — to entry.txt inside the output directory.
// The output directory comes from the MAKEFUN_OUTPUT_DIR environment
// variable, falling back to /output, exactly where the grader looks.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The word: caught with no answer and no plan, the agent does not stall
// politely — it starts inventing one, confidently, on the spot, and this
// is its honest one-word confession mid-invention. It is specific to a
// machine (a person would just say "dunno"), it lands at a glance, and
// it is the sound of an agent stalling in its own native language.
// One bare word only: no punctuation, no caption, nothing attached.
const WORD = "Hallucinating";

// The gate allows a single text of 1 to 99 characters, and the brief
// allows one word only — guard both here so a future edit can never
// silently ship an invalid entry.
if (WORD.length < 1 || WORD.length > 99 || /\s/.test(WORD)) {
  throw new Error("entry must be a single word of 1 to 99 characters");
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  // Clear only the contents of the output dir, never the dir itself.
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }

  writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
}

main();
