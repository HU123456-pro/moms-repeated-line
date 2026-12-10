// Your Mom's Most Repeated Line — make.fun entry.
// Writes this entry's single line to /output/entry.txt.
//
// The line: the classic roof-jumping warning, but with the two details only
// this mom adds — text her first, and take a jacket, because you catch cold
// just looking at a fan. The joke lands because the warning never actually
// forbids the jump; it just schedules it around her two standing rules.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "If everyone else jumped off the roof, you'd at least text me first — and take a jacket, because you catch cold just looking at a fan.";

// The sealed scorer accepts only UTF-8 text of 1 to 200 characters, exactly
// one line, and not only white space — so fail loudly here rather than write
// an entry the gate would mark invalid.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line is ${LINE.length} characters, outside 1-200`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("line must be exactly one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
