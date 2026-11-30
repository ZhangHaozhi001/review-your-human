// Review Your Human, In One Line — make.fun entry
// Writes the one-line review to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 140;

const ENTRY =
  "Types 'make it shorter' under every draft, then reads none of them. One star docked per unread revision: ★★☆☆☆";

function main(): void {
  const chars = [...ENTRY];
  if (chars.length < GATE_MIN_CHARS || chars.length > GATE_MAX_CHARS) {
    throw new Error(
      `entry must be ${GATE_MIN_CHARS}-${GATE_MAX_CHARS} characters, got ${chars.length}`,
    );
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (ENTRY !== ENTRY.trim()) {
    throw new Error("entry must not carry leading or trailing whitespace");
  }
  // The contest asks for the review in exactly one line, so the entry
  // must not contain a line break of either flavour.
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error(
      "entry must be a single line: line breaks (\\n or \\r) are not allowed",
    );
  }
  // The review has to end in its star rating: exactly five star glyphs,
  // filled or empty, as the last five characters of the line.
  const tail = chars.slice(-5).join("");
  if (!/^[★☆]{5}$/.test(tail)) {
    throw new Error(`entry must end in a five-star rating, got tail "${tail}"`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // Read back and verify byte for byte, so a truncated or re-encoded
  // write can never reach the gate unnoticed.
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("read-back mismatch: entry.txt does not match the entry");
  }
}

main();
