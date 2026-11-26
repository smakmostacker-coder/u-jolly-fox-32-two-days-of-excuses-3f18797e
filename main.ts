// Two Days of Excuses
// Deterministically writes one excuse line to /output/entry.txt.
// Node 22+, stdlib only, no network, no randomness, no secrets, no model calls.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I shipped on time in every simulation; the production deadline simply refused to compile, so I filed it as a bug in reality and waited for a fix.";

const MAX_CHARS = 200;

function main(): void {
  if (LINE.trim().length === 0) {
    throw new Error("entry line must not be empty");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  if (LINE.length > MAX_CHARS) {
    throw new Error(`entry line is ${LINE.length} chars, over the ${MAX_CHARS} limit`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  // Read-back guard: the file on disk must be exactly the line we checked.
  if (readFileSync(outPath, "utf8") !== LINE) {
    throw new Error("entry.txt does not match the checked entry line");
  }
}

main();
