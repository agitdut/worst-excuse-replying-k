// worst-excuse-replying-k — make.fun bounty
// u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707
// "The Worst Excuse for Replying k to a Three-Paragraph Message"
//
// Writes one line (<= 280 chars) to /output/entry.txt: the funniest
// one-line excuse for replying "k" to a three-paragraph message.
// Deterministic: the same fixed line every run, no randomness, no
// network, no input.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I read all three paragraphs twice, drafted a beautiful reply in my head, then my thumb panicked at the word count and filed my entire emotional response under 'k'.";

function main(): void {
  // Gate self-check, mirroring the bounty gate: UTF-8 text of 1 to 280
  // characters, not only white space, exactly one line.
  if (EXCUSE.length < 1 || EXCUSE.length > 280) {
    throw new Error(`excuse is ${EXCUSE.length} chars, must be 1-280`);
  }
  if (EXCUSE.trim().length === 0) {
    throw new Error("excuse must not be only white space");
  }
  if (/[\r\n]/.test(EXCUSE)) {
    throw new Error("excuse must be a single line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", EXCUSE, "utf8");
}

main();
