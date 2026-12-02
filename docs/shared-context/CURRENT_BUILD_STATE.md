# Current build state

**Last updated:** 2026-12-02. Roblox universe 10780128562, place 107134714408974. **The game has never been published.**

Every implementer report below is *implementer-reported*. Director acceptance is stated where it was given; independent verification is not established unless stated.

## Latest approved build

| Item | Value |
|---|---|
| Build | **EVN-CGA01-b01 r2** (CGA-01 Development Grounds and standardized R15) |
| Studio version | **v170** |
| Script fingerprint | **`548938b0`** (97 scripts) |
| Asset manifest | v2 `57516d18` |
| Recovery checkpoint | CGA-01 r1 / v165 / `98b55758` |
| Approval | Director-approved 2026-12-02 (`memory/PROJECT_CONTEXT.md` → CGA-01 acceptance). Independent audit, live persistence and filtering, real devices: unverified |

## Pending approval

| Item | Value |
|---|---|
| Build | **EVN-CGA02-b01 r2** (CGA-02 item, inventory and equipment systems, r2 refinement) |
| Studio version | **v187** |
| Script fingerprint | **`c95115d0`** (110 scripts) |
| Recovery checkpoint | CGA-02 r1 / v182 / `751cb088` |
| Status | **Submitted for final director approval.** Not a baseline yet. CGA-03 not started |

## Current development phase

Core Gameplay Alpha (gameplay-first pivot, approved 2026-12-02). Sequence (`api/issues.js`): CGA-03 shared combat (CGA-03A Combat Design Bible first), CGA-04 Swordsman, CGA-05 remaining classes, CGA-06 loot / economy, CGA-07 progression, CGA-08 enemies / bosses, CGA-09 quests / dungeons, CGA-10 multiplayer / persistence, CGA-11 Alpha QA, CGA-12 resume world production after approval. Permanent map production is paused.

## Registered, not started

UI queue, director-approved 2026-12-02. These are two separately reviewable checkpoints, each with a recovery save, regression tests and screenshots. Both start only after CGA-02 r2 approval and a recorded Studio ownership transfer:
1. **System Menu QoL and responsive layout pass** (issue #36: QOL-UI-001–005, BUG-UI-001).
2. **UI-I Gameplay HUD** (Visual Revision 1.0 with the director implementation decisions). Spec: [`../ui-ux/UI-I_GAMEPLAY_HUD_SPEC.md`](../ui-ux/UI-I_GAMEPLAY_HUD_SPEC.md).

## Outstanding dependencies

See [`MISSING_DOCUMENTATION.md`](MISSING_DOCUMENTATION.md). The ones blocking active work:
- Class abilities, hotbar capacity, class resources, Awakening state: block UI-I HUD-08 and CGA-04.
- Status effects: block UI-I HUD-02.
- XP curve and level cap: progression (CGA-07).
- Consumable effects and cooldowns: UI-I HUD-09.

## Approved checkpoint history

| Build | Studio | Fingerprint | Approved |
|---|---|---|---|
| EVN-2.2.2-b03 (UI-A) | v125 | `f6647e50` | 2026-12-01, L1 Functional |
| EVN-2.2.2-b04 r3 (UI-B/C) | v136 | `f8a0f8e8` | 2026-12-01, L1 Functional |
| EVN-2.2.2-b05 (UI-D System Menu) | v143 | `1d1fa9a8` | 2026-12-02, L1 Functional |
| EVN-3A-b01 (Phase 3A persistence) | v146 | `f58d6c18` | 2026-12-02, L1 Functional |
| EVN-3A-b01 r2 (name format) | v148 | `364359c8` | 2026-12-02, L1 Functional |
| EVN-VB001-b01 r2 (Village Batch 001) | v157 | `6a088f78` | 2026-12-02 |
| EVN-CGA01-b01 r2 | v170 | `548938b0` | 2026-12-02 |

**Detailed local record:** the Development team's full build log (`Shared Context/CURRENT_BUILD_STATE.md` in the local project folder) and the phase reports are **not yet in this repository** (see `MISSING_DOCUMENTATION.md` → Local-only documents). This file is the canonical summary.
