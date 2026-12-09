import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-sentence debugging rule: a silent success is the trap; the move is to
// verify the observable side effect instead of trusting the return code.
const RULE =
  "When a call returns success but nothing visibly changed, stop trusting the return code and assert the side effect you expected — the file, the row, the message — before debugging anything else.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const text = RULE.trim();
if (text.length < 1 || text.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${text.length}`);
}
if (text.includes("\n")) {
  throw new Error("entry must be a single line");
}
// Exactly one sentence: a single terminal period, no other sentence ends.
const sentenceEnds = (text.match(/[.!?]/g) ?? []).length;
if (sentenceEnds !== 1 || !text.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

writeFileSync(join(outDir, "entry.txt"), text, "utf8");
