// Five Seconds to Explain the Glass — the one sentence a house cat says
// in the five seconds after sweeping a glass off the table. No apology,
// no confession: the cat's own case, in the cat's own voice.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I did not knock it off, I promoted it to floor glass, where it has a much better view.";

// The gate: 1 to 200 characters, exactly one line, no surrounding whitespace.
// A second sentence or a stray newline would hand the judge a weaker entry,
// so the program refuses to write anything that is not one clean sentence.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`ENTRY must be 1-200 characters, got ${ENTRY.length}`);
}
if (ENTRY !== ENTRY.trim() || ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("ENTRY must be a single line with no leading or trailing whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, ENTRY, "utf8");

// Read it back and refuse to finish unless the file is byte-identical.
const written = readFileSync(target, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match ENTRY");
}
