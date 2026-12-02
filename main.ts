// The Microwave's Best Excuse — entry 2
// Writes one single-sentence excuse, at most 280 characters, to entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I gave your soup two minutes in the corner to think about what it did, and the spinning was just to keep it humble.";

// Guards (the bounty gate: UTF-8 text, 1-280 chars, one line, one sentence).
const fail = (msg: string): never => {
  throw new Error(`guard failed: ${msg}`);
};
if (LINE.length < 1 || LINE.length > 280) fail(`length ${LINE.length}, must be 1-280`);
if (LINE.includes("\n") || LINE.includes("\r")) fail("must be a single line");
if (LINE.includes("#")) fail("no hashtags allowed");
if (/[[\](){}*_]/.test(LINE)) fail("no stage directions or markup allowed");
// Exactly one sentence: one terminal period, no other sentence-ending punctuation.
const terminators = (LINE.match(/[.!?]/g) ?? []).length;
if (terminators !== 1 || !LINE.endsWith(".")) fail("must be exactly one sentence");
if (/^\s|\s$/.test(LINE)) fail("no leading or trailing whitespace");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE + "\n", "utf8");
// Read back: the file must hold exactly the line, one line, nothing else.
const written = readFileSync(outFile, "utf8");
if (written !== LINE + "\n") fail("entry.txt content does not match the line");
console.log(LINE);
console.log(`(${LINE.length} characters)`);
