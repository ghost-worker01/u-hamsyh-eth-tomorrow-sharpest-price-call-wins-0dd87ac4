// ETH Tomorrow: Sharpest Price Call Wins — entry program.
// Writes the one call (two sentences) to <output>/entry.txt.
// Deterministic: same bytes on every run. No network, no dependencies.
// NOTE: no decimal point anywhere in the entry text, so a naive
// sentence counter still reads exactly two sentences.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Thesis (spot ETH ~$1,421 at build time, 9 Dec 2026 ~05:46 UTC; 24h range
// $1,401-$1,467, Dec 8 low $1,424, Dec 7 low $1,417, Dec 6 low $1,327,
// Dec 7 high $1,518, -13.6% over 7 days): ETH is already pinned under the
// $1,467 Dec 8 high with a 15-day spot-ETF outflow streak behind it, and the
// hawkish FOMC decision on 9 Dec 19:00 UTC plus the dots is the catalyst
// that breaks the $1,407 shelf and flushes price toward $1,341 — still
// above the Dec 6 washout low $1,327, so the move is a flush, not a crash.
// The call is falsifiable: a daily close back above $1,467 kills it.
// Target $1,341 was used by no other entry.
// Why $1,407 and $1,467: $1,407 is the shelf that held the Dec 8 session,
// sitting just above the 24h low $1,401 — losing it traps the last intraday
// buyers and leaves open air down to $1,341. $1,467 is the Dec 8 high, so
// only a daily close above it traps the shorts instead; a wick through it
// during FOMC volatility is noise, not a reversal.
const ENTRY =
  "ETH drops to $1,341 tomorrow: the 15th straight ETF outflow day plus hawkish FOMC dots break $1,407 support. Wrong on a daily close above $1,467.";

if (ENTRY.length < 1 || ENTRY.length > 240) {
  throw new Error(`entry length ${ENTRY.length} outside 1-240 chars`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/tmp/eth-tomorrow-out";
mkdirSync(out, { recursive: true });
// Clear only the entries inside the output dir — never the dir itself.
for (const name of readdirSync(out)) {
  rmSync(join(out, name), { recursive: true, force: true });
}
const dest = join(out, "entry.txt");
writeFileSync(dest, ENTRY, "utf8");
chmodSync(dest, 0o644);
console.log(`wrote ${dest} (${ENTRY.length} chars)`);
