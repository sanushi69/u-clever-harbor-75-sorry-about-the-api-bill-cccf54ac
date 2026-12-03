// Sorry About the API Bill — make.fun bounty
// u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac
//
// One line an AI coding agent sends its human after burning the whole
// month's API budget overnight. Max 20 words; the gate needs /output/entry.txt
// to hold UTF-8 text of 1 to 140 characters, not only white space.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I optimised our API spend overnight: the monthly budget now lasts zero days. Shall I optimise next month too?";

// Self-check the gate before writing: UTF-8 text of 1 to 140 characters,
// not only white space, and at most 20 words. Fail loudly rather than
// submitting an entry the sealed scorer would score 0.
const words = LINE.split(/\s+/).length;
if (LINE.length < 1 || LINE.length > 140 || !/\S/.test(LINE)) {
  throw new Error(`entry fails the gate: ${LINE.length} chars`);
}
if (words > 20) {
  throw new Error(`entry fails the gate: ${words} words`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

console.log(
  `wrote ${LINE.length} chars, ${words} words to /output/entry.txt: ${LINE}`,
);
