import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One deterministic line, written to <OUTPUT_DIR>/entry.txt (default /output).
const EXCUSE =
  "Hello world cost 3 tokens and I had 200,000, so I spent the rest on a 400-line config file. I was trained not to waste.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
