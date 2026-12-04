# Evernight Game Design Bible

**Revision:** 0.1 (consolidation), 2026-12-02, from repository commit `c3e8d1e`.
**What this is:** the single entry point to every design decision already recorded in this repository. Each topic states its status and its source. Nothing here is new design: where the repository has no decision, the topic says **UNRESOLVED** and nothing is filled in.

**Status key**
- **APPROVED**: a recorded director decision.
- **PROPOSED**: written down but not approved (issue text, "proposed", "provisional", "draft").
- **UNRESOLVED**: no decision in the repository.

**Before this file existed**, the Bible lived in the Command Center's "Design Bible" tab (`index.html`, `section#docs`). That tab holds one article, the R15 character standard (below). Everything else was spread across `memory/`, `design/`, the app's other tabs and GitHub issues.

**Numbers live in the Game Balance Studio dataset** ([`../game-balance-studio/evernight-balance.json`](../game-balance-studio/evernight-balance.json)), never in this file.

## 1. Core gameplay philosophy

| Item | Status | Source |
|---|---|---|
| Original Roblox fantasy action MMORPG: progressively unlocked floors, cooperative raids, hunter-style progression, dungeon gates, rare class awakenings | Project definition | `README.md` |
| Pillars: skill-based real-time combat; original anime-fantasy environments; build agency (builds, equipment, rare unlocks); cooperative dungeons and bosses; floor exploration plus dungeon gates; fully original IP | Project definition | `README.md` → Design pillars |
| Gameplay-first pivot: Core Gameplay Alpha before further permanent world production | **APPROVED** 2026-12-02 | `memory/PROJECT_CONTEXT.md` → Gameplay-first pivot; `design/CORE_GAMEPLAY_ALPHA.md` |
| Hunter ranks, personal challenge UI, dungeon gates, hidden classes, shadow-summoner archetype, secret dungeons, floor bosses, guilds and parties | PROPOSED ("not yet approved or implemented") | `README.md` → Proposed future systems |

## 2. Character creation

| Item | Status | Source |
|---|---|---|
| Standardized R15 body; foreign accessories, clothing and animation packs removed on spawn; approved hair, face, skin and eye colors | **APPROVED** design standard | Command Center Design Bible tab (R15 character standard) |
| R15 rig EVN-RIG-R15-r1: 5.64 studs, armored envelope 6.20, one skeleton for body types A / B | **APPROVED** (CGA-01 r2) | `memory/PROJECT_CONTEXT.md` → CGA-01 acceptance |
| Character names: 3–20 ASCII letters, at most one internal space, mandatory filtering | **APPROVED** (Phase 3A r2) | `docs/shared-context/CURRENT_BUILD_STATE.md` history |
| Character slots: 2 free, 6 max, purchasable extras | **APPROVED** direction; prices provisional, no live products | Phase 3A records; issue #14 comment |
| Creation flow: main menu → selection → customization → class → opening cinematic → Lumen's Rest tutorial | PROPOSED (roadmap) | Issue #14; `memory/CHARACTER_DESIGN.md` |
| Appearance palettes (skin, hair) | UNRESOLVED: the build uses placeholder palettes | CGA-01 records |

## 3. Unawakened progression and Awakening

| Item | Status | Source |
|---|---|---|
| No automatic advanced class awakening; public progression separate from the personal hidden System | **APPROVED** constraint | `design/TUTORIAL_AND_SYSTEM.md`; `design/PHASE_2_2_1_R2.md` |
| Advanced specializations and awakenings in Phase 7; hidden class discovery in Phase 10 | **APPROVED** roadmap direction | `memory/CHARACTER_DESIGN.md` |
| Hidden awakening paths (Echo Sovereign, Dawnbringer, Riftwalker, Chronoblade, Abyssal Knight, Dragonbound, Worldshaper, Unwritten) | PROPOSED narrative ("narrative planning only") | Command Center Storyline & Lore → Classes & Awakenings |
| What "Unawakened" means mechanically, which actions exist before Awakening, and when Awakening happens | **UNRESOLVED** | — |
| HUD presentation before Awakening | **APPROVED UI decision** (2026-12-02): neutral crest until the Awakening system exists | UI-I spec, Director implementation decisions |

## 4. Starting classes and identities

**Release scope:** six-class design roster; initial Alpha only Swordsman, Ranger and Mage. Guardian, Assassin and Cleric deferred post-launch.

| Class | Starter weapon | Role | Armor weight | Status |
|---|---|---|---|---|
| Swordsman | Longsword (WPN-001 Ashbound Longsword) | Balanced melee DPS | Medium | Class roster and combat identities **APPROVED**; equipment approval tracked separately |
| Guardian | Sword & Shield | Tank and protection | Heavy | as above |
| Assassin | Dual Daggers | Burst DPS and mobility | Light | as above |
| Mage | Staff | Magical ranged DPS | Cloth | as above |
| Ranger | Bow | Physical ranged DPS | Light | as above |
| Cleric | Scepter | Healing and support | Cloth | as above |

