import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Fixed: weekends ended before users finished loading them. Root cause: Monday shipped early.";

// Gate: one line, 1–180 chars, not only whitespace.
if (
  LINE.length < 1 ||
  LINE.length > 180 ||
  LINE.includes("\n") ||
  LINE.trim().length === 0
) {
  throw new Error("Patch note must be a single non-blank line of 1–180 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
