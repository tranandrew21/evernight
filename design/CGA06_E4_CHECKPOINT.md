# CGA-06 E4: chests, bad-luck protection, Swordsman equipment and inventory expansion (checkpoint record)

**Status:** **E4 checkpoint APPROVED by the director (2026-12-04) after the director's functional economy playtest. CGA-06 implementation complete.** Outstanding: final balancing (CGA-11), production item assets (names, models, icons), multiplayer security and persistence validation (CGA-10). Decisions E3-D1 and E4-D1..D3 remain open. Implementer-reported; not independently verified. Not merged, published or uploaded. No live persistence.
**Date:** 2026-12-04. **Author:** Main Development.
**Authority:** EVN-ECO-001 r1, approved as proposed (D1–D11, director 2026-12-04). See `design/CGA06_LOOT_ECONOMY_CRAFTING_PROPOSAL.md` §4, §5, §6 and §10 stage E4, and decisions D4 and D7.
**Previous checkpoint:** the director approved the E3 checkpoint on 2026-12-04 (`design/CGA06_E3_CHECKPOINT.md`). Decision E3-D1 (alchemy bench placement) stays open.
**Values:** `docs/game-balance-studio/evernight-balance.json` v0.2.0 (`economy`: item level bands, weapon and armour tables, item value, loot tables, chests, bad-luck protection, inventory expansion). No new gameplay values.
**Playtest:** `design/CGA06_PLAYTEST_CHECKLIST.md` (director checklist for E1–E4).

## Checkpoint

| Item | Value |
|---|---|
| Build | EVN-CGA06-b01 e4 |
| Studio | **v369** (Team Create save) |
| Fingerprint | **`4deb09c8`**, 179 scripts (+3) |
| Built on | E3 v362 / `4c918638` (approved) → E2 v359 / `f95eafc8` (approved) → E1 v355 / `de864070` (approved), on the conditional Swordsman baseline r8 v350 / `c5f76440` |
| Other recovery checkpoints | r7 v343 / `f7c3ffd0`, r6 v340 / `88fcf068`, r5 v328 / `8ee8abe0`, original r4 v319 / `90549568` |
| Switches | `EVN_DevGrounds` and `EVN_DevMemoryPersistence` saved **false** |

## What E4 adds

### Swordsman B1–B3 equipment (60 items)

- A longsword, helm, cuirass and greaves for each band (B1 item level 1, B2 6, B3 11) and each Alpha rarity (Common to Legendary): `WPN-SWD-<band>-<C|U|R|E|L>` and `ARM-SWD-<band>-<code>_<HELMET|CHEST|LEGS>`.
- Stats come straight from the dataset tables: weapon attack damage, armour defense per slot and chest maximum health.
- Level requirement = item level. Class: Swordsman. Value and sell price follow the dataset item-value formula.
- **Placeholders:** names ("Swordsman Longsword (iL6)" and so on), models (the existing Swordsman kit) and icons (temporary) wait for approved item art and naming.
- The starter and recruit kit (WPN-000, WPN-001, ARM-001) is unchanged and still has no trade value.

### What the content switches on

| Area | Change |
|---|---|
| Loot | Equipment drops now produce a Swordsman item of the enemy's band (before E4 the roll had no content) |
| Blacksmith | Stocks the four Commons of the player's band at item value (B1: 60 / 36 / 48 / 42 gold) |
| Crafting | The 8 equipment recipes craft: U06 → B2 Uncommon, R11 → B3 Rare |
| Salvage | Real gear can be salvaged at the forge |

### Bad-luck protection (D4)

- Per character, persisted with the inventory: `SinceRarePlus` and `SinceEpicPlus`.
- **Rare+:** after 25 equipment drops in a row without a Rare or better, the next drop (the 26th) rolls only over Rare and above, with their dataset weights.
- **Epic+:** the same after 20 elite or boss drops without an Epic or better.
- A qualifying drop resets the counter. A forced roll on a table with no weight there falls back to the lowest qualifying tier.
- Chest rolls count as equipment drops.
- The counters are committed in the same transaction as the reward. A roll that produces no item (no content for the class) does not advance them.

### Chests (`Services.ChestService`, new)

| Kind | Reward | Repeat |
|---|---|---|
| Standard | 3 × kill gold of the chest level + one CHEST_STANDARD roll | Once per character per UTC day |
| Hidden | 5 × kill gold + one CHEST_HIDDEN roll | Once per character |

- The server checks reach (12 studs) and line of sight.
- The claim key is the transaction id (`chest:<id>:<character>[:<day>]`), so a chest can't pay twice.
- One `ApplyTransaction` per chest. Equipment goes to the Reclaim pouch when the bag is full.
- Chests are placement data (`Lib.EconomyData.ChestPlacements`). **Only three development chests are active**, in the Development Grounds (levels 2, 2 and 11 are test fixtures).
- **The Chapter 1 reservations (HD01, HD02, CHEST1) are not active.** They wait for Chapter 1 authorization and their placement levels.

### Inventory expansion (D7)

- Sold by the General merchant: 40 → 50 (500 gold), 50 → 60 (1,500), 60 → 70 (4,000), 70 → 80 (10,000).
- One transaction (`expand:<requestId>`) pays the gold, raises the capacity and records the step. The capacity only ratchets up on load.
- Refused when gold is short, at 80 slots (`max-capacity`) and at merchants that don't sell it.
- The merchant panel shows a "Larger pack" row on the Buy tab, or a maximum-size message.

