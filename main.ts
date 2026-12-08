// BTC Tomorrow: Sharpest Price Call Wins — one-line entry for make.fun.
// Writes the call to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Entry: 175 characters, within the 400-character cap in RULES.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const LINE =
  "BTC grinds toward $48,500 tomorrow as the bounce off the $43k shelf holds and year-end risk inflows keep buyers defending every dip. Invalidation: a daily close below $45,000.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
