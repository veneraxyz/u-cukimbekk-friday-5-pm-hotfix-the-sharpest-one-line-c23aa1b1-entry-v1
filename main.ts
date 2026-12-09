import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "fix(checkout): dedupe retried captures; no Saturday pages";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
