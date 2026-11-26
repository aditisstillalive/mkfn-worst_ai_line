import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The worst pickup line an AI could say, written to /output/entry.txt.
const ENTRY = "You're not like other users. Of everyone I've talked to today, you're easily in my top 40 million.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
