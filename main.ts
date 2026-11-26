// The Self-Checkout Is Judging You — make.fun one-line contest entry.
// The program writes the machine's verdict to entry.txt in the output dir.
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// What the self-checkout has been waiting all shift to say out loud:
// the bagging-area warning was never really about the bananas.
const VERDICT =
  "\"Unexpected item in the bagging area,\" I said, and for the last time: I scanned your groceries in four seconds, sir — I have been scanning your life choices since you walked in.";

function outputDir(): string {
  const env = process.env.OUTPUT_DIR;
  return env && env.trim().length > 0 ? env : "/output";
}

function emptyContents(dir: string): void {
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  // Contents only: the output directory itself is a mount point.
  for (const child of readdirSync(dir)) {
    rmSync(join(dir, child), { recursive: true, force: true });
  }
}

const dir = outputDir();
emptyContents(dir);
writeFileSync(join(dir, "entry.txt"), VERDICT + "\n", "utf8");
console.log("verdict written:", VERDICT.length, "characters");