### Other changes

| Module | Role |
|---|---|
| `Lib.Transaction` | `plan.Capacity` (whole number above the current capacity, up to the schema maximum) |
| `Services.InventoryService` | Reconciles `LootCounters`, `ChestClaims`, `InventoryExpansion`; commits them with the transaction; Studio-only economy reset and state for the F8 tools |
| `Services.LootService` | Uses the counters; statistics for bad-luck triggers and drops by rarity |
| `Services.MerchantService` / `MerchantController` | Expansion action and row; Buy-tab notes show rarity, level and item level |
| `SystemMenu.Pages.ReclaimPage` (new) | **Inventory → Reclaim** lists the pouch, with a Claim button per entry |
| `Tools.DevConsoleService` / `DevConsoleClient` | F8 **Playtest** tab, **Economy** section: materials, gold, a band gear set by rarity, reset chests and counters (optionally the pack size), teleports to the forge, alchemy bench and chests, economy state. Registered ids only; in-memory persistence only |
| `Tools.DevGrounds` | Three development chests in the Equipment Laboratory; fixture rebuilt |

## Tests (Studio, in-memory persistence)

### Cga06E4Tests 39 / 39

**Data**
- All 60 items match the dataset: attack, defense, chest health, item level, level requirement and class.
- Value and sell price follow the dataset formula.
- `EquipmentFor` returns 4 items per band and rarity, and none for other classes, B4+ or Transcendent.
- The 8 equipment recipes output real items.

**Bad-luck protection**
- Rare+ is forced at 25 and not at 24; counters count up and reset.
- Epic+ is forced at 20 on elite and boss tables; normal drops leave that counter alone.
- Chest tables use the same protection. Malformed counters reconcile to zero.
- A kill roll with counters is forced. Without counters it behaves as before.

**Kill loot**
- The loot plan carries the reset counters. The commit grants the item and saves the counters together.

**Chests**
- Hidden: gold 5–20 and an Uncommon-to-Epic B1 item; refused again, also the next day.
- Standard: gold 3–12 and a B1 item; refused the same day, opens the next day.
- Level 11: gold 18–39 and a B3 item.
- Refused out of range and for an inactive placement (HD01).
- A counter at 25 forces Rare+ and the reset is committed.
- A full bag sends the item to Reclaim and still pays the gold; the entry is claimed after freeing a slot.
- Statistics.

**Inventory expansion**
- Offer 40 → 50 for 500; too little gold refused.
- Four steps to 80, ignoring forged price and capacity.
- At 80: maximum shown and `max-capacity`.
- The capacity persists and survives reconcile. The Blacksmith doesn't sell it.

**Blacksmith and forge**
- Level 1 stock: four B1 Commons at 60 / 36 / 48 / 42. A B2 item can't be bought at level 1.
- Buy for 60 (forged price ignored), equip, can't sell while equipped. A B2 item can't be equipped at level 1. Sell for 12, buy back for 12.
- Level 6 stock moves to the B2 Commons.
- Craft the U06 longsword at the forge at level 6. Salvage a Common helm for 1–2 Iron Scrap.

**Other**
- The F8 tools work and refuse unregistered values.
- Test state restored.

### Updated E3 / E2 checks

- CraftingTests CT-04: no recipe is waiting for content.
- CraftingTests CT-16: all 8 equipment recipes have outputs and are refused at the alchemy bench (`wrong-station`).
- CraftingTests CT-02: equipment outputs are valued by item level.
- MerchantTests MT-25: the Blacksmith stocks the four Commons of the band.

### Other checks

- **Regression: 849 / 849.** That is the 810 previous checks plus 39 new ones. Char03BTests ran first in a fresh playtest.
- In an earlier run, CombatCP2 C2-01 (hub dodge distance) measured 8.3 of 15 studs once. The path was clear and the check passed in the clean full run. Recorded as a timing flake, not an E4 change.
- **Client:**
  - The General merchant panel shows "Larger pack (40 -> 50 slots)" at 500 g with a Buy button.
  - **Inventory → Reclaim** lists a pouch entry with a Claim button. Claiming it moves the item into the bag and empties the pouch.
  - The Crafting page lists all 10 recipes and the salvageable gear.
- Repository: `node automation/check-economy-dataset.js`, `check-balance-parity.js` and `check-roadmap.js` pass.

## Decisions for the director

1. **E3-D1 (still open):** where the alchemy bench goes in the world (Map 1 / CGA-09). Until then potions craft only at the development bench.
2. **E4-D1:** names, models and icons for the 60 Swordsman items. They are placeholders until item art and naming are approved.
3. **E4-D2:** activating the Chapter 1 chests (HD01, HD02, CHEST1) and their levels. They wait for Chapter 1 authorization.
4. **E4-D3 (confirmation):** the bad-luck reading used here. The force applies once the counter reaches 25 (or 20), so on the 26th (or 21st) drop, and chest rolls count as equipment drops.

## Unchanged and still open

- Swordsman:
  - conditional baseline;
  - CGA-10 network-authority gate, including the 400 ms issue;
  - BR-09 hard release gate;
  - #86 open;
  - director playtest reconciliation.
- Not done: uploads, merges, publishing, live persistence, Ranger / Mage and Chapter 1. Item art and icons pending.
- E4 completes the EVN-ECO-001 r1 implementation stages (E1–E4). Next: the director's economy playtest (checklist), then balance work under CGA-11.
