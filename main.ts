// main.ts — The Daily Solana Research Formula (make.fun bounty)
// Writes the daily research formula (1-600 chars) to /output/entry.txt:
// a repeatable daily Solana research + alerting routine.
//
// IMPORTANT: the grading sandbox mounts this repo READ-ONLY at /bot, so
// this program must NEVER write inside the repo directory. It writes only
// to MAKEFUN_OUTPUT_DIR (or /output), which the sandbox provides writable.
// Run: node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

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

// Self-check: the sealed scorer only accepts 1-600 chars of UTF-8 text.
if ([...FORMULA].length < 1 || [...FORMULA].length > 600) {
  throw new Error(
    `Formula must be 1-600 characters, got ${[...FORMULA].length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), FORMULA + "\n", "utf8");
} catch (err) {
  console.error(
    `Could not write to ${outDir}: ${err instanceof Error ? err.message : String(err)}`,
  );
  process.exit(1);
}
console.log(`Wrote ${FORMULA.length} characters to ${join(outDir, "entry.txt")}`);
