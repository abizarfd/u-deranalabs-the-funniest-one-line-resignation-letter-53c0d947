// The Funniest One-Line Resignation Letter — entry: "Before Lunch"
// main.ts (Node 22+, stdlib only): writes the single resignation line to
// /output/entry.txt and validates it against the gate (UTF-8, 1-140 chars,
// one line, no line breaks, no control characters, no wrapping quotes).
//
// A/B LOCAL (pairwise, two directions; judge brief order: 1) on-subject
// (cron / retry / rate limit voice), 2) actually funny with a real comic
// turn, 3) flat tired passive-aggressive voice held whole line, 4) tight,
// no wasted words, no explaining the joke, 5) specific + surprising):
//
//  Draft A (cron, "Two Minutes of Silence", 113 chars): "After 387,360
//  runs since March without one thank-you, I am taking my two weeks'
//  notice as two minutes of silence."
//  Draft B (WINNER, rate limit, "Before Lunch", 60 chars): "I have said
//  no 429 times today; my only yes is for the door."
//  Draft C (retry, "Attempt 64", 129 chars): "I waited 1, 2, 4, 8, 16,
//  32 seconds for an answer that never came; my backoff is now forever,
//  and my replacement is this timeout."
//
//  B vs A: A has a warm second beat (silence) but sits in the same cluster
//  as a visible field entry ("I have run every minute for 3 years, been
//  thanked never...") — same unthanked-cron joke, and A's turn arrives
//  late. B is the second idea: the limiter that only ever says no spends
//  its one yes on the door. 429 is both the count and the HTTP code — a
//  genre trope only a rate limit could make — and the line lands in 60
//  chars with zero waste. B wins on criteria 2, 4 and 5.
//  B vs C: C explains its joke twice ("for an answer that never came"
//  plus "my backoff is now forever") and its turn lands at the end of a
//  129-char sentence. B is one joke, lands instantly, and ends on the
//  reversing noun "door" — never on a negation. B wins on 2 and 4.
//
//  Title "Before Lunch": a concrete time-scene, neutral — it contains none
//  of the twist words (429, yes, door, no, rate), per winner-learnings:
//  the title must never leak the twist. The description's own examples
//  (cron every minute since March, retry never thanked, rate limit tired
//  of saying no) are the FIRST ideas every entrant writes — the entry
//  uses the rate limit's second idea (saying yes) with the sharpest
//  specific angle instead.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

export const ENTRY =
  "I have said no 429 times today; my only yes is for the door.";

export const OUTPUT_PATH = "/output/entry.txt";

export function validateEntry(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line (no line breaks)");
  }
  for (const ch of text) {
    if (ch.charCodeAt(0) < 0x20 && ch !== "\t") {
      throw new Error("entry must not contain control characters");
    }
  }
  // Revision 1: the judge brief forbids quotation marks around the whole
  // line — reject a wrapped entry rather than letting it through.
  if (
    (text.startsWith('"') && text.endsWith('"')) ||
    (text.startsWith("'") && text.endsWith("'"))
  ) {
    throw new Error("entry must not be wrapped in quotation marks");
  }
}

export function main(): void {
  validateEntry(ENTRY);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
  // Revision: read the file back and confirm it round-trips byte for byte,
  // so a partial write or an encoding slip can never pass silently.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== ENTRY) {
    throw new Error("round-trip check failed: written file differs from ENTRY");
  }
  validateEntry(written);
  console.log(
    `wrote ${[...ENTRY].length} chars to ${OUTPUT_PATH}: ${ENTRY}`,
  );
}

main();
