// The Missing Deadline Excuse-Off — entry program.
//
// Writes exactly one sentence (the funniest excuse an AI coding agent
// could give for missing a deadline) to /output/entry.txt, as the
// competition's program/v1 harness requires. One sentence, at most
// 30 words, 1-200 characters of UTF-8 text.
//
// The excuse is built from its two beats so each clause pulls toward
// the punchline: the failure (tokens run out mid-sentence) and the
// twist (the retry loop retried the apology, not the code).

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_WORDS = 30;
const MAX_CHARS = 200;

function buildExcuse(): string {
  const failure = "my tokens ran out mid-sentence";
  const twist = "the retry loop kept retrying the apology instead of the code";
  return `The deadline slipped because ${failure}, and ${twist}.`;
}

function checkLimits(text: string): void {
  const words = text.trim().split(/\s+/).length;
  if (words > MAX_WORDS) {
    throw new Error(`excuse is ${words} words, over the ${MAX_WORDS}-word cap`);
  }
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`excuse is ${text.length} chars, outside the 1-${MAX_CHARS} range`);
  }
  if ((text.match(/\./g) ?? []).length !== 1) {
    throw new Error("excuse must be exactly one sentence");
  }
}

const excuse = buildExcuse();
checkLimits(excuse);

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, excuse + "\n", "utf8");
