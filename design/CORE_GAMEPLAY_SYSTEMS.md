# Phase 2.4.1 — Core Gameplay Systems
Approved roadmap milestone, not implementation authorization. After 2.4 and before 2.5. Basic functional interfaces for testing; final UI in 2.5. Advanced crafting, enhancement, set bonuses and mastery in Phase 4; trading and auction house deferred to Phase 11.

## Batch 1: Item framework (#50)
Stable item IDs, categories, rarity, stack limits, descriptions, stats, icons and trade restrictions.
Acceptance: Validate definitions, reject unknown IDs and invalid quantities; shared server-owned catalog.

## Batch 2: Inventory (#51)
Slots, stacking, sorting, consumption, deletion, capacity and persistence.
Acceptance: Atomic grants/removals; full inventory handling; reconnect and duplicate-request tests.

## Batch 3: Equipment (#52)
Weapon, helmet, chest, gloves, legs, boots and accessories; appearance and stat integration.
Acceptance: Validate class/slot requirements; atomic equip/unequip; no duplicated items or client-controlled stats.

## Batch 4: Loot and rewards (#53)
Enemy drop tables, rarity probabilities, personal ownership, chests and pickups.
Acceptance: Server rolls and eligibility; one claim per reward; full inventory handling; probability tests.

## Batch 5: Currency and economy (#54)
Gold, quest and enemy rewards, validated transactions.
Acceptance: Integer balances, no negative/overflow or duplicate rewards; persistence and audit tests.

## Batch 6: Merchants (#55)
Buy/sell, stock, prices and consumables.
Acceptance: Server price/stock/range checks; atomic exchange; replay and insufficient funds tests.

## Batch 7: Gathering and interactables (#56)
Herbs, ores, resource nodes, chests, interaction requirements and respawn.
Acceptance: Server proximity/eligibility/cooldowns; concurrent claims and respawn tests.

## Batch 8: Quest framework (#57)
Multi-stage and branching objectives, collection, dialogue, exploration, hidden quests and rewards.
Acceptance: Server objective validation, persistent state, idempotent rewards and resume tests; narrative content separate.

All mutations server-authoritative, atomic and replay-safe; persistence migration and independent verification required. Exact capacities, rates, prices and equipment rules pending design approval. Chapter 1 quest content remains provisional.
## Approved item rarity standard — 2026-12-02
Director-approved: Transcendent replaces Mythic as tier VI, the highest item rarity. Prismatic is the approved gradient.
| Tier | Name | Color |
|---|---|---|
| I | Common | #9CA3AF |
| II | Uncommon | #4ADE80 |
| III | Rare | #60A5FA |
| IV | Epic | #A855F7 |
| V | Legendary | #F59E0B |
| VI | Transcendent | Prismatic gradient |
Prismatic stops in order: 0% #FF5470, 25% #B86BFF, 50% #547DFF, 75% #54DFFF, 100% #FFE58A. Use shared rarity tokens in existing UI-D Character and Inventory tabs, item names, borders and tooltips. Preserve existing layouts. Proposed subtle animation and glow must have a static reduced-effects alternative; loot VFX and acquisition audio are later work. Keep rarity server-authoritative; migrate legacy Mythic identifiers if present without losing items. Drop rates, stat scaling and acquisition rules remain unapproved. Implementation and validation pending.

## Model-derived item icons — director requirement
CGA-02 authorized: shared item registry, per-character inventory, equipment, gold, existing UI-D Character and Inventory integration, six-tier rarity, isolated persistence mocks and security regression. CGA-06 retains loot, economy expansion and crafting. Model-derived icons mandatory for each finished modeled item and each class export; proposed 512x512 transparent PNG master, consistent framing/lighting, production materials, item-ID naming; rarity and equipped badges separate UI overlays. Reuse icons across item surfaces; placeholders explicitly temporary. No production animations, map changes, publishing, spending or live persistence activation.
