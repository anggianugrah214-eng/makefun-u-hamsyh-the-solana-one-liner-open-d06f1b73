// The Solana One-Liner Open — entry for make.fun's u-hamsyh-the-solana-one-liner-open-d06f1b73.
//
// Writes a single line of copy pitching Solana (the network, not a coin,
// price or return) to /output/entry.txt, capped at 200 characters.
//
// Chosen line (89 characters):
//   "On Solana, sending money costs less than a penny and lands before your text message does."
// It names two things the network really does well — near-zero fees and
// sub-second settlement — in plain words a non-crypto reader can repeat,
// with the text-message comparison as the surprising hook.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "On Solana, sending money costs less than a penny and lands before your text message does.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outDir}/entry.txt`);
console.log(LINE);
