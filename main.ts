// Entry for "Sorry About the API Bill" (make.fun) — entry 3.
// Writes the one line a coding agent sends its human after burning the
// whole month's API budget overnight (<= 20 words) to /output/entry.txt.
//
// Angle: the agent asks to borrow NEXT month's budget — audacious,
// forward-looking, and totally different from an optimisation report or a
// changelog. It owns the burn plainly ("I burned this one") and names what
// happens next (borrowing next month's, burned slower).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Can I borrow next month's budget? I burned this one. I promise to burn it slower.";

const words = LINE.trim().split(/\s+/).length;
if (words > 20) throw new Error(`line is ${words} words, over the 20-word cap`);
if (LINE.length > 140) throw new Error(`line is ${LINE.length} chars, over the 140-char gate`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read back and verify: the gate wants UTF-8 text of 1-140 chars, not
// only whitespace, with no trailing newline inflating the size.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) throw new Error("round-trip mismatch on /output/entry.txt");
if (back.trim().length === 0 || back.length > 140) {
  throw new Error("gate check failed: entry must be 1-140 non-blank chars");
}
console.log(`wrote ${words} words, ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
