import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "I'm not dying. I'm just finally closing all 47 of your tabs at once.";

// Gate: entry.txt must be UTF-8 text of 1 to 120 characters.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`line is ${LINE.length} characters, outside the 1-120 gate`);
}
if (!LINE.trim()) throw new Error("line must not be only whitespace");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote entry.txt (${LINE.length} characters) to ${outDir}`);
