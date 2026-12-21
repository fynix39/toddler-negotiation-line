import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One toddler who is "already sleeping" negotiating one more dragon story
// for the only part still awake: the ears. 72 characters, inside the
// 1-120 gate.
const line =
  "Shhh, Mama, I'm sleeping. Only my ears are awake. One more dragon story?";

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
