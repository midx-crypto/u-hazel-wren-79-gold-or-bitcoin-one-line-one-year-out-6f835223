// Gold or Bitcoin: One Line, One Year Out
// Writes a single judged line to /output/entry.txt.
// The line is a fixed, hand-written string: no network, no randomness,
// no environment input, so every run produces byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Bitcoin: since the halving it issues slower than gold is mined, capped at 21M. If ETF flows reverse, volatility is the tax on scarcity.";

// Self-check the gate the sealed scorer enforces: 1-140 chars, not only
// whitespace, single line. Fail loudly instead of writing an invalid entry.
if (LINE.length < 1 || LINE.length > 140 || !LINE.trim() || LINE.includes("\n")) {
  throw new Error(`entry line fails the gate: ${LINE.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
