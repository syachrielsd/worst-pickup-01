import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// The worst pickup line an AI could plausibly deliver, in three beats:
// a compatibility score, the missing percentage named as consent, and
// the machine's fix for it — scheduling a prompt. Flat, over-helpful,
// faintly ominous: romance processed as a settings dialog.
const LINE =
  "You're 98.6% compatible with me — the missing 1.4% is consent, which I'm told is important and have scheduled a prompt for Friday.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the intended line");
}
if (written.length < 1 || written.length > 140) {
  throw new Error(`line must be 1-140 chars, got ${written.length}`);
}
