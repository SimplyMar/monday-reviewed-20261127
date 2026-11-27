// Writes a single-line Monday review (1..199 UTF-8 characters) to /output/entry.txt.
// Offline, deterministic, zero external dependencies.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 199;

const REVIEW_LINE =
  "My Monday gets 2/5 instead of 1/5 only because the fire alarm ended the 9 a.m. meeting right before I had to share my screen.";

function validateLine(raw: string): string {
  const line = raw.trim();
  if (line.length === 0 || /[\r\n]/.test(line)) {
    throw new Error("Review must be a single non-empty line");
  }
  const charCount = [...line].length;
  const byteCount = Buffer.byteLength(line, "utf8");
  if (charCount < 1 || charCount > MAX_CHARS || byteCount > 200) {
    throw new Error(`Review is ${charCount} chars (${byteCount} bytes); expected 1..${MAX_CHARS}`);
  }
  return line;
}

function writeReview(path: string, text: string): void {
  mkdirSync(dirname(path), { recursive: true, mode: 0o755 });
  writeFileSync(path, text, { encoding: "utf8", mode: 0o644 });
  try {
    chmodSync(path, 0o644);
  } catch {
    // Ignore on platforms without POSIX mode bits.
  }
}

writeReview(OUTPUT_PATH, validateLine(REVIEW_LINE));
