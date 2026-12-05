// Validates the CGA-07 progression proposal (EVN-PRG-001 r2, PROPOSED - not approved)
// in docs/game-balance-studio/proposals/EVN-PRG-001-r2.json against its own stated rules.
// r1 (EVN-PRG-001-r1.json) is kept for history and is not checked.
// Usage (repository root): node automation/check-progression-dataset.js
// Exit code 0 = all invariants hold, 1 = violation.
'use strict';
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const p = JSON.parse(fs.readFileSync(path.join(root, 'docs/game-balance-studio/proposals/EVN-PRG-001-r2.json'), 'utf8'));
const errors = [];
const fail = (m) => errors.push(m);
const ATTRS = ['STR', 'DEX', 'VIT', 'INT', 'AGI', 'WIS'];

if (p.revision !== 'r2') fail('expected revision r2');
if (!/^(PROPOSED|APPROVED)/.test(p.status)) fail('status must be PROPOSED or APPROVED');
// v0.3.0: the approved values live in the dataset and must equal the proposal.
const ds = JSON.parse(fs.readFileSync(path.join(root, 'docs/game-balance-studio/evernight-balance.json'), 'utf8'));
const base = ds.directorAuthorizedDevelopmentBaselines && ds.directorAuthorizedDevelopmentBaselines.progression;
if (/^APPROVED/.test(p.status)) {
  if (!base) fail('approved proposal but no dataset progression baseline');
  else for (const k of ['caps', 'progression', 'xpRewards', 'attributes', 'skills', 'levels']) if (JSON.stringify(base[k]) !== JSON.stringify(p[k])) fail('dataset progression.' + k + ' differs from the proposal');
}

// Implemented development curves the Swordsman reference build must match.
const damageFor = (L) => 12 + 1.5 * (L - 1);
const healthFor = (L) => 100 + 12 * (L - 1);
const xpToNext = (L) => 60 * L * L + 55;
const oldXp = (L) => Math.floor(80 * Math.pow(L, 1.55));
const cumTo = (L, f = xpToNext) => { let s = 0; for (let i = 1; i < L; i++) s += f(i); return s; };
const levelFrom = (t, cap = 30) => { let L = 1; while (L < cap && t >= xpToNext(L)) { t -= xpToNext(L); L++; } return [L, t]; };

// Caps (director direction 2026-12-04).
const c = p.caps;
if (c.dataMaxLevel !== 30 || c.developmentTestCap !== 15 || c.privateAlphaCap !== 5) fail('caps must be 30 / 15 / 5');

// XP table.
const prog = p.progression;
let prev = 0;
prog.table.forEach((r, i) => {
  const L = i + 1;
  if (r.level !== L || r.xpToNext !== xpToNext(L)) fail(`L${L}: xpToNext ${r.xpToNext} != ${xpToNext(L)}`);
  if (r.xpToNext <= prev) fail(`L${L}: not increasing`);
  if (r.cumulativeToNext !== cumTo(L + 1)) fail(`L${L}: cumulative mismatch`);
  if (r.devCurveXpToNext !== oldXp(L)) fail(`L${L}: implemented curve mismatch`);
  prev = r.xpToNext;
});
if (prog.table.length !== 29) fail('XP table must cover levels 1-29');

// Kill XP.
const xr = p.xpRewards;
const diff = (pl, el) => { const d = el - pl; if (d <= -8) return 0.1; if (d <= -5) return 0.3; if (d <= -3) return 0.7; if (d <= 2) return 1; return Math.min(1.3, 1 + 0.1 * (d - 2)); };
const killXP = (el, tier, pl) => Math.floor(((15 + 10 * el) * xr.tierPercent[tier] * Math.round((pl == null ? 1 : diff(pl, el)) * 100) + 5000) / 10000);
if (killXP(2, 'Normal') !== 35 || killXP(3, 'Heavy') !== 60) fail('Thornwolf 35 / Mossling 60 must be preserved');
for (const s of prog.staleEnemyXP) {
  const tier = s.enemy === 'Mossling' ? 'Heavy' : 'Normal';
  if (s.xp !== killXP(s.enemyLevel, tier, s.playerLevel)) fail(`stale XP ${s.enemy} vs L${s.playerLevel}`);
}

