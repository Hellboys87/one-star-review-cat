import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The sealed gate requires entry.txt to hold a single one-star review of
// 1–130 characters (UTF-8, not only whitespace), on one line. Guard the
// text at runtime so a future edit to REVIEW can never silently break it.
const REVIEW =
  "He moved my sunbeam chair for a ring light, then acted shocked when I sat on his keyboard during every single call.";

const charCount = [...REVIEW].length;
if (REVIEW.trim().length === 0) {
  throw new Error("REVIEW must not be empty or whitespace-only");
}
if (charCount < 1 || charCount > 130) {
  throw new Error(
    `REVIEW must be 1–130 characters, got ${charCount}`,
  );
}
if (/\r|\n/.test(REVIEW)) {
  throw new Error("REVIEW must be a single line (no newline characters)");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
