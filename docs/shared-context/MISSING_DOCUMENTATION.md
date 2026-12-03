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
| Class ability specifications (per-class ability lists) | `design/`, `memory/`, app tabs (Classes, Weapons & Armor; Storyline; Balance), issues #14 / #29 | **Absent.** Classes exist only as name, weapon, role and armor weight | CGA-04 / CGA-05; UI-I HUD-08 |
| Total learnable / maximum equipped / passive / ultimate abilities | as above | **Absent.** "Slot count … remain[s] undecided" (`memory/CHARACTER_DESIGN.md`) | UI-I HUD-08 capacity |
| Class-specific resources (mana and so on) | as above | **Absent** | UI-I HUD-01 |
| Combat Design Bible (CGA-03A) | roadmap `api/issues.js` | **Scheduled, not written** | CGA-03 prototype |
| Unawakened state and Awakening mechanics | everything | **Absent.** Only constraints (no automatic awakening; Phase 7) and narrative names | UI-I HUD-01 / HUD-08 presentation |
| Status effects (types, durations, stacking) | everything | **Absent** | UI-I HUD-02 |
| Approved level cap, XP curve, quest XP | Balance Studio | **No approved values.** The build's implemented development curve is recorded in the balance dataset under `implementedDevelopmentValues` (not approved) | CGA-07. UI-I HUD-10 uses the implemented values (director decision 2026-12-02) |
| Consumable effects and cooldowns | everything | **Absent**; only scope (inventory consumption, merchants). The build has a heal effect and no cooldowns | UI-I HUD-09 (cooldown overlay is a contract only) |
| Consumable hotbar persistence | — | **Deferred by decision:** session-only for now (2026-12-02) | Later per-character persistence |
| Armor, attribute, skill, enemy, loot, economy numbers | Balance Studio | **Absent** (pending tabs) | CGA-03 onward |
| Region list and minimap data rules | everything | **Absent** as a document (the Chapter 1 layout exists in design decisions) | UI-I HUD-04 / 05 |
| Chat channels (guild, party) | everything | Guilds and parties are a "proposed future system" | UI-I HUD-07 (General only) |
| Quest categories (Main / Side) | `Config.Quests` | **Absent:** the implemented quest has no category | UI-I HUD-06 shows it under a neutral "Quests" heading |
| Illustrated world / minimap art | everything | **Absent** | UI-I HUD-04 uses a schematic of authoritative zone bounds |
| Shared-theme Crimson value | `UI.Theme` vs UI-I spec | **Conflict:** theme `#8B1E3F`, spec `#9B1E3F` (HUD uses the spec value) | Director decision: align the shared theme or not |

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
| `Development/Phase Reports/*` | Checkpoint reports: UI-A, UI-B/C, UI-D, Phase 3A, VB001, CGA-01, CGA-02; UI-I registration |
| `Development/Documentation/` | Local roadmap, `EVERNIGHT_UI_FRAMEWORK.md`, `GAMEPLAY_BACKLOG.md`, asset standards and pipeline |
| `Development/Coordination/` | Asset Team handoffs |
| `Assets/VILLAGE_BATCH_001/` | `MODULAR_CONTRACT.md`, backlog, release registry, Roblox asset IDs |
| `Assets/ARM-001_SwordsmanRecruitSet/Rev_1.0/` | ARM-001 source .blend files, textures, review renders, final icon masters, and internal reports: geometry and movement validation, texture and material, defect register, Development appearance handoff, final icon report, deliverable manifest, review packages |
| `Assets/EVN_EQUIPMENT_PRODUCTION_STANDARD.md` | Full Asset Team equipment production standard. Its director-approved rules are summarized in `design/EVN-EQP-STD-001.md` |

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
