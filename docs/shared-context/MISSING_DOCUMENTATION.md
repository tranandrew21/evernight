# Missing documentation register

Audit of 2026-12-02 at commit `c3e8d1e`, covering:
- all 42 tracked files on `main` (the only branch);
- the Command Center tabs in `index.html`;
- `api/` and `memory/`;
- all 63 GitHub issues.

Nothing below has been filled in. Each gap waits for a director or design decision.

## A. Design information missing from the repository

| Topic | Searched | Finding | Blocks |
|---|---|---|---|
| Class ability specifications (per-class ability lists) | COMBAT-001 Rev 2.1 Ch07 / Ch08, GDB §5, balance dataset | **Names only for the Swordsman.** Piercing Fang, Crescent Edge, Blade Rush and Swordmaster's Focus have no effect, coefficient, cost, cooldown, range, branch or ranks; no Swordsman passives are named; Astral Severance has only its 75 s cooldown and full-resource cost. CGA-04 r3 registers them with stable ids and refuses them at runtime (`unspecified`); the HUD shows "specification pending" (decisions SWD-D1–D10 in `design/CGA04_SWORDSMAN_REFERENCE_CLASS.md`). **Resolved for the Swordsman (development baseline):** `design/SWD_ABILITY_DESIGN_SPEC_PROPOSAL.md` r2 was director-accepted on 2026-12-04 as the implementation baseline (values = initial PvE tuning), implemented in CGA-04 Batch 1 (pending review). Blade Rush unblock evidence submitted in r6 (#86 fix, BR-01–BR-13 except BR-09, which needs a second client; `design/CGA04_86_MOVEMENT_SAFETY_IMPLEMENTATION.md`); activation director-approved 2026-12-04 and implemented in r7 (`design/CGA04_BLADE_RUSH_ACTIVATION.md`). Still missing: Ranger / Mage specifications | CGA-05 Ranger / Mage; Blade Rush |
| VFX Bible (consolidated) and VFX decisions D01–D09 | registry entries VFX-02 / CMB-05, VFX-D01-C (DEC-03), COM-D10-B, issue #20 | **Consolidated Bible not at the expected path; this does not mean the VFX design was never done.** Located: VFX-D01-C "Progressive Cinematic Fantasy" (status CONFIRM), COM-D10-B colour cues, the approved issue #20 Arcane Crescent style. An itemized D01–D09 record was not found in `main`, any branch, the issues or the vault: an **archival gap** (AG-VFX-01 in `design/SWD_ABILITY_DESIGN_SPEC_PROPOSAL.md`). The approved direction is preserved; no approval record is reconstructed. Ability and combat effects use placeholder keys (`Presentation.Vfx`) | Production ability VFX |
| Total learnable / maximum equipped / passive / ultimate abilities | COMBAT-001 Rev 2.1 | **Designed, not implemented.** 4 equipped actives (1–4) + ultimate (R); unlocks class level 3, slots 5 / 8 / 12, ultimate 15. UI-I Revision 1.2 uses this layout | Gameplay implementation (CGA-04) |
| Class-specific resources | COMBAT-001 Rev 2.1 | **Superseded in direction (director, 2026-12-04): universal MP replaces Resolve and becomes every class's ability resource.** EVN-MP-001 decided by the director (2026-12-04, PR #125) and implemented in r5 (v328): Swordsman MP values, 3 % / 8 % regeneration, potion 25 % / 45 s, flat base MP, other class resources retired as spend resources. Still missing: Guardian, Assassin, Mage, Ranger and Cleric base MP and ability costs (class-design approval), equipment MP stat values and caps (MP-D11), Astral Resonance redesign (MP-D12, deferred), any non-gating flavour use of the reserved resource names | MP implementation; CGA-05 Ranger / Mage |
| Combat Design Bible (CGA-03A) | `index.html` → `section#combatBible` | **Written and director-approved** (Rev 2.1, 2026-12-02); shared engine implementer-reported in CGA-03 Checkpoint 1 (conditional L1 acceptance, not independently verified) | — |
| CGA-03 combat values the Bible does not give | COMBAT-001 Rev 2.1 | **Prototype fixtures** (tagged `PROTOTYPE_FIXTURE` in `CombatDefs`), needing director values: phase splits for actions other than the opening slash; LH / LLH / LLLH coefficients (2.2); sprint and riposte timings; cancel fractions; hold-to-heavy 0.30 s; combo reset / latency grace; melee volume dimensions; posture thresholds (100), blocked-hit posture, block stamina per damage, guard-break chip; parry start leniency; Resolve gain; stance toggle 0.35 s; lock-on range / cone / break range; legacy default class | Director values; CGA-03 Checkpoint 2 / CGA-04 |
| CHAR-01 civilian fallback clothing and Evernight underarmour | everything | **Absent (no approved assets).** Draft templates were handed to Asset Production in CGA-03 CP2 (local coordination package). The pipeline slots (`CharacterAppearance.DefaultCivilian` / `.Underarmour`) wait for approved, upload-authorized ids. Until then a player without avatar clothing, or a body region covered by armour, shows body colour | Asset production + director approval + upload authorization |
| CGA-03 CP2 presentation values | COMBAT-001 Rev 2.1 Ch12 (directions only) | **Prototype fixtures** (`CombatDefs.Presentation`): hitstop light / heavy / riposte, camera-shake amounts, global shake scale, other players' effect scale; plus `Animator.RollLift` | Director values; a settings UI for shake / flash (deferred System Menu pass) |
| Chapter 1 class-acquisition quest contract | design docs, `memory/PROJECT_CONTEXT.md`, Game Design Bible | **Absent.** The director's binding correction (2026-12-03) says classes are chosen through a Chapter 1 quest, not at creation; Chapter 1 quests are still "incomplete and provisional" (`design/TUTORIAL_AND_SYSTEM.md`). CGA-03B only adds a server-only, one-time class-grant hook | Class acquisition for new (classless) characters; CGA-04 / CGA-09 |
| Classless ("unassigned") character combat values | COMBAT-001 Rev 2.1, Game Design Bible | **Prototype fixture** (`CombatDefs` `ClassDefense.unassigned`, reuses the default defence profile; no class resource). Classless characters keep the generic starter weapon | Director values for pre-class combat |
| Additional character faces (CGA-03B) | Roblox catalog and economy API, Creator Store, engine content | **Resolved by fallback (r3).** The seven unverified Marketplace faces were removed; only the engine default face remains. Roblox no longer sells classic faces (only dynamic-head bundles, incompatible with the standardized classic head), and Creator Store face decals have unverifiable licensing. More faces need original Evernight face art (upload authorization) or a director-approved source | Face variety in the creator |
| Unawakened state and Awakening mechanics | everything | **Absent.** Only constraints (no automatic awakening; Phase 7) and narrative names | UI-I HUD-01 / HUD-08 presentation |
| Status effects (types, durations, stacking) | everything | **Absent** | UI-I HUD-02 |
| Approved level cap, XP curve, quest XP | Balance Studio | **No approved values.** The build's implemented development curve is recorded in the balance dataset under `implementedDevelopmentValues` (not approved) | CGA-07. UI-I HUD-10 uses the implemented values (director decision 2026-12-02) |
| Consumable effects and cooldowns | everything | **Absent**; only scope (inventory consumption, merchants). The build has a heal effect and no cooldowns | UI-I HUD-09 (cooldown overlay is a contract only) |
| Consumable hotbar persistence | — | **Deferred by decision:** session-only for now (2026-12-02) | Later per-character persistence |
| Armor, attribute, skill, enemy, loot, economy numbers | Balance Studio | **Absent** (pending tabs). **Proposed for loot, economy and the equipment stat budget:** EVN-ECO-001 r1 (`design/CGA06_LOOT_ECONOMY_CRAFTING_PROPOSAL.md`), **approved 2026-12-04**; values in `evernight-balance.json` v0.2.0 `directorAuthorizedDevelopmentBaselines.economy`. Armour attributes, skills, enemies and level progression still absent | CGA-03 onward |
| Region list and minimap data rules | everything | **Absent** as a document (the Chapter 1 layout exists in design decisions) | UI-I HUD-04 / 05 |
| Chat channels (guild, party) | everything | Guilds and parties are a "proposed future system" | UI-I HUD-07 (General only) |
| Quest categories (Main / Side) | `Config.Quests` | **Absent:** the implemented quest has no category | UI-I HUD-06 shows it under a neutral "Quests" heading |
| Illustrated world / minimap art | everything | **Absent** | UI-I HUD-04 uses a schematic of authoritative zone bounds |
| Shared-theme Crimson value | `UI.Theme` vs UI-I spec | **Conflict:** theme `#8B1E3F`, spec `#9B1E3F` (HUD uses the spec value). Revision 1.2 directs that the shared token is not changed in this pass | Director decision: align the shared theme or not |
| Weapon stance (draw / sheathe) runtime state | COMBAT-001 Rev 2.1 (X = draw) | **Implementer-reported in CGA-03 Checkpoint 1 (conditional L1 acceptance):** authoritative X draw / sheathe; the HUD stance indicator is live. Toggle time is a fixture | Director value for toggle time |
| System Menu Character page level / XP | System Menu vs server | **Observed discrepancy, logged as BUG-UI-002** (UI-I r2 testing): after server-granted XP the HUD and server showed level 3 while the Character page showed level 1, XP 0 / 80. Not investigated | Deferred System Menu bug backlog (issue #36) |
| WPN-001 / ARM-001 item statistics and rarity (CGA-04) | Game Design Bible, balance dataset (DRAFT), asset records | **Absent (approved).** The items are registered with no stat bonuses; rarity Common is provisional presentation. Swordsman class combat values come from COMBAT-001 as before | Director / balance values for starter equipment |
| Production audio (CGA-04 r2) | asset records, Bible | **Absent.** The audio event framework runs on placeholder bindings (engine-bundled sounds and the CGA-03 ids). Footsteps per surface, armour foley, combat, ability and environment sounds are needed | Approved production sounds (and upload authorization) |
| Animation upload for AN-LOC clips (CGA-04) | PR #112 | **Not approved.** The clips are imported and registered locally (Studio playtests only); live servers fall back to the engine default locomotion | Director upload approval |

## B. Data outside the repository

| Item | Where it is | Action needed |
|---|---|---|
| Game Balance Studio browser edits | `localStorage` key `evernight-balance-draft-v1` in whichever browser edited it | Director: export JSON and commit it to `docs/game-balance-studio/` if any edits exist |
| Monetization Studio edits | `localStorage` key `evernight-monetization-v1` | Same; prices are draft, no live products |

## C. Local-only documents (the Development team's project folder, not in GitHub)

The Studio Development sessions keep detailed records in the local project folder (`EvernightGame/`), which is **not a Git working copy**:

| Local path | Content |
|---|---|
| `Shared Context/CURRENT_BUILD_STATE.md` | Full build log (summarized here in `CURRENT_BUILD_STATE.md`) |
| `Development/Phase Reports/*` | Checkpoint reports: UI-A, UI-B/C, UI-D, Phase 3A, VB001, CGA-01, CGA-02; UI-I (registration, Checkpoint 1 r1–r3, screenshots); CGA-03 Checkpoint 1 (report, script manifest, screenshots, director playtest instructions) |
| `Development/Documentation/` | Local roadmap, `EVERNIGHT_UI_FRAMEWORK.md`, `GAMEPLAY_BACKLOG.md`, asset standards and pipeline |
| `Development/Coordination/` | Asset Team handoffs |
| `Assets/VILLAGE_BATCH_001/` | `MODULAR_CONTRACT.md`, backlog, release registry, Roblox asset IDs |
| `Assets/ARM-001_SwordsmanRecruitSet/Rev_1.0/` | ARM-001 source .blend files, textures, review renders, final icon masters, and internal reports: geometry and movement validation, texture and material, defect register, Development appearance handoff, final icon report, deliverable manifest, review packages |
| `Assets/EVN_EQUIPMENT_PRODUCTION_STANDARD.md` | Full Asset Team equipment production standard. Its director-approved rules are summarized in `design/EVN-EQP-STD-001.md` |
| `Assets/Evernight_Library/EVN_*_STANDARD.md` | Four approved permanent asset standards: artistic texturing, bake isolation, isolated visual inspection, shared-atlas baking. Registry ENV-01 to ENV-04 indexes them; text not in GitHub (EVN-STD-AI-001, DEC-05) |
| `EVERNIGHT_ASSET_STANDARDS.md` and `Development/Documentation/EVERNIGHT_ASSET_STANDARDS.md` | Technical asset standards (Phase 2.1.5), mixed approved / proposed. **Two divergent copies** (registry ENV-05, DEC-06) |

**Migration needs a director decision.** This repository is **public**. Copying these reports would publish internal build details: place and asset IDs, test evidence, screenshots. Options: make the repository private, then migrate; migrate a curated subset; or keep them local and index them here.

## D. Inconsistencies found

- The Balance Studio Overview card says "Rarity tiers (proposed): 7"; the data and the 2026-12-02 decision have 6.
- `README.md` "Current milestone: Phase 1" is out of date (the project is in Core Gameplay Alpha).
- `memory/HANDOFF.md` describes Phase 1.1 and is out of date.
- **Equipment slots.** The 2026-12-02 director decision removes gloves as an independent equipment slot, subject to reconciliation. Three places still use the old slot set:
  - `design/CORE_GAMEPLAY_SYSTEMS.md` (Batch 3) lists "gloves";
  - the CGA-02 build has a `Gloves` slot mapped to the ARM-001 Hands piece (bracers);
  - Development's icon naming check accepts `GLOVES`.
  
  **Pending Development task** (director, 2026-12-02; not an asset-production blocker): reconcile the slot list, the Hands-piece item id and its icon file name. The approved ARM-001 icon is provisionally `ARM-001_HANDS_ICON.png`. This must be resolved before that item is registered. Issue #52 covers equipment.
