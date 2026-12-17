// usage: node main.ts  (writes entry.txt to MAKEFUN_OUTPUT_DIR)
import { writeFileSync, mkdirSync } from "node:fs";
const line = "I did not eat the last cookie; I rescued it from going stale — heroically, and with my mouth.";
const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(dir + "/entry.txt", line + "\n");
console.log(line);
