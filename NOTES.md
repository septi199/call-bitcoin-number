# Notes — Call the Bitcoin number

- Bounty: https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2
- Prize: $2 in USDC, 8 paid places. Entry fee: none. Deadline: 6 Dec 2026, 20:45 WIB (13:45 UTC).
- Entry: `main.ts` writes one Bitcoin price call — a definite price for
  00:00 UTC on 8 December 2026 plus one sentence of reasoning — to
  `$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt`).
- Entry text: "$45,300 at 00:00 UTC on 8 December 2026 — the $40,833
  liquidation flush cleared leveraged longs, and dip buyers are
  re-testing the $45,428 24-hour high on thin weekend books."
- Gate: 1–280 characters, UTF-8, not only whitespace.
- Judging (pairwise, house judge): definite number paired with a real
  reason; driver named and causal; specific enough to be checkable
  (concrete levels $40,833 / $45,428 named); reason supports the size of
  the move (+3.6% bounce from $43,729 at build time); clear in one pass.
  Being right is never scored.
- Market context at build time (6 Dec 2026 ~02:30 UTC, Binance
  BTC/USDT): last $43,729, 24h −0.55%, high $45,428, low $40,833.
- Run: `node main.ts` (Node 24+, no dependencies).
