# CGA-06: Loot, economy and crafting design proposal (EVN-ECO-001 r1)

**Status:** **APPROVED as proposed by the director (2026-12-04, PR #130): decisions D1–D11 all as recommended.** Implementation authorized in stages E1–E4 (§10), each ending in a saved checkpoint and a review PR. D8: gathering nodes stay out (CGA-09). D10: **Swordsman-only private Alpha target Dec 23–24; three-class public Alpha moves to January**, after CGA-05 is authorized. D11: approved values are in `evernight-balance.json` v0.2.0 (`directorAuthorizedDevelopmentBaselines.economy`), checked by `automation/check-economy-dataset.js`.
**Date:** 2026-12-04. **Author:** Main Development.

**Authorization:** director instruction of 2026-12-04:
- prioritize CGA-06 Loot, Economy and Crafting;
- defer CGA-05 Ranger and Mage implementation;
- Swordsman is the only class authorized for implementation;
- audit the existing inventory, equipment, currency, loot and merchant systems;
- prepare a comprehensive design;
- integrate proposed values with the Game Balance Studio;
- reuse existing systems;
- reassess the Christmas Alpha schedule.

**Numbers:** every proposed value is in `docs/game-balance-studio/proposals/EVN-ECO-001-r1.json`, the single numeric source for this proposal. Tables here are copies for reading. Each value is tagged:
- **[P]** proposed by Main Development, for director decision;
- **[E]** existing implemented or approved value;
- **[DIR]** director decision.

Approved 2026-12-04: the values now live in the canonical dataset `evernight-balance.json` v0.2.0 (`directorAuthorizedDevelopmentBaselines.economy`); the proposal file is kept as the historical record.

**Approved framework this proposal builds on:**
- Phase 2.4.1 batches #53 loot and rewards, #54 currency and economy, #55 merchants and #56 gathering (`design/CORE_GAMEPLAY_SYSTEMS.md`): an approved milestone, not implementation authority.
- Advanced crafting, enhancement, set bonuses and mastery are in Phase 4.
- Trading and the auction house are deferred to Phase 11.
- Six rarity tiers, with Transcendent highest [DIR 2026-12-02].
- Drop rates, stat scaling and acquisition rules are not yet approved. This proposal supplies them for review.

---

## 1. Audit of the existing systems (Studio v350, 2026-12-04)

### 1.1 What exists and is reused as is

| System | Module(s) | State | Reuse in CGA-06 |
|---|---|---|---|
| Item catalogue | `Lib.ItemRegistry` (EVN-ITEM-REG-r2) | One server-only catalogue:<br>- stable ids, categories, rarity, tier, class / level requirements, stack limits;<br>- `Stats`, `Droppable` / `Tradeable` / `Lockable` / `DevOnly` flags;<br>- `Use` effects;<br>- `Extensions { Enhancement, Crafting, Durability, SetId, Mastery, UniqueEffect }` reserved and unapproved;<br>- clients receive `Presentation()` copies only.<br>Production items: WPN-000, WPN-001, ARM-001 ×3; the other 23 are DevOnly fixtures | New materials, consumables and equipment are added as definitions. The fixed per-definition `Stats` model is kept (§3) |
| Rarity | `Shared.ItemRarity` (EVN-RAR-r1) | Six approved tiers and colours; presentation only, by design ("no stat multipliers or drop probabilities") | Tier ids; probabilities and budgets live in economy data (§4) |
| Inventory and equipment | `Lib.InventoryOps` (pure, non-yielding), `Services.InventoryService` | Per character:<br>- every mutation runs on a deep copy and commits only on success (atomic);<br>- request ids answered from cache (replay-safe);<br>- token-bucket rate limit;<br>- confirmation tokens for destructive drops.<br>Capacity 40 (development), schema maximum 200 | Loot grants, merchant exchange and crafting all go through `InventoryOps`, inside one composite transaction (§8.2) |
| Gold | `Lib.CurrencyOps`, `InventoryService.GrantGold / DeductGold` | Integer balance per character:<br>- cap 1e9;<br>- no negative balance or overflow;<br>- a 200-entry transaction ledger rejects duplicate transaction ids | Every faucet and sink uses this path |
| Combat stats | `Lib.CombatStats` | Equipped item `Stats` add to the base curves (`ApplyEquipmentStatsToGameplay = true`, CGA-03) | The stat budgets in §3 feed this unchanged |
| Rewards | `QuestService` (`GrantQuestReward`, idempotent), `EnemyService` (XP and gold on death) | Quest rewards are idempotent. Enemy XP and gold go to every damage contributor | See finding F1 |
| Real-money purchases | `Services.PurchaseService`, `Lib.ReceiptProcessor` | Live catalogue **empty**; purchases disabled | Untouched. **No Robux-to-Gold path is proposed** |
| UI | `InventoryPage`, `CharacterPage`, `ItemInspector`, `CraftingPage` (UI-D) | Inventory and equipment are functional. CraftingPage is a shell: "No recipes or crafting backend exist", Craft disabled | Crafting fills the existing page. Merchant needs a new functional panel in the UI-D style (UI is on hold, so functional only) |
| World hooks | `QuestService` NPC "Merchant" (Tobin Quill) and "Blacksmith" dialogue; `HudConfig.Minimap.MerchantNpcs`; Chapter 1 reservations | Merchant dialogue is a placeholder ("my caravan is still on the road"). Chapter 1 reserves CHEST1 (loot), MQ07a (loot), SQ02c (merchant), the Tavin Reed stall (stock null) and Garrick (starter equipment) | Merchants and chests bind to NPC ids and reservations. World placement remains a Map 1 / CGA-09 decision |

### 1.2 Findings

| Id | Finding | Severity | Proposed fix (in E1) |
|---|---|---|---|
| F1 | Enemy gold is granted by `PlayerDataService.AddGold(p, math.random(2, 6))`. This bypasses `InventoryService` and the transaction ledger: no duplicate protection, no source tag, no per-character inventory refresh | P1 for the economy | Route through `LootService` → `InventoryService.GrantGold` with transaction id `kill:<enemyUid>:<userId>` |
| F2 | Any damage contributor (≥ 1 damage) receives the full XP and gold reward. A chip hit farms rewards | P2 | Eligibility threshold (§4.1). The XP part is CGA-07; this proposal covers gold and loot only |
| F3 | No loot tables, merchant stock, prices, recipes, materials or chest rules exist. `pendingDatasets` "Loot Tables" and "Economy" are empty | Gap | This proposal |
| F4 | The Chapter 1 hidden-chest repeat rule is unresolved (`CHAPTER1_DEPENDENCY_INVENTORY.md`) | Gap | Proposed once per character (§4.4) |
| F5 | The economy has no structural gold sink (no durability, repair or respec in Alpha) | Design risk | §6.3 sinks, including optional inventory expansion |
| F6 | `ItemRegistry.Extensions` reserves Enhancement, Crafting, Durability, SetId and Mastery with no rules | Info | Keep reserved; only `Crafting` (recipe link) is used now. The rest stays Phase 4 |

---

## 2. Design principles

1. **Server-authoritative, atomic, replay-safe.**
   - Every roll, price, stock check and recipe check happens on the server.
   - Every exchange (buy, sell, craft, salvage, claim) is one composite transaction: all of it applies, or none does.
   - Every reward carries a deterministic transaction id.
2. **Reuse.** ItemRegistry, InventoryOps, CurrencyOps, the InventoryService request pipeline (rate limit, request-id cache) and the existing UI pages. There is no second item, gold or inventory store.
3. **Data-driven.**
   - Loot tables, merchant stock, prices and recipes are data modules generated from the approved Balance Studio numbers.
   - Code has no magic numbers.
   - A parity check ties the build data to the dataset, extending `automation/check-balance-parity.js`.
4. **PvE personal loot, solo-viable, no trading in Alpha.** There is no player-to-player trade, mail or auction (Phase 11), so most duplication vectors don't exist. `Tradeable` stays as data.
5. **Class-agnostic architecture, Swordsman-only content.**
   - Tables carry a class filter, so Ranger and Mage add rows later without code changes.
   - Only Swordsman equipment is proposed now (the Swordsman is the only authorized class).
6. **Simple, readable Alpha.** Fixed item stats per definition, with no random affixes. Fixed crafting outputs, with no quality rolls. No durability or repair.

## 3. Equipment progression and stat budgets

### 3.1 Item levels [P]

Equipment belongs to six **level bands**:

| Band | Character levels | Item level (iL) |
|---|---|---|
| B1 | 1–5 | 1 |
| B2 | 6–10 | 6 |
| B3 | 11–15 | 11 |
| B4 | 16–20 | 16 |
| B5 | 21–25 | 21 |
| B6 | 26–30 | 26 |

`LevelReq` = the band's first level, using the existing field. The bands follow the implemented maximum level of 30 [E].

### 3.2 Stat budgets [P], anchored to the implemented curves [E] and the draft rarity multipliers

- **Weapon AttackDamage** = `round(0.35 × Config.DamageFor(iL) × rarityPowerMultiplier)`.

| iL | Common | Uncommon | Rare | Epic | Legendary | Transcendent |
|---|---|---|---|---|---|---|
| 1 | 4 | 5 | 6 | 7 | 8 | 13 |
| 6 | 7 | 8 | 9 | 11 | 14 | 20 |
| 26 | 17 | 20 | 23 | 29 | 35 | 52 |

  Against the base physical attack (12 at L1, 49.5 at L26), a Common weapon adds about 35 % and a Legendary about 70 %.

- **Armour set Defense** = `round((5 + 1.2 × iL) × rarityPowerMultiplier)`. It is split Chest 40 % / Legs 35 % / Helmet 25 %.
  - Set Defense examples: iL1 Common 6; iL11 Rare 25; iL26 Legendary 72.
  - Mitigation under the draft formula (K = 100): **5.7 % at iL1 Common, 20 % at iL11 Rare, 41.9 % at iL26 Legendary**.

- **Chest MaxHealth (Rare and above)** = `round(0.04 × Config.MaxHealthFor(iL) × rarityPowerMultiplier)`.
- **Accessories:** no stat budget proposed for the Alpha. The accessory slot count is still undecided [E].

### 3.3 Where equipment comes from [P]

| Rarity | Sources |
|---|---|
| Common | Merchant (every band), normal drops |
| Uncommon | Crafting (B2+), drops, standard chests |
| Rare | Crafting (B3+), elite and boss drops, hidden chests |
| Epic | Elite and boss drops |
| Legendary | Boss drops only (5 %) |
| Transcendent | **Not obtainable in the Alpha** (weight 0, reserved) |

Swordsman progression path:
1. Starter kit from Garrick: WPN-001, ARM-001 [E].
2. Merchant Common refresh per band.
3. Crafted Uncommon at B2.
4. Crafted or dropped Rare at B3.
5. Boss Epic or Legendary.

## 4. Loot

### 4.1 Eligibility and delivery [P]

- **Personal loot:** every player who dealt at least **10 % of the enemy's MaxHealth**, or the killing blow, rolls independently. Rewards are never shared or contested.
- Delivered **straight to the inventory**, with a notification.
- **Full inventory:** the item goes to a per-character **Reclaim pouch** (20 entries, persisted, claimable later). It is never destroyed.
- Gold always lands, because gold has no slot.
- No world pickups in the Alpha (presentation and VFX can come later).

### 4.2 Enemy tables [P] (the existing Chapter 1 enemies)

| Enemy | Gold | Materials | Consumable | Equipment |
|---|---|---|---|---|
| Thornwolf (L2) [E] | 1–4 | Wolf Pelt 55 % ×1–2; Thornwolf Fang 12 % | Minor Health Potion 4 % | 3 % (EQUIP_NORMAL) |
| Mossling (L3) [E] | 2–5 | Moss Fibre 55 % ×1–2; Spore Heart 12 % | Minor Mana Potion 4 % | 3 % (EQUIP_NORMAL) |

- **Gold per kill:** `round(1 + 0.8 × level)`, uniform in ±30 %. Elite ×3, boss ×10.
  - This replaces the implemented `random(2, 6)`; the mean at L2–3 stays close.
  - Samples: L10 9 (6–12); L20 17 (11–23); L30 25 (17–33).
- **Elites and bosses:** equipment chance 25 % (elite); bosses get 1 guaranteed roll plus a second roll at 35 %. Enemy rosters are CGA-08.

### 4.3 Equipment rarity weights [P]

Order: Common / Uncommon / Rare / Epic / Legendary / Transcendent.

| Table | Weights |
|---|---|
| EQUIP_NORMAL | 70 / 24 / 5 / 1 / 0 / 0 |
| EQUIP_ELITE | 40 / 40 / 15 / 5 / 0 / 0 |
| EQUIP_BOSS | 0 / 30 / 45 / 20 / 5 / 0 |
| CHEST_STANDARD | 55 / 35 / 9 / 1 / 0 / 0 |
| CHEST_HIDDEN | 0 / 65 / 30 / 5 / 0 / 0 |

- The item level is the band of the enemy or chest.
- The item is an equipment piece for the looter's class (Swordsman only now).
- **Bad-luck protection** (per-character counters, persisted):
  - a Rare+ is guaranteed after 25 equipment drops without one;
  - an Epic+ is guaranteed after 20 elite or boss drops without one.

### 4.4 Chests [P]

- **Standard:** 3 × gold-per-kill of its level, plus one CHEST_STANDARD roll. Per character, with a daily respawn.
- **Hidden (HD01, HD02, CHEST1):** **once per character**. This settles F4. 5 × gold-per-kill, plus one CHEST_HIDDEN roll.

## 5. Currency

- **Gold only** [E], per character. Existing cap and ledger.
- No premium currency, no account-wide currency, and no Robux-to-Gold path in the Alpha.
- **Quest gold** [P]:
  - main quests `round(20 + 12 × questLevel)`; side quests 60 % of that;
  - the implemented First Steps reward (50 gold) is kept;
  - quest XP is CGA-07.
- **Source tags:** every grant and deduction records a source in the ledger (`kill`, `quest`, `chest`, `sell`, `buy`, `craft`, `salvage`, `expand`, `dev`). Per-character aggregate counters per source feed telemetry and balancing (§9.3).

## 6. Merchants, prices and sinks

### 6.1 Merchants [P]

Each merchant is a data definition: `MerchantDef { Id, NpcId, Interaction radius 12 studs, Stock[] }`.

| Merchant | Stock |
|---|---|
| General goods (Tavin Reed stall in Chapter 1; currently the prototype "Merchant" NPC) | Minor Health Potion, Minor Mana Potion, Iron Scrap |
| Blacksmith (Garrick) | Common equipment for the player's band and class; crafting station |

- **Unlimited stock in the Alpha.** No rotating stock: this removes stock races.
- Level gating uses `LevelReq`.

### 6.2 Prices [P]

- **Item value** = `round(categoryBase × (1 + 0.2 × (iL − 1)) × rarityValueMultiplier)`.
  - Category bases: weapon 60, chest 48, legs 42, helmet 36, accessory 54.
  - Rarity value multipliers: 1 / 2.5 / 6 / 15 / 40. Transcendent can't be sold.
  - Examples: an iL1 Common weapon is worth 60; an iL6 Uncommon weapon 300; an iL11 Rare weapon 1,080.
- **Buy** = item value (Common equipment only).
- **Sell** = `max(1, floor(0.20 × value))`.
- **Buyback:** the last 10 items sold this session, at the sell price.
- **Consumables:**
  - Minor Health Potion: buy 15 / sell 3. Restores 30 % MaxHealth with a 30 s cooldown [P].
  - Minor Mana Potion: buy 20 / sell 4. Effect and cooldown are the approved MP-D6 fixture (25 % / 45 s) [DIR]; the price is [P].
- **Materials:**
  - sell 2 (Common), 6 (Uncommon), 15 (Arcane Dust);
  - Iron Scrap buy 8.

### 6.3 Gold model per hour of active play [P]

Assumptions: solo, 90 kills per hour, 1.5 main quests per hour, 4 health and 2 mana potions per hour, 2 hours per band. Re-run the model when CGA-07 / CGA-08 pacing is approved.

| Level | Kill gold | Materials (if all sold) | Quest gold | **Faucet** | Potions | Gear (amortized) | Craft fees (amortized) | **Sinks** | Sink share | Common merchant set |
|---|---|---|---|---|---|---|---|---|---|---|
| 2 | 234 | 213 | 66 | **513** | 100 | 47 | 0 | **147** | 29 % | 186 (22 min) |
| 6 | 522 | 213 | 138 | **873** | 100 | 93 | 90 | **283** | 32 % | 372 (26 min) |
| 11 | 882 | 213 | 228 | **1323** | 100 | 140 | 395 | **635** | 48 % | 558 (25 min) |
| 16 | 1242 | 213 | 318 | **1773** | 100 | 186 | 0 (no B4 recipes yet) | **286** | 16 % | 744 (25 min) |

**Reading:** without durability or respec, sinks absorb 16–48 % of income. Target [P]: 35–60 % in B1–B3; the rest funds the next band's crafting.

Recommended extra sink [P], decision D7:
- **Inventory expansion** with gold, using the existing capacity 40 and schema maximum 200: 40→50 for 500, →60 for 1,500, →70 for 4,000, →80 for 10,000.
- The respec cost (Combat Bible Ch08, "respec with in-game currency") is a CGA-07 sink and is not priced here.

### 6.4 Arbitrage guards (checked numerically, and by automated tests for every row)

- Sell (20 %) is always below buy (100 %). Buyback is only at the sell price.
- **Crafting never profits on resale.** The output's sell price is below its inputs' sell value plus the fee:

| Recipe | Output sells for | Inputs + fee |
|---|---|---|
| U06 weapon | 60 | 98 |
| U06 armour | 48 | 62 |
| R11 weapon | 216 | 356 |
| R11 armour | 172 | 241 |

- **Salvage** yields are worth less than selling the item, so there is no buy → salvage → sell loop. A Common iL1 weapon costs 60 and salvages to 1–2 Iron Scrap (sells for 2–4).

## 7. Crafting and salvage [P]

- **Stations:** Garrick's forge (equipment and salvage) and an alchemy bench (potions).
  - Placement in the world is a Map 1 / CGA-09 decision.
  - Development stations go in the Development Grounds.
  - The server checks that the player is within interaction range of a station.
- **Materials:** Wolf Pelt, Thornwolf Fang, Moss Fibre, Spore Heart, Iron Scrap, Arcane Dust.
- **Recipes:** known by default per band.

| Recipe | Output | Inputs | Gold | Level |
|---|---|---|---|---|
| RCP-CON-HP-001 | Minor Health Potion | 2 Moss Fibre | 5 | 1 |
| RCP-CON-MP-001 | Minor Mana Potion | 1 Spore Heart, 1 Moss Fibre | 8 | 3 |
| RCP-WPN-SWD-U06 | Uncommon iL6 longsword | 6 Wolf Pelt, 3 Thornwolf Fang, 4 Iron Scrap | 60 | 6 |
| RCP-ARM-SWD-U06 (×3) | Uncommon iL6 helm / chest / legs | 4 Wolf Pelt, 4 Moss Fibre, 3 Iron Scrap | 40 | 6 |
| RCP-WPN-SWD-R11 | Rare iL11 longsword | 6 Fang, 4 Spore Heart, 8 Iron Scrap, 2 Arcane Dust | 250 | 11 |
| RCP-ARM-SWD-R11 (×3) | Rare iL11 helm / chest / legs | 8 Pelt, 3 Spore Heart, 6 Iron Scrap, 1 Arcane Dust | 180 | 11 |

- **Salvage** (equipment → materials, no fee):

| Rarity | Yield |
|---|---|
| Common | 1–2 Iron Scrap |
| Uncommon | 2–3 Iron Scrap |
| Rare | 3 Iron Scrap + 1 Arcane Dust |
| Epic | 5 + 3 |
| Legendary | 8 + 6 |

  Locked or equipped items can't be salvaged (existing lock flag). Confirmation is required at Rare and above (existing `ConfirmMinTier`).
- **Excluded from the Alpha:** random quality, enhancement, sets, mastery, durability and repair (all Phase 4); recipe drops; gathering nodes (#56, decision D8).

## 8. Architecture (reuse first)

### 8.1 Modules

| Module | Kind | Responsibility |
|---|---|---|
| `Shared.EconomyConfig` | Data (client-readable; no secrets, no weights) | Prices, recipe display, merchant display, version. Generated from the approved Balance Studio dataset |
| `Lib.EconomyData` | Data (server only) | Loot tables, rarity weights, eligibility, bad-luck thresholds, salvage yields, chest rules |
| `Lib.LootOps` | Pure | `Roll(table, ctx, rng)` returns entries. Injectable RNG, so tests are seeded |
| `Lib.Transaction` | Pure | One composite operation over `InventoryOps` + `CurrencyOps` on a deep copy: remove items, deduct or grant gold, grant items. All-or-nothing, with a single transaction id |
| `Services.LootService` | Service | Listens to `EnemyService.Killed` and chest claims; eligibility; rolls; delivery (inventory or Reclaim pouch); bad-luck counters. **Fixes F1** |
| `Services.MerchantService` | Service | Buy, Sell, Buyback; range checks; price lookup from server data only |
| `Services.CraftingService` | Service | Craft and Salvage; station range; recipe validation |
| `Remotes.EconomyRequest` | RemoteFunction | Same contract as `InventoryRequest`: `(action, payload) → {Ok, Error?, ...}`, request ids, token bucket, rate limits through `RequestGuard` |
| UI | Existing pages | Inventory (Reclaim pouch tab, Sell / Salvage actions), CraftingPage (recipes from data), a new functional Merchant panel |

### 8.2 Composite transaction contract

- A request names only ids and quantities. It never carries a price, a yield or a client value.
- The server:
  1. reads the authoritative definitions;
  2. builds the full plan (removals, gold delta, grants, capacity check);
  3. runs it on a deep copy;
  4. commits once.
- Transaction ids:
  - `buy:<requestId>`, `sell:<requestId>`, `craft:<requestId>`;
  - `kill:<enemyUid>:<userId>`, `chest:<chestId>:<characterId>[:<day>]`.
- A repeated id returns the cached result.

### 8.3 Persistence

- New per-character fields under `Character.Extensions`:
  - `Reclaim` (the pouch);
  - `LootCounters` (bad-luck protection);
  - `ChestClaims`;
  - `EconomyStats` (per-source totals);
  - `InventoryExpansion`.
- Fields are versioned, and migration is additive: a missing field means empty.
- In-memory and Studio only. **Live persistence stays inactive** (CGA-10).

## 9. Security, validation and telemetry

### 9.1 Threats and controls

| Threat | Control |
|---|---|
| Duplication (double-click, retries, reconnects) | Request-id cache, ledger transaction ids, one commit per transaction, ProfileStore session lock [E] |
| Client-forged price, yield or quantity | Requests carry ids only; every number comes from server data |
| Reward replay or farming | Deterministic kill and chest transaction ids; per-character chest claims; 10 % eligibility threshold; respawn timers [E] |
| Range or interaction spoofing | Server distance check to the NPC or station (12 studs) and line of sight |
| Overflow or negative balance | `CurrencyOps` (integer, 0..1e9, refuses rather than clamps) [E] |
| Full inventory loss | Reclaim pouch; crafting refuses when the output has no space |
| Arbitrage loops | §6.4 invariants, tested for every recipe and price row |
| Request flooding | Token bucket and `RequestGuard` [E] |
| Exploits through development tools | Dev grants stay Studio-only; dev items are stripped from live records [E] |

### 9.2 Test plan

New permanent test ids. All run in Studio with in-memory persistence.
- **LootOpsTests:**
  - seeded distribution tests (100k rolls per table, chi-square bounds);
  - bad-luck counters;
  - class and band filters.
- **TransactionTests:**
  - atomicity under injected failure at each step;
  - replay;
  - capacity edge cases;
  - insufficient funds;
  - overflow.
- **MerchantTests:**
  - buy, sell and buyback;
  - range;
  - forged payloads;
  - rate limit;
  - price invariants.
- **CraftingTests:**
  - every recipe;
  - missing inputs;
  - a full inventory;
  - salvage locked or equipped items;
  - the arbitrage invariant for every recipe.
- **EconomyLiveTests:** Swordsman kills Thornwolves and Mosslings, loot lands, F1 is fixed (ledger entries), and a chest is claimed once.
- **Regression:** the full 700-test suite stays green.
- **Parity:** an `automation/check-balance-parity.js` extension makes sure the build data matches the approved dataset.

### 9.3 Telemetry (development)

- Per-character source totals (faucet and sink by source).
- Server counters for drops by rarity, bad-luck triggers and Reclaim usage.
- These are used to re-run §6.3 with real play. AnalyticsService economy events need separate approval.

## 10. Implementation plan (after approval)

| Stage | Content | Estimate |
|---|---|---|
| E0 | Director review of this proposal and the D-decisions; Balance Studio dataset update with approved values (version 0.2.0, history entries) | Director |
| E1 | `Lib.Transaction`, `Lib.LootOps`, `LootService` (F1 fix, eligibility, Reclaim pouch), materials and consumables as definitions; tests | 1.5 days |
| E2 | `MerchantService`, the merchant panel and Sell / Buyback in Inventory; tests | 1 day |
| E3 | `CraftingService`, the CraftingPage backend, salvage; tests | 1 day |
| E4 | Chests (standard, hidden), bad-luck protection, Swordsman equipment content B1–B3, inventory expansion if approved, the F8 Playtest economy tools, director playtest checklist, regression | 1.5 days |

Each stage ends in a saved checkpoint with a fingerprint and a PR for review. The r8 v350 and earlier recovery checkpoints are preserved.

## 11. Christmas Alpha schedule reassessment

The current plan (director-approved targets in `ROADMAP_STATUS.json`; dates are targets, not commitments):

| Dates | Planned work |
|---|---|
| Dec 6–10 | CGA-04 Swordsman |
| Dec 10–14 | CGA-05 Ranger and Mage |
| Dec 14–18 | CGA-06–09 and Chapter 1 |
| Dec 18–21 | CGA-10 |
| Dec 21–23 | QA |
| Dec 23–24 | Alpha |

**With the sequencing change:**
- CGA-06 takes the Dec 10–14 slot.
- CGA-05 is deferred: planned, not authorized, and taken off the dated schedule.
- CGA-07, CGA-08, CGA-09 and Chapter 1 keep Dec 14–18.

The milestone ids are unchanged. Assessment:

1. **CGA-06 fits Dec 10–14 only if E0 approval lands by about Dec 7–8.** E1–E4 is about 5 working days of sequential Studio work, plus review.
2. **Three-class Alpha scope no longer fits before Christmas.**
   - Ranger and Mage need Stage 0 specifications, a ranged delivery engine and two kits: about 6–8 days.
   - There's no open slot before Dec 23, because Studio work is sequential.
   - Either the Alpha becomes Swordsman-only, or the three-class Alpha moves later.
   - **This is a scope decision for the director** (D10).
3. **Dec 14–18 was already the highest-risk window.** It combines four milestones (attributes and leveling, enemy AI and bosses, quests and dungeons, Chapter 1), and none of them has an approved implementation spec yet. CGA-06 adds loot hooks those milestones can reuse, which slightly reduces their risk.
4. **Release gates unchanged and still open:**
   - CGA-10 multiplayer and live persistence: BR-09 second client; the 400 ms network-authority gate; live persistence authorization;
   - independent QA;
   - production animation, VFX and SFX;
   - the director's Swordsman playtest reconciliation.

   They make the Dec 23–24 public Alpha **high risk** even with Swordsman-only scope.

**Recommendation:**
- Keep Dec 23–24 as a **private Swordsman-only Alpha / vertical slice** target.
- Move the three-class public Alpha to January, after CGA-05 is authorized.
- Have the director confirm by Dec 8.

## 12. Decisions requested

| Id | Decision | Recommendation |
|---|---|---|
| D1 | Approve the architecture (§8) and the reuse plan | Approve |
| D2 | Item-level bands and stat budgets (§3) | Approve as initial PvE tuning (balance revisited in CGA-11) |
| D3 | Loot eligibility (10 %), personal loot, direct-to-inventory and the Reclaim pouch (§4.1) | Approve |
| D4 | Drop tables, rarity weights, bad-luck protection, chest rules, hidden chest once per character (§4) | Approve |
| D5 | Gold per kill and quest gold formulas (§4.2, §5); replace `random(2, 6)` (F1 fix) | Approve |
| D6 | Item value, buy and sell, buyback, consumable prices (§6.2) | Approve |
| D7 | Inventory expansion as a gold sink (§6.3) | Approve |
| D8 | Gathering nodes (#56) in or out of CGA-06 | Out (materials from enemies, salvage and merchant; nodes with CGA-09) |
| D9 | Crafting and salvage recipes and exclusions (§7) | Approve |
| D10 | Christmas Alpha scope: Swordsman-only private Alpha by Dec 23–24, three-class public Alpha later | Decide by Dec 8 |
| D11 | Dataset integration: after approval, merge the approved values into `evernight-balance.json` (Loot Tables / Economy / Armor budget), version 0.2.0, plus the parity extension | Approve |

**Not authorized by this proposal:** implementation, merging, publishing, uploads, live persistence, Ranger / Mage, Chapter 1 content, trading.
