# Chapter 1 dependency inventory (planning only)

**Status:** planning record, submitted with CGA-04 r3 for director review. **No implementation is authorized or started.** No storyline is added: every quest, place and NPC below comes from existing approved or recorded documents.
**Date:** 2026-12-04. **Author:** Main Development (Claude).

**Sources:**
- `design/TUTORIAL_AND_SYSTEM.md` (approved direction; Chapter 1 quests "incomplete and provisional");
- `design/PHASE_2_2_1_R2.md`, `design/PHASE_2_2_1_R3_DECISIONS.md` (R3 decisions D-01–D-17);
- `design/CORE_GAMEPLAY_SYSTEMS.md` (2.4.1 batches; quest framework #57);
- Map 1 records (`design/MAP1_WORLD_SPEC.md`, `design/MAP1_GBX04_PLAN.md`, `design/MAP1_GBX04_STAGE_4A.md`; open PRs #111, #113, #118, not merged);
- Game Design Bible §2–§12, Combat Design Bible Rev 2.1.

## 1. Chapter 1 structure (as recorded)

- Private solo tutorial in Lumen's Rest and Whisperwood. Main path 35–45 minutes.
- One-way departure to the Nexus.
- 12 main quests (CH01-MQ01–MQ12), 5 side quests, 5 discoveries, 55 immutable story marker ids.
- Three main encounters and one optional encounter; no boss.

| Quest | Place (zone) | Gameplay need | Status of its inputs |
|---|---|---|---|
| MQ01 A New Morning | Bellwyn Inn (V) | Interaction, dialogue (Mara Bellwyn) | Breakfast interaction type open (U-21) |
| MQ02 Where the Lanterns Burn | Square (V) | Dialogue (Edda Wren), travel objective | Ready |
| MQ03 The Hunter's Oath | Outpost (V) | **Class acquisition:** Aether assessment, then the player chooses Swordsman, Ranger or Mage (LD-5 A, U-01 B) | **Quest contract missing** (Main Development, below) |
| MQ04 A Hunter's First Weapon | Forge (V) | Collect and equip the chosen class weapon (LD-6 A, three active displays) | WPN-001 ready; Ranger and Mage weapons on their own asset gates |
| MQ05 The Weight of a Weapon | Training grounds (V) | Practise attacks, defence, movement, recovery; three active stations | Swordsman melee station can use the existing training dummy; Mage focus target open |
| MQ06 Beyond the Village Walls | V → Old Ward Gate → Lower Whisperwood | Travel, investigation, gathering | Gathering (2.4.1 Batch 7) not built |
| MQ07 Teeth in the Thicket | Lower Whisperwood (E1) | Thornwolf encounter | Thornwolf detection 25 / territory 60 sourced; composition null |
| MQ08 The Forest Remembers | Mossling Grove → Great Oak (E2) | Mossling encounter, cinematic | Mossling values and "defend" format null (U-14) |
| MQ09 The Missing Patrol | Upper Whisperwood, Watchpost (E3) | Thornwolf encounter, NPC Rowan | Composition null. E3 clearing: DR-18 resolved by GBX-04 decision G4R2-D02 (option B: reservation moved 6.3 studs from the Watchpost, three placeholder canopy masses thinned; Ranger and Mage clearance validated; Map 1 PR #118, unmerged). Corrected 2026-12-04 |
| MQ10 The Door That Should Not Exist | Sanctuary forecourt | Ordered activation Flame → Reflection → Void (D-08) | No puzzle logic specified |
| MQ11 What Was Left Behind | Sanctuary inner chamber | Point of no return (MQ11b closes side content) | Warning presentation open (U-17) |
| MQ12 The Unwritten | Sanctuary → Nexus departure | Remembrance, Erasure, Displacement, System manifestation, transfer | **Blocked by design** (D-10 concept only) |

## 2. Reusable systems: what exists and what is missing

| System | In the build today | Gap for Chapter 1 | Owner / batch |
|---|---|---|---|
| **Quests** | `QuestService`: server-built dialogue pages, validated choices, proximity, kill objectives (`ProfileOps.RecordKill`), idempotent quest rewards (`GrantQuestReward`). One prototype quest in `Config.Quests` | Multi-stage and branching objectives, collect / talk / explore / interact objectives, quest-state-driven NPC positions (D-11), resume after reconnect, categories. Data-driven quest definitions keyed by stable quest ids | CGA-09 (#57) |
| **NPCs** | Models in `World.NPCs` with an `NPCId` attribute (prototype Guildmaster, Blacksmith, Innkeeper, Merchant) | The 9 GBX-04 NPC reservations bound by stable NPC id, state-specific placement (Seren has two appearances), schedules (null) | CGA-09; Map 1 GBX-04 |
| **Dialogue** | Server-authored pages and choices (QuestService) | Content for MQ01–MQ12 (narrative; director); localisation-ready text ids | Director (narrative); CGA-09 |
| **Encounters** | `EnemyService`: Thornwolf and Mossling types, aggro, reset / leash, posture, riposte; Development Grounds spawning | Encounter definitions per reservation (E1–E4): composition, spawn slots, respawn rule, quest binding. Mossling values, E4 enemy type and all compositions are null | CGA-08; Design & VFX (balance) |
| **Loot** | Inventory grant API with idempotent transaction ids | Loot tables, the hidden chest's repeat-loot rule (unresolved), drop presentation | CGA-06 |
| **Rewards** | XP and gold quest rewards (idempotent); development XP curve (not approved) | Approved quest XP and pacing values; item rewards per quest | CGA-07; Balance |
| **Class acquisition** | Server-only one-time class grant (CGA-03B); Swordsman kit and abilities (CGA-04 r3) | MQ03 contract: assessment interaction, choice, grant, starter kit (SWD-D10), failure and resume rules | Director + Main Development |
| **Discoveries** | None | 5 discoveries: discovery records, codex hooks (System Menu Codex page placeholder) | CGA-09 |
| **Dungeons / instances** | None | Chapter 1 is a private solo instance with a one-way transfer to the Nexus (implementation deferred to onboarding) | CGA-09 / CGA-10; Nexus Development |
| **Persistence** | Character profiles with quest state, inventory, equipment and gold; a ProfileStore DataStore backend; in-memory Studio mode. Live persistence **not activated** | Per-character Chapter 1 completion flag; quest-state migration; activation needs separate authorization | CGA-10 |
| **Interactables** | Domestic doors (DomesticDoorService); NPC dialogue by proximity | Pickups, chests, the noticeboard, the sanctuary mechanisms, gathering nodes (2.4.1 Batch 7) | CGA-09 |
| **Merchants** | Prototype merchant NPC | Tavin Reed stall (D-06): stock references are null | CGA-06 |

## 3. Stable gameplay ids to coordinate with Map 1

Rule (Map 1 LD-8 A, GBX-04): gameplay logic references stable ids only, never model names or positions. Retired ids are never reused.

| Namespace | Owner | Today |
|---|---|---|
| Story markers (55) | Map 1 (immutable registry v2) | Ids preserved; positions logged |
| NPC reservations (9) + noticeboard | Map 1 GBX-04 | Approved conditionally (G4-D04); behaviour null |
| Quest hooks | Map 1 GBX-04 | Records with no logic; interaction distances null |
| Encounter reservations E1–E4 | Map 1 GBX-04 | Spawn slots and volumes; compositions null |
| Quest ids `CH01-MQ01`…`MQ12`, side quests, discoveries | Main Development (CGA-09) | To be registered once in a quest registry |
| Enemy type ids `Thornwolf`, `Mossling` | Main Development (EnemyService) | Existing |
| Item ids `WPN-001`, `ARM-001_*` | Item registry | Existing |
| Class ids `swordsman`, `ranger`, `mage` | ClassRegistry | Existing, stable |
| Ability ids `SWD_*` | Combat.AbilityDefs | Existing (CGA-04 r3) |
| Nexus arrival `NEX_ARR_Chapter1` | Nexus Development | **Provisional placeholder**; contract open |

**Proposed coordination step (needs approval):** Map 1 exports its marker, NPC, hook and encounter registries as data. Main Development's quest registry then validates every referenced id at load, and fails closed on an unknown id.

## 4. Blocking decisions before Chapter 1 implementation

1. MQ03 class-acquisition quest contract and revised MQ03 / MQ04 wording (U-01).
2. Encounter values: Mossling statistics, compositions, E4 enemy, respawn rules (U-15).
3. MQ08 "defend" format (U-14) and the MQ01 interaction type (U-21).
4. Approved quest XP and reward values (balance).
5. Swordsman abilities: EVN-SWD-ABL-001 r2 is the accepted development baseline and Batch 1 (r4) implements Fang, Crescent, Focus and Astral (pending review). Blade Rush is blocked on #86. Chapter 1 sequencing (first ability at level 3, Astral at 15) still needs the MQ03 contract and quest XP (SWD-U7).
6. Ranger and Mage starter weapons and class kits (CGA-05), for the three-class MQ03–MQ05.
7. MQ12 mechanics and the Nexus arrival and transfer contract.
8. Authorization for Chapter 1 implementation (CGA-09) and for any permanent world edit.
