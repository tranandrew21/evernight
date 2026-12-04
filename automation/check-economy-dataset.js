// Validates the approved economy baseline (EVN-ECO-001, directorAuthorizedDevelopmentBaselines.economy)
// in docs/game-balance-studio/evernight-balance.json against the invariants the design requires (§6.4, §4.3).
// Usage (repository root): node automation/check-economy-dataset.js
// Exit code 0 = all invariants hold, 1 = violation.
'use strict';
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'docs/game-balance-studio/evernight-balance.json'), 'utf8'));
const eco = data.directorAuthorizedDevelopmentBaselines && data.directorAuthorizedDevelopmentBaselines.economy;
const errors = [];
const fail = (m) => errors.push(m);
if (!eco) {
  console.error('economy baseline missing');
  process.exit(1);
}

// Rarity weights: six tiers, sum 100, Transcendent never obtainable.
const w = eco.lootTables.equipmentRarityWeights;
for (const [name, row] of Object.entries(w)) {
  if (name === 'order') continue;
  if (row.length !== 6) fail(`${name}: expected 6 weights`);
  const sum = row.reduce((a, b) => a + b, 0);
  if (sum !== 100) fail(`${name}: weights sum ${sum}, expected 100`);
  if (row[5] !== 0) fail(`${name}: Transcendent weight must be 0`);
}

// Item value and prices.
const iv = eco.itemValue;
const rarities = ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'];
const value = (cat, iL, r) => Math.round(iv.categoryBase[cat] * (1 + 0.2 * (iL - 1)) * iv.rarityValueMultiplier[r]);
const sell = (v) => Math.max(1, Math.floor(0.2 * v));
for (const cat of Object.keys(iv.categoryBase)) {
  for (const b of eco.itemLevelBands) {
    for (const r of rarities) {
      const v = value(cat, b.itemLevel, r);
      if (!(sell(v) < v)) fail(`sell >= buy for ${cat} iL${b.itemLevel} ${r}`);
    }
  }
}
for (const c of eco.consumables) if (!(c.sell < c.buy)) fail(`${c.id}: sell >= buy`);

const matSell = Object.fromEntries(eco.materials.map((m) => [m.id, m.sell]));
const outputSell = {
  'RCP-WPN-SWD-U06': sell(value('Weapon', 6, 'Uncommon')),
  'RCP-ARM-SWD-U06': sell(value('Chest', 6, 'Uncommon')),
  'RCP-WPN-SWD-R11': sell(value('Weapon', 11, 'Rare')),
  'RCP-ARM-SWD-R11': sell(value('Chest', 11, 'Rare')),
  'RCP-CON-HP-001': eco.consumables.find((c) => c.id === 'CON-HP-001').sell,
  'RCP-CON-MP-001': eco.consumables.find((c) => c.id === 'CON-MP-001').sell,
};
for (const r of eco.crafting.recipes) {
  let cost = r.gold;
  for (const [id, q] of Object.entries(r.inputs)) {
    if (matSell[id] === undefined) fail(`${r.id}: unknown input ${id}`);
    cost += (matSell[id] || 0) * q;
  }
  if (outputSell[r.id] === undefined) fail(`${r.id}: no output price rule`);
  else if (!(outputSell[r.id] < cost)) fail(`${r.id}: crafting profits on resale (${outputSell[r.id]} >= ${cost})`);
}

// Salvage: yields worth less than selling the item (cheapest item of that rarity, iL1 helmet).
for (const [rar, yields] of Object.entries(eco.crafting.salvage)) {
  let maxWorth = 0;
  for (const [id, [, hi]] of Object.entries(yields)) maxWorth += (matSell[id] || 0) * hi;
  const itemSell = sell(value('Helmet', 1, rar));
  if (!(maxWorth <= itemSell)) fail(`salvage ${rar}: yield worth ${maxWorth} > item sell ${itemSell}`);
}

if (errors.length) {
  for (const e of errors) console.error('ECONOMY ' + e);
  process.exit(1);
}
console.log(`Economy dataset OK: invariants hold (dataset ${data.version}).`);
