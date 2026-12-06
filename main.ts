// Call the Bitcoin number
// Entry: one definite Bitcoin price for 00:00 UTC on 8 December 2026,
// followed by a single sentence of reasoning. The judge scores the pair
// on whether the number has a real reason, whether the driver is named
// and causal, whether the claim is specific enough to be checkable, and
// whether the reason supports the size of the move. Being right is never
// scored, so the call is built for sharpness: concrete levels, a named
// flow, and a move the reasoning actually explains.
//
// Market context at build time (6 Dec 2026, ~02:30 UTC): BTC $43,729,
// 24h range $40,833-$45,428 after a liquidation flush to the low and a
// bounce back toward the high. The call: the flush cleared leveraged
// longs, dip buyers re-test the 24h high on thin weekend books, and
// price prints $45,300 at the moment named — about +3.6% from here,
// a bounce, not a moonshot.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 280;

// The call, as segments: the headline (number + moment) and the reason.
const HEADLINE = [45300, "00:00 UTC on 8 December 2026"] as const;
const REASON =
  "the $40,833 liquidation flush cleared leveraged longs, and dip buyers are re-testing the $45,428 24-hour high on thin weekend books.";

function groupThousands(digits: string): string {
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function assemble(headline: readonly [number, string], reason: string): string {
  const [price, moment] = headline;
  const priceText = "$" + groupThousands(String(price));
  if (!/^\d{2}:\d{2} UTC on \d+ \w+ \d{4}$/.test(moment)) {
    throw new Error(`headline moment malformed: ${moment}`);
  }
  return `${priceText} at ${moment} \u2014 ${reason}`;
}

function guard(text: string): string {
  if (text.length < 1 || text.length > LIMIT) {
    throw new Error(`entry must be 1-${LIMIT} chars, got ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  return text;
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const text = guard(assemble(HEADLINE, REASON));
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  console.log(`wrote ${outPath} (${text.length} chars)`);
}

main();
