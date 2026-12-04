// SOL Tomorrow: The Sharpest Call Wins
// Entry program for make.fun competition
// u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882
//
// Writes one short SOL price call for tomorrow (5 Dec 2026) to
// /output/entry.txt: a concrete price, a market thesis grounded in the
// 4 Dec 2026 tape, and a checkable invalidation level. The call is baked
// into the program itself, so the grader's sandboxed run reproduces the
// exact same text every time — no network, no randomness, no files read
// from outside this repository.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The call, written 4 Dec 2026 from the live tape:
// - SOL ~$67 after opening the day near $68.94, 24h range $62.29-$70.87.
// - 3 Dec: swept $62.35 intraday, then closed at $68.76 on ~$9B volume -
//   buyers defended the $62-64 zone hard and reclaimed the day.
// - 7-day range $64.45-$73.65, midpoint $69.05; SOL is -29% over 30 days,
//   so this is a counter-trend bounce call, not a trend call.
// - Target $69.50 sits just past the 7-day midpoint; invalidation is a
//   daily close below $64.50, which would break the defended zone.
const CALL =
  "SOL closes tomorrow at $69.50: buyers defended the $62-64 zone on Dec 3, " +
  "sweeping $62.35 and closing at $68.76 on $9B volume, and follow-through " +
  "targets the 7-day midpoint of $69.05. " +
  "Invalidated if SOL closes below $64.50.";

const OUT = "/output/entry.txt";

// Gate the text the same way the sealed scorer does: UTF-8, 1-300 chars,
// not only whitespace, exactly one or two sentences.
if (CALL.length < 1 || CALL.length > 300) {
  throw new Error(`entry length ${CALL.length} is outside the 1-300 gate`);
}
if (!/\S/.test(CALL)) {
  throw new Error("entry is only whitespace");
}
const sentences = CALL.split(/(?<=[.!?])\s+/).filter((s) => s.length > 0);
if (sentences.length < 1 || sentences.length > 2) {
  throw new Error(`entry has ${sentences.length} sentences, expected 1-2`);
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, CALL, "utf8");
console.log(`wrote ${CALL.length} chars to ${OUT}`);
console.log(CALL);
