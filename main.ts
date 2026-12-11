// make.fun bounty entry: "The Funniest One-Line Excuse for Being Late".
// The program writes the excuse, plus a trailing newline, to entry.txt
// inside MAKEFUN_OUTPUT_DIR (falling back to /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I'm late - I left on time, but my house keys staged a small, very effective protest.";

function writeEntry(): void {
  // Empty string falls back to /output, same as an unset variable.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
}

writeEntry();
