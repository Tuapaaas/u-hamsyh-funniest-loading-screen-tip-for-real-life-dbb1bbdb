// Funniest Loading Screen Tip for Real Life
// Writes a single loading-screen style tip for real life to /output/entry.txt,
// after validating it fits the one-sentence, 25-word, 160-character limits.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Tip: If you hear the garbage truck, sprinting outside in socks won't save your trash, but it will unlock the neighbour cutscene.";

const wordCount = LINE.trim().split(/\s+/).length;
const charCount = LINE.length;

if (wordCount > 25) {
  throw new Error(`Tip is ${wordCount} words; limit is 25`);
}
if (charCount < 1 || charCount > 160) {
  throw new Error(`Tip is ${charCount} chars; must be 1-160`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");

console.log(`Wrote tip: ${wordCount} words, ${charCount} chars`);
console.log(LINE);
