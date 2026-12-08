// One Bold Line: Crypto and AI Predictions for 2027
// Entry: one line, a bold prediction for crypto and AI in 2027. The whole
// entry is judged on this line alone, so it commits to a concrete, checkable
// outcome: autonomous AI agents earning over $1 billion in on-chain fees in
// 2027 and spending it on compute with no human signing off. No hedge, no
// slogan, no vague optimism.
// The program writes the line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt) and validates it against the gate:
// UTF-8 text, 1-200 characters, a single line, not only whitespace.
import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "In 2027, autonomous AI agents will earn over $1 billion in on-chain fees and spend it all on compute before any human signs off on it.";

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (/[\u0000-\u001f]/.test(line)) {
    throw new Error("entry must not contain control characters");
  }
  if (line.length > 200) {
    throw new Error(`entry is ${line.length} chars, over the 200-char cap`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
validate(LINE);
fs.mkdirSync(outDir, { recursive: true });
const target = path.join(outDir, "entry.txt");
fs.writeFileSync(target, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${target}`);
console.log(LINE);
