import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Bitcoin Next Friday: one exact USD call for Friday 18 Dec 2026 + one reason.
// Live check 13 Dec 2026 ~07:11 WIB: BTC $47,597 (CoinGecko, +1.03% 24h),
// up from ~$43,042 a week earlier; Fear & Greed Index 7 (extreme fear).
// Call: +2.4% grind to $48,750 into Friday as light positioning covers.
const entry =
  "BTC $48,750 Friday 18 Dec: Fear & Greed at 7 (extreme fear) as price grinds higher, so light positioning and short covering lift bids.";

// Gate: entry.txt must be 1-160 characters and not only whitespace.
const text = entry.trim();
if (text.length < 1 || text.length > 160) {
  throw new Error(`entry length ${text.length} outside 1-160`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
