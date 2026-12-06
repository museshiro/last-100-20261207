import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'd spend my last $100 on a $42 train ticket home and $58 of groceries for my mum's fridge, because the last time I visited I ate her food and left her with an empty shelf and a smile she faked.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
} catch (error) {
  console.error("Failed to write /output/entry.txt:", error);
  process.exit(1);
}
