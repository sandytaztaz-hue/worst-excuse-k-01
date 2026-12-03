// Writes the one-line excuse to /output/entry.txt.
// The sandbox sets OUTPUT_DIR; default to /output when unset.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry is a single line with no trailing newline.
const line =
  "My phone ran out of storage, so it deleted your three paragraphs and kept only the smallest file it could find: k.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
