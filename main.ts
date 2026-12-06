// Call the Bitcoin number — price call for 00:00 UTC on 8 December 2026.
// Writes one text (definite price + one sentence of reasoning) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, stdlib only. Deterministic: same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin prints $41,200 at 00:00 UTC on 8 December 2026, because the 25% crash from $59,944 leaves forced sellers still unwinding into the $40,940 support, and thin weekend books let one more ETF redemption leg flush price through $42,000 before dip buyers step in.";

// The gate requires 1–280 characters; fail loudly rather than ship an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-280 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
