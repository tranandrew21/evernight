# CGA-06 E3: crafting and salvage (checkpoint record)

**Status:** **E3 checkpoint APPROVED by the director (2026-12-04); E4 authorized.** E3-D1 (alchemy bench placement) remains open. Implementer-reported; not independently verified. Not merged, published or uploaded. No live persistence.
**Date:** 2026-12-04. **Author:** Main Development.
**Authority:** EVN-ECO-001 r1, approved as proposed (D1–D11, director 2026-12-04). See `design/CGA06_LOOT_ECONOMY_CRAFTING_PROPOSAL.md` §7, §8 and §10 stage E3, and decision D9.
**Previous checkpoint:** the director approved the E2 checkpoint on 2026-12-04 (`design/CGA06_E2_CHECKPOINT.md`).
**Values:** `docs/game-balance-studio/evernight-balance.json` v0.2.0 (`economy.crafting`). No new gameplay values.

## Checkpoint

| Item | Value |
|---|---|
| Build | EVN-CGA06-b01 e3 |
| Studio | **v362** (Team Create save) |
| Fingerprint | **`4c918638`**, 176 scripts (+3) |
| Built on | E2 v359 / `f95eafc8` (approved) → E1 v355 / `de864070` (approved), on the conditional Swordsman baseline r8 v350 / `c5f76440` |
| Other recovery checkpoints | r7 v343 / `f7c3ffd0`, r6 v340 / `88fcf068`, r5 v328 / `8ee8abe0`, original r4 v319 / `90549568` |
| Switches | `EVN_DevGrounds` and `EVN_DevMemoryPersistence` saved **false** |

## What E3 adds

### `Services.CraftingService` (new)

**Station sessions**
- The server opens station sessions:
  - the Blacksmith's forge, from a new "Use the forge." dialogue option;
  - a forge and an alchemy bench in the Development Grounds.
- Every Craft and Salvage request re-checks the session, the 12-stud reach and line of sight.
- A session closes when the player walks away (20 studs) or changes character.

**Craft**
- The recipe, fee and level come from server data only. The fee is the recipe's gold cost.
- Inputs are taken from unlocked, unequipped stacks. A locked stack is never consumed.
- Each craft is one `ApplyTransaction` with a `craft:<requestId>` entry. It removes the inputs, pays the fee and grants the output, all-or-nothing.
- A craft is refused with nothing consumed when:
  - the output doesn't fit;
  - materials are missing;
  - gold is short;
  - the level is too low;
  - the station is wrong.

**Salvage**
- At the forge only.
- Only equipment with an approved value (an item level) can be salvaged, as for selling.
- Development items salvage only in Studio development mode.
- Refused: equipped, locked, quest and unowned items, and non-equipment.
- Rare and above need a server confirmation token.
- Yields roll on the server within the dataset ranges. Each salvage is one `salvage:<requestId>` transaction.

**Requests**
- Craft and Salvage require request ids.
- A repeated request gets the cached answer.
- The same rate limit as the other economy requests applies.

### Other changes

| Module | Role |
|---|---|
| `Shared.EconomyConfig` | Stations (Forge: weapons, armour, salvage; Alchemy bench: potions), `StationByNpc` (Blacksmith → Forge), `CraftRange` 12, the **10 recipes** from the dataset (armour ×3 expanded per slot), `MaxCraftQty` 10 (request limit, not a balance value) |
| `SystemMenu.CraftingClient` (new, client) | View cache and request helper. When a station opens, the System Menu opens on Crafting |
| `SystemMenu.Pages.CraftingPage` | Replaces the empty shell: Weapons / Armor / Consumables / Materials / **Salvage**; recipe detail with result, materials *have / need*, fee, level, station, Craft / Craft 5, and the reason when blocked; salvage detail with the returned materials and a confirmation dialog at Rare and above. Recipes can be browsed anywhere; crafting needs a station |
| `Services.QuestService` | Blacksmith dialogue gains "Use the forge." |
| `Tools.DevGrounds` | Development forge and alchemy bench (prompts) in the Equipment Laboratory; fixture rebuilt |

### Behaviour to note

- **Equipment recipes wait for E4.** The Swordsman longsword and armour recipes (U06, R11) are listed but can't be crafted yet ("arrives in a later build"). Their output items are E4 content (Swordsman B2 / B3 equipment).
- **Only the two potions can be crafted now**, and only at an alchemy bench.
- **Decision needed (E3-D1): where the alchemy bench goes in the world.** It is a Map 1 / CGA-09 placement decision (proposal §7). Until it is decided, the only bench is in the Development Grounds, so potions can't be crafted in the village. Options:
  1. place a bench in Map 1;
  2. let the Blacksmith's forge also brew potions (not in the approved design);
  3. leave potions merchant-only until Map 1.
- **Salvage has nothing to work on in normal play until E4.** The starter and recruit kit has no item level, so it has no value.
- The inventory page is unchanged. Salvage lives on the Crafting page.

## Tests (Studio, in-memory persistence)

### CraftingTests 30 / 30

**Data**
- Recipe parity with the dataset: inputs, fee and level for all six rows; armour ×3.
- Crafting never profits on resale, for every recipe.
- Salvage yields match the dataset and are worth no more than selling the cheapest item of each rarity.

**Station and requests**
- Browsing works without a station, and nothing is craftable there.
- Crafting without a session is refused.
- A repeated request id is crafted once; a craft without a request id is refused.
- Bad quantities and unknown recipes are refused.
- Out of range at 16 studs; the session auto-closes at 40 studs.
- The Blacksmith opens a forge session.

**Crafting**
- Health potion: 2 Moss Fibre + 5 gold gives 1 potion; a forged fee is ignored.
- Refused with nothing consumed: missing materials; insufficient gold; a full inventory.
- Craft 5 at once works.
- Mana potion: refused at level 1, crafted at level 3.
- All 8 equipment recipes are refused as `output-pending`.
- Locked materials are not used.
- Wrong station refused both ways: potions at the forge, salvage at the bench.

**Salvage**
- Common: 1–2 Iron Scrap.
- Rare: the confirmation token flow, then 3 Iron Scrap + 1 Arcane Dust.
- Refused: equipped, locked, starter (`no-value`), material, quest and unowned items.
- The forge view explains every block.

**Other**
- Statistics record craft fees and salvage items.
- Unknown actions and malformed payloads are refused.

### Other checks

- **Client:**
  - Opening the alchemy bench opens the System Menu on Crafting, at the alchemy bench, with the potion recipes.
  - A craft from the page succeeds.
  - The page then shows the remaining materials ("1 / 2"), disables Craft and gives the reason.
- **Regression: 810 / 810.** That is the 780 previous checks plus 30 new ones. Char03BTests ran first in a fresh playtest.
- Repository: `node automation/check-economy-dataset.js`, `check-balance-parity.js` and `check-roadmap.js` pass.

## Unchanged and still open

- Swordsman:
  - conditional baseline;
  - CGA-10 network-authority gate, including the 400 ms issue;
  - BR-09 hard release gate;
  - #86 open;
  - director playtest reconciliation.
- Not done: uploads, merges, publishing, live persistence, Ranger / Mage and Chapter 1. Icons for materials and potions pending.
- Next: E4, after director review of E3. E4 covers:
  - chests;
  - bad-luck protection;
  - Swordsman B1–B3 equipment, which turns on the equipment recipes, the Blacksmith's stock and salvage of real gear;
  - inventory expansion;
  - playtest tools.
