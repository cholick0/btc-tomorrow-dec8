import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Tomorrow BTC falls to $45,800 as the 14:00 ET FOMC decision delivers the expected hike with a hawkish dot plot, lifting real yields and forcing leveraged longs to unwind through the $46,159 low. The call is dead on any hourly close above $48,702, today's rejected high.";

// Gate: UTF-8 text of 1 to 400 characters, not only white space.
const chars = [...entry].length;
if (chars < 1 || chars > 400 || entry.trim().length === 0) {
  throw new Error(`gate failed: ${chars} chars`);
}
// Brief checks: one or two sentences, tomorrow + BTC, exact invalidation price present.
const sentences = entry.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length < 1 || sentences.length > 2) {
  throw new Error(`sentence count failed: ${sentences.length}`);
}
for (const needle of ["Tomorrow", "BTC", "$45,800", "$48,702", "FOMC"]) {
  if (!entry.includes(needle)) throw new Error(`missing: ${needle}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");

const back = readFileSync(outPath, "utf8");
if (back !== entry) throw new Error("read-back mismatch");
console.log(`wrote ${outPath} (${chars} chars, ${sentences.length} sentences)`);
