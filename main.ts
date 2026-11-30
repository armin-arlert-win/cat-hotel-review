import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One star. The sunbeam I booked was given to a houseplant, the staff called it \u2018shared space,\u2019 and I paid full price.";

// Single constant string: no randomness, no file reads, no clock —
// every run writes byte-identical output.

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
