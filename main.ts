// Only My Ears Are Awake
//
// Entrypoint for a one-line toddler negotiation entry. The whole job of
// this program is deliberately tiny: place a single funny line into the
// file the grader reads, prove the bytes on disk are exactly the bytes
// intended, and exit. Nothing here depends on the network, the clock,
// or randomness, so repeated runs produce identical output.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry itself. The toddler claims to already be asleep, concedes
// that only the ears are still awake, and uses that loophole to bargain
// for one more dragon story.
const NEGOTIATION_LINE =
  "Shhh, Mama, I'm sleeping. Only my ears are awake. One more dragon story?";

// Bounds the bounty places on a submission: at least one character and
// at most one hundred and twenty, all on a single line.
const MINIMUM_LENGTH = 1;
const MAXIMUM_LENGTH = 120;

/**
 * Reject anything that would make the entry invalid before it ever
 * reaches disk: an empty string, an over-long string, a string that
 * breaks across lines, or a string made only of blank space.
 */
function checkLine(candidate: string): void {
  if (candidate.length < MINIMUM_LENGTH) {
    throw new Error("entry line is empty");
  }
  if (candidate.length > MAXIMUM_LENGTH) {
    throw new Error(
      `entry line has ${candidate.length} characters, over the ${MAXIMUM_LENGTH} limit`,
    );
  }
  if (candidate.includes("\n") || candidate.includes("\r")) {
    throw new Error("entry line must stay on one line");
  }
  if (candidate.trim().length === 0) {
    throw new Error("entry line is only whitespace");
  }
}

/**
 * Work out where the judged file belongs. The harness points us at a
 * directory through MAKEFUN_OUTPUT_DIR; when that variable is absent
 * (for example during a quick local run) we fall back to /output.
 */
function outputFilePath(): string {
  const directory = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  const base = directory && directory.length > 0 ? directory : "/output";
  return join(base, "entry.txt");
}

function main(): void {
  checkLine(NEGOTIATION_LINE);

  const destination = outputFilePath();

  // Make sure the parent directory exists, then write the line with no
  // trailing newline so the file content is exactly the entry text.
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, NEGOTIATION_LINE, { encoding: "utf8" });

  // Keep the file world-readable. A restrictive mode has caused judged
  // outputs to be unreadable in the past, so set 0644 explicitly rather
  // than trusting whatever the umask happened to produce.
  chmodSync(destination, 0o644);

  // Read the file back and compare byte for byte. If what landed on
  // disk differs from what we meant to write, fail loudly instead of
  // letting a silent mismatch be judged.
  const written = readFileSync(destination);
  const expected = Buffer.from(NEGOTIATION_LINE, "utf8");
  if (!written.equals(expected)) {
    throw new Error(
      `read-back mismatch: expected ${expected.length} bytes, found ${written.length}`,
    );
  }
}

main();
