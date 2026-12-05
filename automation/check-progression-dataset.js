// Validates the CGA-07 progression proposal (EVN-PRG-001, PROPOSED - not approved)
// in docs/game-balance-studio/proposals/EVN-PRG-001-r1.json against its own stated rules.
// Usage (repository root): node automation/check-progression-dataset.js
// Exit code 0 = all invariants hold, 1 = violation.
'use strict';
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const p = JSON.parse(fs.readFileSync(path.join(root, 'docs/game-balance-studio/proposals/EVN-PRG-001-r1.json'), 'utf8'));
const errors = [];
const fail = (m) => errors.push(m);
const ATTRS = ['STR', 'DEX', 'VIT', 'INT', 'AGI', 'WIS'];

if (!/^PROPOSED/.test(p.status)) fail('status must stay PROPOSED until the director approves');

// Implemented development curves the reference build must match.
const damageFor = (L) => 12 + 1.5 * (L - 1);
const healthFor = (L) => 100 + 12 * (L - 1);
const xpToNext = (L) => 60 * L * L + 55;

// XP table: formula, monotonic, cumulative.
const prog = p.progression;
if (prog.maxLevel !== 30 || prog.alphaContentCap !== 15) fail('level caps changed');
let cum = 0;
let prev = 0;
prog.table.forEach((r, i) => {
  const L = i + 1;
  if (r.level !== L) fail(`table row ${i}: level ${r.level}`);
  if (r.xpToNext !== xpToNext(L)) fail(`L${L}: xpToNext ${r.xpToNext} != ${xpToNext(L)}`);
  if (r.xpToNext <= prev) fail(`L${L}: xpToNext not increasing`);
  prev = r.xpToNext;
  cum += r.xpToNext;
  if (r.cumulativeToNext !== cum) fail(`L${L}: cumulative ${r.cumulativeToNext} != ${cum}`);
});
if (prog.table.length !== prog.maxLevel - 1) fail('table must cover levels 1..maxLevel-1');

// Kill XP preserves implemented enemy rewards.
const xr = p.xpRewards;
const killXP = (L, tier) => Math.round((15 + 10 * L) * xr.tierMultiplier[tier]);
if (killXP(2, 'Normal') !== 35 || xr.currentEnemies.Thornwolf.xp !== 35) fail('Thornwolf XP must stay 35');
if (killXP(3, 'Heavy') !== 60 || xr.currentEnemies.Mossling.xp !== 60) fail('Mossling XP must stay 60');
const mults = xr.levelDifference.map((r) => r.mult);
for (let i = 1; i < mults.length; i++) if (mults[i] < mults[i - 1]) fail('level-difference multipliers must be non-decreasing');
if (Math.max(...mults) > 1.3) fail('level-difference bonus above +30 %');
if (xr.chapter1.rows.some((r, i) => i > 0 && r.cumulativeXP < xr.chapter1.rows[i - 1].cumulativeXP)) fail('Chapter 1 cumulative XP not monotonic');
const mq07 = xr.chapter1.rows.find((r) => r.quest === 'CH01-MQ07');
if (!mq07 || mq07.levelAfter < 3) fail('SWD-U7: level 3 must be reached by MQ07');

// Attributes: class totals, growth, reference parity.
const at = p.attributes;
const floor = Math.floor;
for (const [id, c] of Object.entries(at.classes)) {
  const base = ATTRS.reduce((s, k) => s + c.base[k], 0);
  const growth = ATTRS.reduce((s, k) => s + c.growth[k], 0);
  const free = Object.values(c.reference).reduce((s, v) => s + v, 0);
  if (base !== at.baseTotal) fail(`${id}: base total ${base} != ${at.baseTotal}`);
  if (Math.abs(growth - at.classGrowthPerLevel) > 1e-9) fail(`${id}: growth ${growth} != ${at.classGrowthPerLevel}`);
  if (free !== at.freePointsPerLevel) fail(`${id}: reference allocation ${free} != ${at.freePointsPerLevel}`);
}
const authorized = Object.entries(at.classes).filter(([, c]) => c.authorized).map(([id]) => id);
if (authorized.length !== 1 || authorized[0] !== 'swordsman') fail('only the Swordsman may be authorized');
const sw = at.classes.swordsman;
for (let L = 1; L <= prog.maxLevel; L++) {
  const a = {};
  for (const k of ATTRS) a[k] = floor(sw.base[k] + sw.growth[k] * (L - 1)) + (sw.reference[k] || 0) * (L - 1);
  const atk = 5 + 0.5 * (L - 1) + 0.5 * a[sw.physAttr];
  const hp = 52 + 8 * (L - 1) + 4 * a.VIT;
  if (Math.abs(atk - damageFor(L)) > 1e-9) fail(`parity L${L}: attack ${atk} != DamageFor ${damageFor(L)}`);
  if (Math.abs(hp - healthFor(L)) > 1e-9) fail(`parity L${L}: health ${hp} != MaxHealthFor ${healthFor(L)}`);
}
for (const b of at.builds15) {
  if (b.crit > 75) fail(`${b.build}: crit above 75 % cap`);
  if (b.posturePct > 30) fail(`${b.build}: posture bonus above cap`);
}

// Skills.
const sk = p.skills;
const sp = (L) => Math.max(0, L - sk.skillPoints.from + 1) * sk.skillPoints.perLevel;
if (sk.skillPoints.from !== 10) fail('first skill point must be at the approved tree level 10');
if (sp(15) !== sk.skillPoints.atAlphaCap) fail('skill points at Alpha cap mismatch');
if (sp(30) !== sk.skillPoints.atMaxLevel) fail('skill points at max level mismatch');
const m = sk.ranks.multipliers;
if (m.length !== 3 || m[0] !== 1 || !(m[1] > m[0] && m[2] > m[1])) fail('rank multipliers must be 1.00 then increasing (three ranks)');
if (sk.respec.freeBelowLevel !== 10) fail('respec beginner allowance changed');

if (errors.length) {
  console.error(`EVN-PRG-001 check FAILED (${errors.length}):\n - ` + errors.join('\n - '));
  process.exit(1);
}
console.log(`EVN-PRG-001 r1 proposal OK: ${prog.table.length} XP rows, ${Object.keys(at.classes).length} class profiles, parity L1-${prog.maxLevel}, Chapter 1 level ${xr.chapter1.mainPathLevel}`);
