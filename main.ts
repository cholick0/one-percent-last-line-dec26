// One Percent, One Last Line — a make.fun bounty entry.
// A smartphone clinging to 1% battery spends its final words well:
// one dramatic, funny last line, under 160 characters, in its own voice.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lastLine =
  "One percent left, so I'll make it count: tell my charger I loved it, " +
  "the group chat I read everything, and delete my search history.";

// The gate: UTF-8 text of 1 to 159 characters, not only white space.
// Fail loudly rather than ever write a line the gate would refuse.
const characters = [...lastLine].length;
if (characters < 1 || characters > 159 || lastLine.trim().length === 0) {
  throw new Error(`last line must be 1-159 characters, got ${characters}`);
}
if (lastLine.includes("\n")) {
  throw new Error("last line must be a single line");
}

// Write the one text the judge reads. The output folder may already exist
// (a mounted volume in the grader), so create it only if missing and never
// delete or recreate it. OUTPUT_DIR overrides the path for local runs.
const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), lastLine, "utf8");

console.log(`${lastLine} (${characters} characters)`);
