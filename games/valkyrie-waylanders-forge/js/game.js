// Main Game Controller for Valkyrie Waylanders Forge
import { generateSeed, sha256 } from '../engine/provablyFair.js';
import { spinDeterministic, GAME_SPEC } from '../engine/math.js';
import { AudioSynthesizer } from '../engine/audio.js';

const audio = new AudioSynthesizer();

const state = {
  balance: 10000,
  bet: 2,
  lastWin: 0,
  nonce: 0,
  serverSeed: generateSeed(32),
  serverSeedHash: '',
  clientSeed: generateSeed(12),
  symbols: [],
};

async function init() {
  state.serverSeedHash = await sha256(state.serverSeed);
  const res = await fetch('./assets/symbols.json');
  const data = await res.json();
  state.symbols = data.symbols;
  updateHud();
  await handleSpin(false);
}

function updateHud() {
  document.getElementById('val-balance').textContent = '$' + state.balance.toFixed(2);
  document.getElementById('val-bet').textContent = '$' + state.bet.toFixed(2);
  document.getElementById('val-win').textContent = '$' + state.lastWin.toFixed(2);
  document.getElementById('pf-hash').textContent = state.serverSeedHash;
  document.getElementById('pf-client').textContent = state.clientSeed;
  document.getElementById('pf-nonce').textContent = String(state.nonce);
}

function renderGrid(grid, winningIds) {
  const container = document.getElementById('reel-grid');
  container.innerHTML = '';
  const winSet = new Set(winningIds);
  for (let r = 0; r < GAME_SPEC.rows; r++) {
    for (let c = 0; c < GAME_SPEC.cols; c++) {
      const cell = grid[c][r];
      const el = document.createElement('div');
      el.className = 'cell' + (winSet.has(cell.symbolId) ? ' win' : '');
      el.style.color = cell.color;
      el.textContent = cell.name;
      container.appendChild(el);
    }
  }
}

async function handleSpin(chargeBet = true) {
  if (chargeBet && state.balance < state.bet) return;
  if (chargeBet) state.balance -= state.bet;
  audio.spin();
  const outcome = await spinDeterministic({
    serverSeed: state.serverSeed,
    clientSeed: state.clientSeed,
    nonce: ++state.nonce,
    bet: state.bet,
    symbols: state.symbols,
  });
  state.lastWin = outcome.totalWin;
  state.balance += outcome.totalWin;
  renderGrid(outcome.grid, outcome.winningIds);
  if (outcome.totalWin > 0) audio.win();
  updateHud();
}

document.getElementById('btn-spin').addEventListener('click', () => handleSpin(true));
document.getElementById('btn-bet-up').addEventListener('click', () => { state.bet = Math.min(200, state.bet * 2); updateHud(); });
document.getElementById('btn-bet-down').addEventListener('click', () => { state.bet = Math.max(0.2, Number((state.bet / 2).toFixed(2))); updateHud(); });
document.getElementById('btn-bonus-buy').addEventListener('click', () => {
  const cost = state.bet * GAME_SPEC.bonusBuyMultiplier;
  if (state.balance >= cost) { state.balance -= cost; handleSpin(false); }
});
document.getElementById('btn-mute').addEventListener('click', (e) => {
  audio.muted = !audio.muted;
  e.target.textContent = audio.muted ? 'Sound: OFF' : 'Sound: ON';
});
document.getElementById('btn-fairness').addEventListener('click', () => document.getElementById('fairness-modal').showModal());
document.getElementById('btn-close-fairness').addEventListener('click', () => document.getElementById('fairness-modal').close());

init();