Sources: `memory/CHARACTER_DESIGN.md` (the six classes); Command Center → Classes, Weapons & Armor (roles and armor; "Concept approval is not implementation approval"). Hunter rank is independent of class (**APPROVED** direction, `memory/CHARACTER_DESIGN.md`). Implementation order: CGA-04 Swordsman reference class, then CGA-05 the other five (**APPROVED** roadmap, `api/issues.js`).

## 5. Abilities

**APPROVED design:** [Combat Design Bible Rev 2.1](COMBAT_DESIGN_BIBLE.md), four active slots, four selectable passives, one ultimate; three branches per class. Full six-class design roster; initial Alpha release only Swordsman, Ranger and Mage. Detailed skill coefficients remain provisional.

## 6. Class-specific resources

**APPROVED design:** universal health/stamina, mana and six class resources (Resolve, Fortitude, Momentum, Arcane Energy, Focus, Grace). See combat Bible; numerical tuning deferred.

**Director decision (2026-12-04): universal Mana Points.** MP replaces the Swordsman's Resolve, and all six classes are to use MP as their primary ability resource, with class-specific capacities, regeneration, costs and modifiers. HP is health; stamina stays the movement and defensive resource; basic and heavy attacks cost neither; ultimates no longer need a full class resource; MP and cooldown commit atomically on the server; rejected actions cost nothing; no refunds after commit. **Specification and numbers pending director review:** EVN-MP-001 r1 (`design/UNIVERSAL_MANA_SYSTEM_SPEC_PROPOSAL.md`). The fate of the other five class resources is open (MP-D2). The Combat Bible Ch06 / Ch07 / Ch08 amendments are listed in EVN-MP-001 §12 and are applied only on approval.

## 7. Combat mechanics

**APPROVED design:** COM-D01–D13, COM-D01-A and COM-D05-B. Hybrid targeting, no dedicated target-switch keys, Z/C consumables, zero offensive stamina, directional defense, posture, server-authoritative combat. Ranged distances authorized as provisional development baselines on 2026-12-03. Prototype is not final implementation. See [Combat Design Bible](COMBAT_DESIGN_BIBLE.md). No new Studio assignment authorized.

## 8. Progression

| Item | Status | Source |
|---|---|---|
| Level cap and XP curve | **IMPLEMENTED development values, not approved** (director decision 2026-12-02). The build uses them; they are not final balance | Balance dataset `implementedDevelopmentValues.progression` |
| Approved XP curve, quest XP, pacing | **UNRESOLVED** ("Design pending — no numeric values approved") | Balance dataset `pendingDatasets` |
| Attributes STR, DEX, INT, VIT, AGI, WIS | PROPOSED | Balance Studio → Class Attributes |
| Level-up feedback (Arcane Ascension) | PROPOSED, visual direction only | Issue #30 |
| Progression systems (CGA-07) | Scheduled | `api/issues.js` |

## 9. Status effects

**APPROVED design direction:** shared elemental and status framework in [Combat Design Bible](COMBAT_DESIGN_BIBLE.md); exact tuning provisional.

## 10. Equipment

| Item | Status | Source |
|---|---|---|
| Six rarity tiers, Transcendent highest, Prismatic gradient | **APPROVED** 2026-12-02 | `memory/PROJECT_CONTEXT.md` → item rarity; `design/CORE_GAMEPLAY_SYSTEMS.md` |
| Item framework, inventory, equipment, loot, currency, merchants (2.4.1 batches) | **APPROVED** milestone, not implementation authority | `design/CORE_GAMEPLAY_SYSTEMS.md`; issues #50–#57 |
| Equipment production standard EVN-EQP-STD-001 rev 1.1 | Standard (rig sections pending approval) | `design/EVN-EQP-STD-001.md` |
| Starter equipment exported in complete class packages | **APPROVED** policy | `memory/PROJECT_CONTEXT.md` |
| Two accessory slots; equipment stats displayed only until CGA-03 | **APPROVED** (CGA-02 r2 decisions) | `memory/PROJECT_CONTEXT.md` → CGA-02 r2 |
| Weapon and armor stat budgets | DRAFT | Balance dataset |

## 11. Consumables

| Item | Status | Source |
|---|---|---|
| Consumption through the inventory (Batch 2); merchants sell consumables (Batch 6) | **APPROVED** milestone scope | `design/CORE_GAMEPLAY_SYSTEMS.md` |
| Consumable hotbar | **APPROVED UI decision** (Visual Revision 1.2, 2026-12-02; supersedes Z / X / C): two slots, Z and C; X is the weapon draw / stance key and never consumes. Assignments session-only for now, built so per-character persistence can be added later | UI-I spec (Revision 1.2 amendment); COMBAT-001 Rev 2.1 |
| Consumable effects, magnitudes, cooldowns | **UNRESOLVED** (the build has a heal effect; no cooldowns) | — |

