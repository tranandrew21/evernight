# CGA-09 Quest and Dungeon Infrastructure + integrated loop: checkpoint record (EVN-CYCLE-02 c09)

**Status:** **Submitted for director review: the EVN-CYCLE-02 consolidated acceptance gate.** All results are implementer-reported and not independently verified. Nothing is merged, published or uploaded, and there is no live persistence. **CGA-10 has not been started.**
**Date:** 2026-12-04. **Author:** Main Development.
**Authority:** EVN-CYCLE-02 (director, 2026-12-04): CGA-09 infrastructure and the integrated server-authoritative loop. No Chapter 1 quests, NPC dialogue, encounter compositions or world placements are authored.
**Values:** quest XP for future content uses the approved r2 sizes (`evernight-balance.json` v0.3.0: Small 0.10, Standard 0.25, Major 0.60; side quests 60 %). FirstSteps keeps 250 XP / 50 gold. All development quest, NPC, node and instance data is tagged `DEV_FIXTURE`.
**Playtest:** `design/EVN_CYCLE02_PLAYTEST_CHECKLIST.md`.

## Checkpoint

| Item | Value |
|---|---|
| Build | EVN-CYCLE02-b01 c09 |
| Studio | **v387** (Team Create save) |
| Fingerprint | **`7d951328`**, 193 (+6 over c08: QuestRegistry, QuestOps, WorldService, DungeonService, Cga09QuestTests, IntegrationLoopTests) scripts |
| Built on | c08 v382 / `9da9a4a0` → c07 v377 / `bf792bc0` → CGA-06 E4 v369 / `4deb09c8` |
| Switches | `EVN_DevGrounds` and `EVN_DevMemoryPersistence` saved **false** (set them true for a playtest) |

## Quest framework (EVN-QUEST-FW-r1)

