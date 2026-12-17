// usage: node main.ts — prints the excuse and saves it as entry.txt
import fs from "node:fs";
import path from "node:path";
const excuse = [
  "The last cookie was about to go stale,",
  "so I performed a rescue —",
  "the selfless, mouth-first kind.",
].join(" ");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), excuse + "\n", "utf8");
process.stdout.write(excuse + "\n");
