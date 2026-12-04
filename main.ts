import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Fixed: weekends ended before users finished loading them. Root cause: Monday shipped early.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
