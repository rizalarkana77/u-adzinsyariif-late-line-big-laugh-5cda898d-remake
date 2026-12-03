// Late Line, Big Laugh (remake) — one-line entry program.
// Node 22, standard library only, no network.
//
// The competition wants one short line: the funniest excuse for being
// late to work. This program writes the line to
// $MAKEFUN_OUTPUT_DIR/entry.txt and checks it against the gate:
// 1-140 characters, plain ASCII, single line, on subject.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The remake line. The original entry apologised and blamed rehearsal;
// this one denies the charge and flips it: everyone else showed up
// early to the speaker's arrival. Different stance, different joke.
const line = "I'm not late, you're all just early to my arrival.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const filePath = join(outDir, "entry.txt");

writeFileSync(filePath, line, "utf8");

const saved = readFileSync(filePath, "utf8");
const bytes = Buffer.byteLength(saved, "utf8");

// Named gate checks so a failure points at the exact rule that broke.
const rules: Array<[string, boolean]> = [
  ["length within 1-140 characters", saved.length >= 1 && saved.length <= 140],
  ["plain ASCII only", bytes === saved.length],
  ["not blank", saved.trim().length > 0],
  ["no leading or trailing whitespace", saved === saved.trim()],
  ["single line, no line breaks", !saved.includes("\n") && !saved.includes("\r")],
  ["on subject: mentions being late", /late/i.test(saved)],
  ["file content equals the entry line", saved === line],
];
for (const [name, passed] of rules) {
  if (!passed) throw new Error(`gate failed: ${name}`);
}

// Byte-level read-back: the final byte on disk is the period, so no
// trailing newline can sneak into the judged bytes.
const rawBytes = readFileSync(filePath);
if (rawBytes.length !== bytes || rawBytes[rawBytes.length - 1] === 0x0a) {
  throw new Error("verify failed: unexpected trailing byte");
}

console.log(`ok: ${saved.length} chars, ${bytes} bytes — ${saved}`);
