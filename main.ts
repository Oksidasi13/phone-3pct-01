import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "At 3%, I have just enough power to show 'Your verification code is 48—' and die holding the rest hostage.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
