// Verifies that the Command Center's embedded Game Balance Studio defaults (index.html, `const defaults`)
// match the canonical dataset docs/game-balance-studio/evernight-balance.json.
// Usage (repository root): node automation/check-balance-parity.js
// Exit code 0 = identical, 1 = drift (the JSON is authoritative; reconcile index.html or record an approved change).
'use strict';
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const match = html.match(/const defaults=(\{version:[\s\S]*?history:\[\]\});/);
if (!match) {
  console.error('index.html: Game Balance Studio `const defaults` not found');
  process.exit(1);
}
// The matched text is a plain object literal from this repository's own file.
const app = Function('return ' + match[1])();
const data = JSON.parse(fs.readFileSync(path.join(root, 'docs/game-balance-studio/evernight-balance.json'), 'utf8'));

const pairs = [
  ['version', app.version, data.version],
  ['status', app.status, data.status],
  ['weapons', app.weapons, data.weapons],
  ['rarities', app.rarities, data.rarities],
  ['formula.attributeCoefficient', app.formula.attributeCoefficient, data.formula.attributeCoefficient],
  ['formula.defenseConstant', app.formula.defenseConstant, data.formula.defenseConstant],
];
let drift = 0;
for (const [name, a, b] of pairs) {
  if (JSON.stringify(a) !== JSON.stringify(b)) {
    drift++;
    console.error(`DRIFT ${name}\n  index.html: ${JSON.stringify(a)}\n  dataset:    ${JSON.stringify(b)}`);
  }
}
if (drift) process.exit(1);
console.log(`Balance parity OK: ${pairs.length} fields match (dataset ${data.version}, ${data.status}).`);
