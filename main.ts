import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Please, one more snooze: my dreams just reached the part where I was already awake and productive.";

if (line.length < 1 || line.length > 160 || line.includes("\n")) {
  throw new Error("Entry must be one line of 1-160 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true, mode: 0o755 });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, `${line}\n`, { encoding: "utf8", mode: 0o644 });
chmodSync(entryPath, 0o644);
