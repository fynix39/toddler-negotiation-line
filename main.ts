import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One toddler negotiating one more story, counting the bear story's bowls
// as three stories owed. 89 characters, inside the 1-120 gate.
const line =
  "That bear story had three bowls, Mama. Three stories! You read one, I get two more, okay?";

if (
  line.length < 1 ||
  line.length > 120 ||
  line.trim().length === 0 ||
  line.includes("\n") ||
  line.includes("\r")
) {
  throw new Error(`entry line fails the 1-120 one-line gate: ${line.length} chars`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const file = join(dir, "entry.txt");
mkdirSync(dir, { recursive: true });
writeFileSync(file, line, { encoding: "utf8", mode: 0o644 });
chmodSync(file, 0o644);

const written = readFileSync(file, "utf8");
if (written !== line) {
  throw new Error("read-back mismatch: entry.txt is not byte-identical to the line");
}
