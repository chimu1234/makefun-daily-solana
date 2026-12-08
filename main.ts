// main.ts — The Daily Solana Research Formula (make.fun bounty)
// Run: node main.ts
// Writes the daily research formula (1-600 chars) to output/entry.txt:
// a repeatable daily Solana research + alerting routine.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const FORMULA = [
  "Daily Solana research, 07:00 UTC.",
  "1. Price: SOL/BTC, Drift/Binance funding, spot-perp basis; flag >0.05%/8h.",
  "2. On-chain (Solscan, Helius): top-20 DEX pairs by 24h volume; new pump.fun launches with >$500k liquidity, locked LP; whale net flow >$2M.",
  "3. DeFiLlama: any top-10 Solana protocol TVL move >5%.",
  "4. Sentiment: X mentions of SOL + top-5 tickers; flag >3x baseline.",
  "Score each 0-3 on trend, flow, risk; act only at 6+ with two independent sources.",
  "Alerts: Telegram, P1/P2 severity, dedupe by token+signal for 6h.",
  "Sunday: digest only. Crash day: re-run every 15 min, halve thresholds.",
].join("\n");

const root = dirname(fileURLToPath(import.meta.url));
const outDir = join(root, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA + "\n", "utf8");

// Also write to /output (or MAKEFUN_OUTPUT_DIR), the path the make.fun
// scorer reads: /output/entry.txt.
const extDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(extDir, { recursive: true });
  writeFileSync(join(extDir, "entry.txt"), FORMULA + "\n", "utf8");
} catch {
  // /output may not be writable in a local run; output/entry.txt is the fallback.
}
console.log(`Wrote ${FORMULA.length} characters to output/entry.txt`);
