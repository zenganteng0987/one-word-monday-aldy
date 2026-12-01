// One Word Monday — entry for u-aldy998-one-word-monday-5ee29a92
// Writes the single word that sums up Monday to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Unpaused";

// The gate only accepts 1 to 16 characters, so refuse anything outside it.
if (WORD.length < 1 || WORD.length > 16) {
  throw new Error(`Entry must be 1 to 16 characters, got ${WORD.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), WORD, "utf8");
console.log(`Wrote ${WORD.length}-character entry to ${join(outputDir, "entry.txt")}`);
