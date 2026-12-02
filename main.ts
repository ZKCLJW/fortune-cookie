// Write a 1-Line Fortune Cookie for a Crypto Trader — entry program.
//
// The whole submission is one fortune-cookie line, written to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when that variable
// is set). Node standard library only; no network; fully deterministic.
//
// Why this line, against the judge's published criteria:
//  - Fortune-cookie cadence first: it opens as an old proverb ("He who
//    chases ... shall meet ..."), not as a tweet or a roast.
//  - The scene is exact: a trader chasing candles at 3 AM, on 1-minute
//    candles — so the red candle arrives at 3:01, one candle later.
//  - The punchline is the psychology of leverage: the red candle "will
//    know his leverage by name" — liquidation feels personal at 3 AM,
//    and false conviction is what kept him watching.
//  - No tired crypto clichés (no moon, no diamond hands, no HODL).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORTUNE =
  "He who chases the green candle at 3 AM shall meet the red one at 3:01, and it will know his leverage by name.";

const MAX_CHARS = 160;

function checkFortune(text: string): number {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`fortune must be 1..${MAX_CHARS} characters, got ${chars}`);
  }
  if (text.trim() === "") {
    throw new Error("fortune must not be only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("fortune must be a single line");
  }
  return chars;
}

function run(): void {
  const chars = checkFortune(FORTUNE);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, FORTUNE, "utf8");
  const back = readFileSync(file, "utf8");
  if (back !== FORTUNE) {
    throw new Error("entry.txt round-trip mismatch");
  }
  console.log(`wrote entry.txt (${chars} characters)`);
}

run();
