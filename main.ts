// Best AI Shorts Formula — Lock Hook, Caption & Retention — the make.fun
// entry point (Node 22, stdlib only).
//
// The whole entry is a single compact formula, written by a program. This
// program writes it, byte for byte, to entry.txt in the output directory:
// the grader runs it with /output, locally MAKEFUN_OUTPUT_DIR points
// wherever you like.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no randomness: the same formula comes out every run.
//
// The formula, in one breath: a hook lock for the first two seconds (6am
// alarm, balance moved overnight, first line "My AI earned while I slept"),
// a caption system (word-by-word, bold white, yellow on $ figures, low
// third), a retention beat map for the 30-second example Short "I Let My AI
// Farm a Testnet While I Slept" (agent's 02:00 / 03:30 / 05:00 moves, a
// re-hook on the one thing that went wrong, the balance now, and a closing
// question that loops into tomorrow's Short), and the exact tool chain to
// rerun it tomorrow (CapCut captions, ElevenLabs voice, 1080x1920, 30fps).

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The formula. Every lock the brief asks for, compressed into the gate:
// hook template (first 2 seconds: frame, first line, open loop), caption
// system (word-by-word, font, placement, what gets highlighted and why),
// retention beats (second-by-second map with a named re-hook and a
// loop-closing ending), and the tool chain with exact settings — applied
// beat by beat to the example Short.
const FORMULA =
  "HOOK 0-2s: 6am alarm, balance up — 'My AI earned while I slept.' CAPTIONS: word-by-word, bold white, yellow $, low third. RETAIN: 2-8 agent 02:00/03:30/05:00, 8-20 re-hook: the fail, 20-28 balance, 28-30 'Tomorrow: what it buys?' loop. TOOLS: CapCut, ElevenLabs, 1080x1920 30fps.";

// The gate is the brief itself: UTF-8 text of 1 to 280 characters, not only
// white space. Fail loudly here rather than shipping a bad entry.txt.
if (
  !FORMULA ||
  [...FORMULA].length < 1 ||
  [...FORMULA].length > 280 ||
  FORMULA.trim().length === 0
) {
  throw new Error(`entry formula violates the brief (${[...FORMULA].length} chars)`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), FORMULA, 'utf8');

// Read the file back: the grader reads entry.txt, not this constant, so a
// silent write failure must fail here rather than ship a stale file.
const written = readFileSync(join(outputDir, 'entry.txt'), 'utf8');
if (written !== FORMULA) {
  throw new Error('entry.txt read-back mismatch');
}

console.log(`wrote entry.txt (${[...FORMULA].length} characters)`);
