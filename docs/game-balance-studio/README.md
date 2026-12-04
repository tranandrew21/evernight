# Game Balance Studio

**Canonical dataset:** [`evernight-balance.json`](evernight-balance.json). It is the single machine-readable source for balance numbers. This README explains the data; it holds no values of its own.

**Status: DRAFT v0.1.1.** No draft value is approved for implementation; only `directorAuthorizedDevelopmentBaselines` (EVN-MP-001) is director-authorized, as initial tuning baselines.

## Where it came from

The Game Balance Studio is a tab of the Command Center app (`index.html`, the "Game Balance Studio" IIFE). Its only repository data was the hard-coded `const defaults` object. That object was extracted verbatim into `evernight-balance.json` at commit `c3e8d1e`. No value was changed.

| Content | In the dataset | Approval |
|---|---|---|
| Six starter weapons: base damage, attacks per second, crit chance %, crit multiplier | `weapons` (`weaponColumns` names the fields) | Draft |
| Six rarity power multipliers (Common 1 … Transcendent 3) | `rarities` | Draft, "illustrative, not final item budgets". The six-tier naming itself is director-approved (2026-12-02) |
| Damage model: attribute coefficient 0.5, defense constant K 100, formula expressions | `formula` | Proposed |
| Armor, class attributes, skills, enemies and bosses, level progression, loot, economy | `pendingDatasets` | **No numeric values exist** ("Design pending") |
| Revision history | `history` (empty in the repository) | — |
| Implemented development values read from the Roblox build (XP curve, max level) | `implementedDevelopmentValues` | **Implemented, not approved.** Used by the build today; replace when a Level Progression dataset is approved |
| Director-authorized development baselines: universal MP regeneration 3 % / 8 %, Swordsman base MP 100, MP potion 25 % / 45 s, Swordsman ability MP costs | `directorAuthorizedDevelopmentBaselines` | **Director-authorized for implementation** (EVN-MP-001, 2026-12-04) as initial PvE tuning values, not final balance. Other class bases stay pending |

## Proposals (not part of the dataset)

Proposed numbers awaiting director review live in `proposals/`. They do not change the dataset until approved.

| Proposal | Fills | Status |
|---|---|---|
| `proposals/EVN-MP-001-r1.json` | Universal MP | Decided (PR #125); approved values moved to `directorAuthorizedDevelopmentBaselines` |
| `proposals/EVN-ECO-001-r1.json` | Loot Tables, Economy, Armor budget (equipment stat budgets, drop tables, rarity weights, gold, prices, recipes, salvage, gold model) | **Proposed, pending director review** (`design/CGA06_LOOT_ECONOMY_CRAFTING_PROPOSAL.md`) |

## Rules for development sessions

- Read numbers only from `evernight-balance.json`. Never copy them into Markdown or code comments as a second source.
- Draft values are **not** implementation values. Use one only when a director approval names it.
- Never fill a `pendingDatasets` entry (XP curve, skill cooldowns, attributes and so on) yourself. Report it as a missing dependency.
- Changing a value needs director approval. Record it in `history` (`at`, `field`, `old`, `value`) and bump `version`.

## Keeping the app in step

The Command Center still embeds its own copy of the defaults. Run:

```
node automation/check-balance-parity.js
```

Exit code 0 means `index.html` and the dataset match. On drift, the dataset is authoritative. Switching the app to load this JSON directly is a proposed follow-up and is not done.

**Browser drafts:** edits made inside the app are saved only in that browser's `localStorage` (key `evernight-balance-draft-v1`). They are **not** in GitHub. Any such edits must be exported (Export draft JSON) and committed here before they can count.

## Known inconsistency

The app's Overview card reads "Rarity tiers (proposed): 7" while its data and the 2026-12-02 decision have six tiers. Display text only; the dataset uses six.
