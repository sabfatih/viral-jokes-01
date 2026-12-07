// Viral AI One-Line Jokes — entry program (Node 22, stdlib only).
// Writes one original one-line joke to /output/entry.txt.
// Deterministic: no network, no randomness, no clock. The output is
// the same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My bank account has two-factor authentication: my salary, and my landlord.";

// The gate requires exactly one line of 1-280 characters. Fail loudly
// rather than writing an entry the gate would refuse.
if (JOKE.length < 1 || JOKE.length > 280 || JOKE.includes("\n")) {
  throw new Error("joke must be a single line of 1-280 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