| Module | Role |
|---|---|
| `Shared.QuestRegistry` (new) | Data-driven quest definitions. Categories: Main, Side, Hidden. Objective types: Kill, Collect, Interact, Travel, Discover, Defend. Multi-stage quests, branching choice stages, prerequisites (quests, flags, level), world flags set on turn-in, hidden quests that start on an event, auto-complete quests, NPC state lines, instance definitions. **Chapter 1 is RESERVED**: the id pattern `CH01-MQnn` / `CH01-SQnn`, a verb map and world-marker prefixes only, with no quests |
| `Lib.QuestOps` (new, pure) | Validate, Start, Sanitize (clamps progress; legacy single-stage records read as stage 1; validates branches), CanAccept, event matching (exact target or tag), Apply (advanced / choice / complete), Choose, Rewards, View, and the instance state machine (Forming → Active → Completed or Failed → Resetting → Closed) |
| `Services.QuestService` (rewritten) | Accept, Choose (NPC-checked: `wrong-npc`), Abandon (not for Main or legacy quests), TurnIn (pays through the progression ledger `txn:quest:<characterId>:<questId>`, sets flags), Emit(player, event). Kill events carry the exact enemy type plus archetype and `Tier:<t>` tags; **an archetype kill does not count toward its base template**. Production FirstSteps dialogue pages are kept unchanged. Development quests use a generic dialogue page built from the registry |
| `Services.WorldService` (new) | Tagged world objects: gather nodes (14-stud reach, shared depletion and respawn, grants through one `ApplyTransaction` with key `gather:<node>:<server>:<cycle>:<userId>`), interactables (reach and rate checked), travel zones (edge-triggered), discoveries (once per character, stored in `Character.Extensions.World`), encounter triggers (quest requirement, cooldown). Markers can come from CollectionService tags or `World.Markers` name prefixes, so later world work only has to place markers |
| `Services.DungeonService` (new) | Instanced encounter runs: Create (party up to the definition's maximum, anchor), Start, step-by-step encounters through `EncounterService`, time limit, abandon and fail, disconnect recovery with a rejoin grace period (`restored` / `recovered`), reset and close. Completion emits a Defend event for the instance |
| `LootService` | New `Delivered` signal. Collect objectives count only delivered grants, not reclaimed ones |
| `ProfileOps` / `PlayerDataService` | Quest records are sanitized against the registry. Quest rewards come from the registry |

**Development fixtures** (QUEST TESTING pad in the Development Grounds only): `DEV_Herald` NPC, ore node `DEV_NODE_ORE` (DEV-MAT-001), signpost `DEV_SIGNPOST`, travel zone `DEV_ZONE_A`, discovery `DEV_DISCOVERY_RUIN`, quests `DEV_Q_MAIN` (kill → interact → travel), `DEV_Q_BRANCH` (choice: gather or defend), `DEV_Q_HIDDEN` (starts on discovery, auto-completes), `DEV_Q_DUNGEON`, and instance `DEV_TRIAL` (DEV_PACK then DEV_BOSS). None of them exist outside the Development Grounds.

**F8 Quests section:** build fixtures, go to the Herald, accept development quests or FirstSteps, start or abandon DEV_TRIAL, start DEV_PACK at the quest pad, turn in all, Studio-only quest reset (also clears that quest's ledger key), inspect.

## Integrated loop (Workstream 4)

`Tests.IntegrationLoopTests` runs the loop on the live server, with real remotes and services:

accept quest → kill enemies (kill XP from the formula) → loot → level up → allocate attributes → buy and equip a weapon at the Blacksmith → clear an encounter → turn in the quest (250 XP) → level 3 → Piercing Fang unlocked → TotalXP matches the normalized total.

The only shortcut is a labelled development gold top-up (60 gold) before the purchase.

## Tests (implementer-reported)

| Suite | Result |
|---|---|
| Cga09QuestTests (QP-01..11 rules, QL-01..21 live) | **32/32** |
| IntegrationLoopTests (IL-00..10) | **11/11** |
| Consolidated regression (27 suites, one playtest) | ****970/972**** (see below) |

| Suite | Result | Suite | Result |
|---|---|---|---|
| ItemSystemLiveTests | 47/47 | SwordsmanTests | 30/30 |
| Cga06E4Tests | **37/39** (E4-32/38 order-dependent; 39/39 alone) | SwordsmanAbilityTests | 58/58 |
| Cga04Tests | 28/28 | PushGuardTests | 12/12 |
| Cga09QuestTests | 32/32 | ManaTests | 41/41 |
| IntegrationLoopTests | 11/11 | EconomyLiveTests | 18/18 |
| Cga08EnemyTests | 26/26 | EconomyTests | 36/36 |
| Cga07ProgressionTests | 54/54 | ItemSystemTests | 95/95 |
| CharacterTests | 38/38 | MerchantTests | 26/26 |
| PersistenceTests | 26/26 | CraftingTests | 30/30 |
| CombatTests | 54/54 | CharacterFrameworkTests | 71/71 |
| CombatLiveTests | 50/50 | Char03BTests | 30/30 |
| CombatCP2Tests | 25/25 | AudioTests | 14/14 |
| | | DOMAssemblyTests | 34/34 |
| | | Char01CP2Tests | 12/12 |
| | | MovementSafetyTests | 35/35 |

The two failures are test-isolation effects: an earlier suite leaves the longsword equipped, so E4-32 is refused with `equipped` and E4-38 has no buyback entry. Cga06E4Tests passes 39/39 on a fresh playtest.

## Known issues and assumptions

- **Order-dependent test failures** (all pass when run fresh; test isolation, not gameplay defects): Cga06E4 E4-32/38 (the longsword is still equipped from earlier suites), ItemSystemLive L1/L2, Cga04 C4-20/23.
- An archetype kill does not count toward its base template's kill objective. This is deliberate; review it.
- Two-client and multiplayer suites were not run. Party quests, shared dungeon runs and reward sharing are deferred with CGA-10.
- The HUD reads the quest category from the payload. No new production UI was built beyond the F8 tools (UI on hold).
- The dungeon anchor in development is the Enemy & Boss Testing pad. Real instance spaces need world placement decisions.

## Security requirements carried forward (CGA-10 gate)

- Every quest, gather, encounter and dungeon reward is server-decided and keyed in the ledger. Live persistence is still **not activated**; DataStore commit, session locking and cross-server duplicate testing belong to CGA-10.
- Reach, rate and state checks are server-side. A real-latency pass (including the 400 ms case) and two-client tests remain gates.
- BR-09, #86 and the CGA-10 network-authority gate are unchanged and still open.
