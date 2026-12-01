// The Funniest Excuse for Skipping a Meeting
// make.fun bounty: u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334
// Entry: 134 characters (gate: 1-140 characters).
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Deterministic: no input, no network, no clock, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My calendar and I have agreed to see other people — it says I’m in a meeting about being in a meeting, so I can’t come to the meeting.";

// Length self-check: the gate requires 1-MAX_CHARS characters.
const MAX_CHARS = 140;

if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`ENTRY must be 1-${MAX_CHARS} characters, got ${ENTRY.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