## 12. World structure

| Item | Status | Source |
|---|---|---|
| Chapter 1: private solo semi-open Lumen's Rest and Whisperwood tutorial, 35–45 min main path; one-way departure to the Nexus (permanent multiplayer hub) | **APPROVED** | `design/TUTORIAL_AND_SYSTEM.md`; `design/PHASE_2_2_1_R2.md` |
| R3 layout decisions D-01–D-17 | **APPROVED** | `design/PHASE_2_2_1_R3_DECISIONS.md` |
| Saga structure (9 sagas, 50 chapters, 6 expansions), floors, Nexus city | PROPOSED narrative | Command Center → Storyline & Lore |
| Permanent map production paused until Alpha acceptance | **APPROVED** | `memory/PROJECT_CONTEXT.md` |

## 13. User interface

| Item | Status | Source |
|---|---|---|
| UI-I Gameplay HUD, Visual Revision 1.0 as amended by Visual Revision 1.2 and the mandatory layout corrections / permanent spacing standard, plus director implementation decisions of 2026-12-02 | **APPROVED** design; **Checkpoint 1 director-approved 2026-12-02** (EVN-UII-b01 r3 / v204 / `fac50648`). Permanent HUD spacing and responsive standards apply to all future HUD work | [`../ui-ux/UI-I_GAMEPLAY_HUD_SPEC.md`](../ui-ux/UI-I_GAMEPLAY_HUD_SPEC.md); reference [`../concept-art/UI-I_REVISION_1.2_REFERENCE.webp`](../concept-art/UI-I_REVISION_1.2_REFERENCE.webp) (authoritative); earlier concept [`../concept-art/UI-I_APPROVED_CONCEPT_v1.0.webp`](../concept-art/UI-I_APPROVED_CONCEPT_v1.0.webp) |
| Unified UI overhaul and design system | Task, palette provisional | Issue #36 |
| System Menu (Tab) | Implemented (UI-D, approved L1); spec in issue #33 | Issue #33 |
| System Menu QoL and responsive layout pass (QOL-UI-001–005, BUG-UI-001) | **APPROVED** backlog, not implemented; deferred (director priority correction 2026-12-02) | Issue #36 |

**HUD layout (UI-I Revision 1.2):** compact status block top-left (name and level, class line, health, stamina, class resource, status effects); compass at the top edge, centred; minimap top-right (no zoom or shortcut icons) with the region plaque beneath; quest tracker right; chat bottom-left aligned with the hotbars; ability hotbar bottom-centre (1–4 plus a gold R ultimate); compact Z / C consumables with an X weapon-stance indicator to its right; one thin experience bar across the bottom edge; a minimal ivory aiming dot at screen centre when aiming is available. No shortcut strip, no logo, no duplicate XP bar. The HUD shows only values from approved, implemented systems: abilities, resources, stance, status effects and consumable cooldowns stay hidden, empty or inactive until those systems supply state.

**HUD implementation status (UI-I Checkpoint 1, EVN-UII-b01 r3, director-approved 2026-12-02).** Placeholders below stay until the named gameplay systems exist; Checkpoint 2 verification (mobile / controller, real devices, multiplayer chat) is outstanding. This describes presentation only; no mechanic is defined by the HUD.

| HUD element | Status in the build |
|---|---|
| Portrait, name, level, health, stamina, compass, minimap, region, quest tracker, General chat, XP bar | Implemented with live data |
| Consumable hotbar (Z / C) | Implemented. Uses existing consumables through the server. X no longer consumes; earlier Z / X / C assignments were reconciled. Assignments are session-only. No cooldowns exist |
| Ability hotbar (1–4 plus Ultimate R) | Implemented as empty placeholder slots with all slot states supported. Waits for class ability implementation (COMBAT-001 Rev 2.1 is designed; CGA-04) |
| Weapon stance indicator (X) | Inactive placeholder (unavailable). Waits for draw / sheathe state from the combat system |
| Aiming dot | Implemented (8 × 8 ivory diamond); hidden whenever aiming is unavailable |
| Status effects, class resources, class crest | Hidden or neutral placeholders. Class-resource presentation is data-driven per COMBAT-001 Rev 2.1 and appears only when runtime state exists. Status effects wait for §6; crest waits for Awakening (§3) |
| Guild / Party chat | Visible but disabled. Waits for guild and party systems |
| Quest sections Main / Side | Supported. Today's quest has no category, so it shows under "Quests" |
