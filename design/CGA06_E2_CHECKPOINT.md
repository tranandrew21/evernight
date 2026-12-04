# CGA-06 E2: merchants, Sell and Buyback (checkpoint record)

**Status:** **E2 checkpoint APPROVED by the director (2026-12-04); E3 crafting and salvage authorized.** Implementer-reported; not independently verified. Not merged, published or uploaded. No live persistence.
**Date:** 2026-12-04. **Author:** Main Development.
**Authority:** EVN-ECO-001 r1 approved as proposed (D1–D11, director 2026-12-04; `design/CGA06_LOOT_ECONOMY_CRAFTING_PROPOSAL.md` §6, §10 stage E2). E1 checkpoint approved by the director (2026-12-04; `design/CGA06_E1_CHECKPOINT.md`). Values: `docs/game-balance-studio/evernight-balance.json` v0.2.0, `directorAuthorizedDevelopmentBaselines.economy`. No new gameplay values.

## Checkpoint

| Item | Value |
|---|---|
| Build | EVN-CGA06-b01 e2 |
| Studio | **v359** (Team Create save) |
| Fingerprint | **`f95eafc8`**, 173 scripts (+3) |
| Built on | E1 v355 / `de864070` (approved), on the conditional Swordsman baseline r8 v350 / `c5f76440` |
| Other recovery checkpoints | r7 v343 / `f7c3ffd0`, r6 v340 / `88fcf068`, r5 v328 / `8ee8abe0`, original r4 v319 / `90549568` |
| Switches | `EVN_DevGrounds` and `EVN_DevMemoryPersistence` saved **false** |

## What E2 adds

| Module | Role |
|---|---|
| `Services.MerchantService` (new) | Merchant sessions opened **by the server** from the NPC dialogue. Every request re-checks the session, the 12-stud reach and line of sight; the panel closes when the player walks clearly away (20 studs) or changes character. Prices come only from server data; the client sends ids and quantities. Each trade is one `InventoryService.ApplyTransaction` with a `buy:` / `sell:` / `buyback:` ledger entry, so it is all-or-nothing and cannot apply twice. Request ids are required for trades, with a recent-request cache (a repeat returns the cached answer) and the existing economy rate limit |
| Buy | General merchant stock: CON-HP-001 15 g, CON-MP-001 20 g, MAT-005 Iron Scrap 8 g. Quantity 1–99 (whole numbers). Insufficient gold or space: refused, nothing changes |
| Sell | 20 % of item value for equipment with an approved item level, or the listed sell price (consumables 3 / 4 g, materials). Refused: equipped, locked, development-only, quest and unowned items. Rare and above need a confirmation token from the server |
| Buyback | The last 10 sales per character session, at the price paid; cleared on character change |
| `Shared.EconomyConfig` | `MerchantRange` 12, `Merchants` (General: three stock items; Blacksmith: equipment stock flag), `MerchantByNpc`, `MaxBuyQty` 99 |
| `Services.QuestService` | Merchant dialogue gains "Show me your wares."; Blacksmith gains "Let's trade."; both open the merchant session on the server |
| `Controllers.MerchantController` (new, client) | Merchant panel with Buy / Sell / Buyback tabs, Buy 1 / Buy 5, Sell 1 / Sell all, Buy back, the Rare confirmation step, gold and status line; closes on Backspace / gamepad B; camera UI lock while open |

Behaviour to note:
- Sell and Buyback live in the merchant panel. The inventory page is unchanged.
- The Blacksmith has no stock until E4 (equipment content per band), but buys items like the general merchant.
- Equipment without an item level (the starter weapon, current fixtures) has no trade value yet (`no-value`), so it cannot be sold.

## Tests (Studio, in-memory persistence)

- **MerchantTests 26 / 26:**
  - session only when opened by the server; in range with line of sight;
  - server prices (15 / 20 / 8) and no buy-sell arbitrage;
  - forged prices ignored on buy and sell;
  - duplicate request answered once; trades without a request id refused;
  - out-of-stock, development and valueless items refused;
  - bad quantities (0, 1.5, 100, −3) refused; insufficient gold changes nothing;
  - sell 3 g plus the buyback listing;
  - equipped, development, locked and unowned items refused; starter weapon `no-value`;
  - buyback at the price paid; bad entry refused; cap of 10;
  - Rare confirmation (a wrong token re-asks; confirmed sale pays 30);
  - statistics; invalid actions;
  - out of range at 16 studs; auto-close at 40 studs;
  - Blacksmith session.
- **Client:** after a server open, the panel is visible and shows "GENERAL GOODS", gold, and the three stock rows with server prices.
- **Regression: 780 / 780.** That is the 754 previous checks plus 26 new ones. Char03BTests ran first in a fresh playtest.
- Repository: `node automation/check-economy-dataset.js`, `check-balance-parity.js` and `check-roadmap.js` pass.

## Unchanged and still open

- Swordsman:
  - conditional baseline;
  - CGA-10 network-authority gate, including the 400 ms issue;
  - BR-09 hard release gate;
  - #86 open;
  - director playtest reconciliation.
- Not done: uploads, merges, publishing, live persistence, Ranger / Mage and Chapter 1. Merchant icons pending.
- Next: E3, crafting and salvage at the Blacksmith (after director review of E2).
