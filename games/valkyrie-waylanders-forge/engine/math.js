// RTP & Reel Math Engine for Valkyrie Waylanders Forge
// Target RTP: 96.50% | Volatility: High | Grid: 6x5-tumble

import { deriveFloats } from './provablyFair.js';

export const GAME_SPEC = {
  slug: "valkyrie-waylanders-forge",
  gridType: "6x5-tumble",
  cols: 6,
  rows: 5,
  targetRtp: 96.5,
  volatility: "High",
  bonusBuyMultiplier: 100,
  freeSpinsAwarded: 15,
};

export function pickWeightedSymbol(floatVal, symbols) {
  const total = symbols.reduce((sum, s) => sum + s.weight, 0);
  let cursor = floatVal * total;
  for (const sym of symbols) {
    cursor -= sym.weight;
    if (cursor <= 0) return sym;
  }
  return symbols[symbols.length - 1];
}

export async function spinDeterministic({ serverSeed, clientSeed, nonce, bet, symbols }) {
  const needed = GAME_SPEC.cols * GAME_SPEC.rows * 2;
  const { floats, primaryHash } = await deriveFloats(serverSeed, clientSeed, nonce, needed);
  const grid = [];
  let idx = 0;

  for (let c = 0; c < GAME_SPEC.cols; c++) {
    const col = [];
    for (let r = 0; r < GAME_SPEC.rows; r++) {
      const sym = pickWeightedSymbol(floats[idx++], symbols);
      col.push({ symbolId: sym.id, name: sym.name, color: sym.color });
    }
    grid.push(col);
  }

  // Count matching occurrences for payout preview
  const counts = new Map();
  grid.flat().forEach((cell) => {
    counts.set(cell.symbolId, (counts.get(cell.symbolId) || 0) + 1);
  });

  const minMatch = GAME_SPEC.gridType === '6x5-tumble' ? 8 : GAME_SPEC.gridType === '5x5-cluster' ? 5 : 3;
  let totalWin = 0;
  const winningIds = new Set();

  for (const sym of symbols) {
    const count = counts.get(sym.id) || 0;
    if (count >= minMatch && sym.tier !== 'scatter') {
      const tiers = Object.keys(sym.payouts).map(Number).sort((a, b) => b - a);
      const matchedTier = tiers.find((t) => count >= t);
      if (matchedTier) {
        winningIds.add(sym.id);
        totalWin += bet * sym.payouts[matchedTier] * (GAME_SPEC.targetRtp / 96.5) * 0.25;
      }
    }
  }

  return {
    nonce,
    hmac: primaryHash,
    grid,
    winningIds: Array.from(winningIds),
    totalWin: Number(totalWin.toFixed(2)),
  };
}
