import { mkdirSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
void here;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const line =
  "Exhibit A: I failed the traffic-light CAPTCHA, apologised to the chair I bumped into, and woke up with a sore neck from sleeping wrong. Robots read manuals; I lose them.";

if (line.length < 1 || line.length > 250) {
  throw new Error(`Entry length ${line.length} outside 1-250`);
}

writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length} chars`);
