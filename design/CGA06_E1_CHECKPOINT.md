# CGA-06 E1: transactions, loot and the kill-gold fix (checkpoint record)

**Status:** **E1 checkpoint APPROVED by the director (2026-12-04); E2 merchants authorized.** Implementer-reported; not independently verified. Not merged, published or uploaded. No live persistence.
**Date:** 2026-12-04. **Author:** Main Development.
**Authority:** EVN-ECO-001 r1 approved as proposed (D1–D11, director 2026-12-04; `design/CGA06_LOOT_ECONOMY_CRAFTING_PROPOSAL.md`). Values: `docs/game-balance-studio/evernight-balance.json` v0.2.0, `directorAuthorizedDevelopmentBaselines.economy`.

## Checkpoint

| Item | Value |
|---|---|
| Build | EVN-CGA06-b01 e1 |
| Studio | **v355** (Team Create save) |
| Fingerprint | **`de864070`**, 170 scripts (+7) |
| Built on | conditional Swordsman baseline r8 v350 / `c5f76440` (preserved) |
| Other recovery checkpoints | r7 v343 / `f7c3ffd0`, r6 v340 / `88fcf068`, r5 v328 / `8ee8abe0`, original r4 v319 / `90549568` |
| Switches | `EVN_DevGrounds` and `EVN_DevMemoryPersistence` saved **false** |

## What E1 adds (proposal §8, §10 stage E1)

| Module | Role |
|---|---|
| `Shared.EconomyConfig` | Client-readable prices, item value rule, sell 20 %, buyback size, inventory expansion steps, Reclaim size. No weights or chances |
| `Lib.EconomyData` | Server-only rules: bands, eligibility 10 %, gold formula, enemy tables, rarity weights, bad-luck thresholds, chests, salvage, stat budget. Equipment content per band is empty until E4 |
| `Lib.LootOps` | Pure, seeded rolls: kill gold, quest gold, rarity, enemy tables, eligibility |
| `Lib.Transaction` | Composite all-or-nothing operation over InventoryOps and CurrencyOps on deep copies: removals, Gold, grants, Reclaim overflow and claim, economy statistics. One ledger entry `txn:<id>` per transaction; a repeat is refused as a duplicate |
| `Services.InventoryService` | `ApplyTransaction(player, plan, txnId)`; `ClaimReclaim{Index}` remote action; Reclaim in the snapshot; CON-HP-001 effect (30 % MaxHealth) and 30 s per-character cooldown |
| `Services.LootService` | On `EnemyService.Killed`: every eligible player (≥ 10 % of MaxHealth or the killing blow) gets gold and table rolls in one transaction `kill:<enemyUid>:<userId>`. Items that do not fit go to the Reclaim pouch (20 entries; a new item with the pouch full is reported Lost, never silent) |
| `Services.EnemyService` | **F1 fixed:** kill gold no longer paid directly (`random(2, 6)` outside the ledger removed). Kill info (uid, level, damage by player, killing blow) passed to `Killed`. XP unchanged (CGA-07) |
| `Lib.ItemRegistry` | CON-HP-001 Minor Health Potion, CON-MP-001 Minor Mana Potion (now a production item under ECO D6), MAT-001..006. Icons pending; no uploads |

Not in E1 (later stages): equipment content and bad-luck protection (E4; equipment rolls currently resolve to no item and are counted), merchants and Sell / Buyback (E2), crafting and salvage (E3), chests and inventory expansion (E4), Reclaim and merchant UI.

## Tests (Studio, in-memory persistence)

- **EconomyTests 36 / 36:** dataset parity (weights, gold and quest samples, item values, tables, prices), arbitrage invariants, 100k-roll chi-square per rarity table, table rates over 50k kills, eligibility, and 18 transaction cases (atomicity, rollback after a removal, duplicate, insufficient funds, overflow, full inventory, Reclaim overflow / full / claim, locks, equipped, development items, bad input, statistics).
- **EconomyLiveTests 18 / 18:** real Thornwolf kill through the damage path; gold delta equals the rolled gold (F1); ledger entry; replay refused; chip damage ineligible; killing blow eligible; Reclaim on a full inventory, claim refused while full then succeeds; health potion 30 % and cooldown; client cannot request kills or loot.
- **Regression: 700 / 700** previous checks still pass, **754 / 754** including the new suites. Char03BTests must run first in a fresh playtest (it needs free character slots); run later in the same session it reports `slots-full`, an ordering artefact that predates this change.
- Repository: `node automation/check-economy-dataset.js`, `check-balance-parity.js` and `check-roadmap.js` pass.

## Unchanged and still open

- Swordsman: conditional baseline; CGA-10 network-authority gate (incl. the 400 ms issue); BR-09 hard release gate; #86 open; director playtest reconciliation.
- No uploads, merges, publishing, live persistence, Ranger / Mage or Chapter 1.
- Next: E2 merchants (MerchantService, merchant panel, Sell / Buyback).
