import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One sentence to grow AgentQuest: a check-in streak that visibly
// upgrades the badge, so every daily check-in mints progress.
// Deterministic by design: no randomness, no clock, no network —
// the same sentence is written on every run.
// Drand anchor (fetched before the first write of this file): round 6709487.
const sentence = `
  Turn daily check-ins into a streak that visibly
  upgrades your badge — 7 straight days evolve it
  to Silver, 30 to Gold, and each upgrade mints a
  new badge — so checking in daily becomes the way
  to visibly grow your collection.
`
  .replace(/\s+/g, " ")
  .trim();

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence + "\n", "utf8");
process.stdout.write(sentence + "\n");
