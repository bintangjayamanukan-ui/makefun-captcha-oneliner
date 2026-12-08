// Funniest CAPTCHA One-Liner — make.fun entry
// Writes one line, at most 200 characters, that a CAPTCHA challenge says to a
// human trying to prove they are not a robot. The joke is the machine's own
// voice: polite, suspicious, faintly smug — it congratulates you for being
// slow, which is the one thing a robot never is.
//
// The line: a robot ticked the box in 0.2 seconds; you are still reading.
// The CAPTCHA's "congratulations" is the sting — being slow is your proof
// of humanity, and the machine knows it before you do.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Tick 'I'm not a robot.' A robot did it in 0.2 seconds; you've been reading this for ten. Congratulations — you're either human, or a very slow robot.";

function main(): void {
  const text = ENTRY.trim();

  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }

  // One line only: no line breaks, no warm-up, no padding around the joke.
  if (/\r|\n/.test(text)) {
    throw new Error("entry must be a single line");
  }

  // A spoken line lands with its ending: it must close on terminal
  // punctuation, not trail off mid-thought.
  if (!/[.!?]$/.test(text)) {
    throw new Error("entry must end with terminal punctuation");
  }

  // The machine speaks to the human: it must address the person proving
  // they are not a robot, in the second person.
  if (!/you/i.test(text)) {
    throw new Error("entry must address the human it is aimed at");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, text, "utf8");
  console.log(`wrote ${text.length} chars to ${outPath}`);
}

main();
