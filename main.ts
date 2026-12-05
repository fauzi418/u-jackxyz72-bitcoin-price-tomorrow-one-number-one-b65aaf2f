// Bitcoin Price Tomorrow — one number, one reason.
// Target: Binance BTC/USDT daily close at 00:00 UTC on 2026-12-07.
// Prediction written 2026-12-05 ~16:06 UTC, BTC spot ~$42,229
// (CoinGecko / Coinbase / Kraken; Binance API geo-blocked from this VM),
// down -17.4% in 24h and -29% in 7d after a flush to the $41,034 low.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "$44,000 — oversold bounce off the $41,034 low after a -17% flush, with buyers defending $41,000 support.";

const OUTPUT_PATH = "/output/entry.txt";

// The entry must be 1-280 UTF-8 characters: one exact price, one reason.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`Entry must be 1-280 characters, got ${ENTRY.length}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
console.log(ENTRY);
