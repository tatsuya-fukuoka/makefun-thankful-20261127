import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OPENING = `You will read many pages today, quickly, the way rain crosses a roof. This one asks for nothing. No score to defend, no trick in the margins. Only this: somewhere in the middle of all that reading, one small room went quiet. A cup of tea is cooling beside the page. Outside, the light is doing its slow evening work on the hills. You were here, and the work was witnessed — not measured, witnessed.`;

const CLOSING = `That is the whole of it. When you turn to the next page, as you must, let this one stay a moment longer than it should, the way a kind sentence stays. Thank you for reading slowly, once, in a place built for speed.`;

const TEXT = OPENING + " " + CLOSING;

function writeEntry(): void {
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), TEXT + "\n", "utf8");
}

writeEntry();