// Chapter 1: canonical quest XP and results.
const ch = xr.chapter1;
for (const [name, r] of Object.entries(ch.results)) {
  const qsum = r.rows.reduce((a, x) => a + x.questXP, 0);
  if (qsum !== 1100) fail(`${name}: Chapter 1 main quest XP ${qsum} != canonical 1100`);
  for (let i = 1; i < r.rows.length; i++) if (r.rows[i].cumulativeXP < r.rows[i - 1].cumulativeXP) fail(`${name}: cumulative not monotonic`);
  if (r.levelAtMQ07 < 3) fail(`${name}: SWD-U7 needs level 3 by MQ07`);
  if (r.completionistLevel > c.privateAlphaCap) fail(`${name}: exceeds private Alpha cap`);
  if (r.mainPathLevel !== levelFrom(r.mainPathXP, 5)[0]) fail(`${name}: main path level mismatch`);
}
if (ch.zeroKills.levelAfterMQ07QuestOnly < 3) fail('level 3 by MQ07 must not depend on kill counts');

// Attributes.
const at = p.attributes;
for (const [id, k] of Object.entries(at.classes)) {
  if (ATTRS.reduce((s, a) => s + k.base[a], 0) !== at.baseTotal) fail(`${id}: base total`);
  if (Math.abs(ATTRS.reduce((s, a) => s + k.growth[a], 0) - at.classGrowthPerLevel) > 1e-9) fail(`${id}: growth`);
  if (Object.values(k.reference).reduce((s, v) => s + v, 0) !== at.freePointsPerLevel) fail(`${id}: reference allocation`);
}
const auth = Object.entries(at.classes).filter(([, k]) => k.authorized).map(([id]) => id);
if (auth.length !== 1 || auth[0] !== 'swordsman') fail('only the Swordsman may be authorized');
const sw = at.classes.swordsman;
const vitOpts = { 'V-A': [52, 8, 4], 'V-B': [64, 9, 3] };
for (const [opt, [b, pl, pv]] of Object.entries(vitOpts)) {
  if (!at.vitOptions[opt] || !at.vitOptions[opt].includes(`${b} + ${pl}(L-1) + ${pv} VIT`)) fail(`VIT option ${opt} text mismatch`);
  for (let L = 1; L <= 30; L++) {
    const a = {};
    for (const k of ATTRS) a[k] = Math.floor(sw.base[k] + sw.growth[k] * (L - 1)) + (sw.reference[k] || 0) * (L - 1);
    const atk = 5 + 0.5 * (L - 1) + 0.5 * a.STR;
    const hp = b + pl * (L - 1) + pv * a.VIT;
    if (Math.abs(atk - damageFor(L)) > 1e-9) fail(`parity ${opt} L${L}: attack`);
    if (Math.abs(hp - healthFor(L)) > 1e-9) fail(`parity ${opt} L${L}: health ${hp} != ${healthFor(L)}`);
  }
}
for (const rows of Object.values(at.sensitivity)) for (const r of rows) if (r.critPct > 75) fail('crit above 75 % cap');

// Skills.
const sk = p.skills;
const sp = (L) => Math.max(0, L - sk.skillPoints.from + 1);
if (sk.skillPoints.from !== 10 || sp(15) !== sk.skillPoints.atDevCap || sp(30) !== sk.skillPoints.atMaxLevel) fail('skill points mismatch');
if (sp(c.privateAlphaCap) !== sk.skillPoints.privateAlpha) fail('private Alpha skill points must be 0');
if (sk.ranks.rankable.SwordmastersFocus !== false || sk.ranks.rankable.AstralSeverance !== false) fail('Focus and Astral must not be rankable');
const m = sk.ranks.multipliers;
if (!(m['1'] === 1 && m['2'] > m['1'] && m['3'] > m['2'])) fail('rank multipliers must increase from 1.00');

// Migration examples.
for (const e of p.migration.examples) {
  const [lvl, rem] = e.old.match(/L(\d+) \+ (\d+)/).slice(1).map(Number);
  const life = cumTo(lvl, oldXp) + rem;
  if (e.lifetimeOld !== life) fail(`migration ${e.old}: lifetime`);
  if (e.newLevel < lvl) fail(`migration ${e.old}: level lowered`);
  if (e.newTotalXP !== cumTo(e.newLevel) + e.newRemainder) fail(`migration ${e.old}: TotalXP inconsistent`);
  if (e.newRemainder >= xpToNext(e.newLevel)) fail(`migration ${e.old}: remainder exceeds bar`);
  if (e.freePoints !== 2 * (e.newLevel - 1) || e.skillPoints !== Math.max(0, e.newLevel - 9)) fail(`migration ${e.old}: points`);
}

if (errors.length) {
  console.error(`EVN-PRG-001 r2 check FAILED (${errors.length}):\n - ` + errors.join('\n - '));
  process.exit(1);
}
console.log(`EVN-PRG-001 r2 proposal OK: caps 5/15/30, ${prog.table.length} XP rows, parity V-A and V-B L1-30, Chapter 1 canonical 1100 XP in ${Object.keys(ch.results).length} scenarios, ${p.migration.examples.length} migration examples`);
