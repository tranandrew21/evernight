# Current build state

**Last updated:** 2026-12-02. Roblox universe 10780128562, place 107134714408974. **The game has never been published.**

Every implementer report below is *implementer-reported*. Director acceptance is stated where it was given; independent verification is not established unless stated.

## Latest approved build

| Item | Value |
|---|---|
| Build | **EVN-UII-b01 r3** (UI-I Gameplay HUD, Checkpoint 1: Visual Revision 1.2 plus the mandatory layout corrections) |
| Studio version | **v204** |
| Script fingerprint | **`fac50648`** (128 scripts) |
| Asset manifest | v2 `57516d18` (unchanged; no uploads) |
| Recovery checkpoint | UI-I r2 / v200 / `1ff29908`; r1 / v195 / `73266298`. Previous approved baseline: CGA-02 r2 / v187 / `c95115d0` |
| Approval | **Director-approved 2026-12-02 (UI-I Checkpoint 1). Approved development baseline.** Development switches saved off. Not published |

Implementer-reported UI-I summary (approved Checkpoint 1):
- **Reference:** director Revision 1.2 image, [`../concept-art/UI-I_REVISION_1.2_REFERENCE.webp`](../concept-art/UI-I_REVISION_1.2_REFERENCE.webp), over Visual Revision 1.0 and the twelve implementation decisions as amended (spec: [`../ui-ux/UI-I_GAMEPLAY_HUD_SPEC.md`](../ui-ux/UI-I_GAMEPLAY_HUD_SPEC.md)).
- **Live:**
  - portrait, name, level, class line, health, stamina;
  - compass, minimap, region, quest tracker;
  - General chat;
  - Z / C consumables (server-authoritative use, session-only assignments);
  - thin XP bar (implemented development values, not approved balance);
  - minimal aiming dot.
- **Placeholders** (provider contracts, no invented values):
  - 4 ability slots (1–4) and the Ultimate (R);
  - class-resource row (hidden until authoritative state exists);
  - X weapon-stance indicator (inactive);
  - status effects, Awakening crest;
  - Guild / Party tabs;
  - consumable cooldowns.
- **Permanent standards** (spec amendments; apply to all future HUD work):
  - **Spacing:** decorative elements may cross only their own frame borders and never obstruct functional elements, icons, text or resource indicators. Intersections are corrected in the layout geometry, never with ZIndex. Validation uses rendered bounds; `HUD.HudLayoutAudit` runs through the Studio test hook.
  - **Responsive layout:** reference 1920 × 1080; scale clamp(min(vx / 1920, vy / 1080), 0.75, 1.5); anchored to the usable safe area. Verified at the required desktop resolutions and during continuous resizing.
- **Tests:**
  - rendered-bounds audit 80 / 80 (10 states × 8 resolutions) and a 128-size resize sweep;
  - regression 311 / 311;
  - real keyboard input in Studio (r2);
  - Studio client 60 FPS.
- **Unverified (Checkpoint 2):** see "UI-I Checkpoint 2 (outstanding)" below.

Previous approved baseline (CGA-02 r2, v187 / `c95115d0`):
- **Item systems:** server-authoritative item registry, six-tier rarity, per-character inventory (40 slots, development configuration), equipment (7 slots + 2 accessories), per-character Gold with transaction ledger.
- **Not yet applied:** equipment stats are displayed, not applied to combat (CGA-03).
- **Unverified:** live persistence, live migration, live text filtering, real devices, independent audit.

## Pending approval

No Studio build is pending.

**Asset checkpoints (Blender only; no build, Studio or manifest change):** WPN-002 Stage C is director-approved (2026-12-02); its source lock is held pending Development verification of the shield Grip, lock authorization and director decision S-1 (shield stance family). ARM-002 Guardian Recruit Set Stage A (planning proxies, no cape) submitted 2026-12-02, **pending** the director checkpoint. See `memory/PROJECT_CONTEXT.md` → WPN-002 Stage C director-approved; ARM-002 Stage A submitted.

## Current development phase

Core Gameplay Alpha (gameplay-first pivot, approved 2026-12-02). Sequence (`api/issues.js`): CGA-03 shared combat (CGA-03A Rev 2.1 approved; consolidated DEV-01 #69 and CHAR-01 #73 authorized), CGA-04 Swordsman, CGA-05 remaining classes, CGA-06 loot / economy, CGA-07 progression, CGA-08 enemies / bosses, CGA-09 quests / dungeons, CGA-10 multiplayer / persistence, CGA-11 Alpha QA, CGA-12 resume world production after approval. Permanent map production is paused.

## Active development — CGA-03

Director authorized 2026-12-02: Main Development owns Studio for the consolidated batch, starting from v204 / `fac50648`. Internal order: DEV-01 developer tools, CHAR-01 clothing compatibility, shared combat engine per COMBAT-001 Rev 2.1, equipment/HUD integration, prototype validation. Checkpoint 1 L1 Functional then Checkpoint 2 L2 Visually Complete; preserve separate approval and independent verification requirements. No production class animation, finished equipment import, publication or live persistence. No implementation evidence yet.

## Active UI development

None. **UI-I Gameplay HUD Checkpoint 1 was director-approved on 2026-12-02** (EVN-UII-b01 r3 / v204 / `fac50648`). UI Development has **released Studio**. Ownership is assigned to Main Development for CGA-03 (`ACTIVE_DEVELOPMENT_LOCK.md`). No System Menu QoL or further UI development is authorized. Combat implementation has not yet started.

## UI-I Checkpoint 2 (outstanding)

These are preserved for a future director-scheduled UI-I Checkpoint 2; none has started.
- **Verification:**
  - mobile and touch layout, controller input;
  - real-device performance and memory;
  - two-client (multiplayer) chat;
  - kill-driven quest progress;
  - live persistence of HUD state.
- **Integrations waiting on gameplay systems** (designed in Combat Design Bible Rev 2.1 where noted; not implemented):
  - class abilities and the ultimate: slot states, cooldowns, unlock levels 3 / 5 / 8 / 12 / 15 (CGA-04 / CGA-05);
  - class-resource runtime state: Fortitude, Resolve, Momentum, Arcane Energy, Focus, Grace;
  - weapon draw / sheathe stance state for the X indicator (CGA-03);
  - status effects (types, durations, stacking);
  - Awakening state and the class crest;
  - consumable effects and cooldowns;
  - per-character consumable-assignment persistence;
  - Main / Side quest categories;
  - Guild and Party chat channels.
- **Data label:** `HudConfig.ClassResources` still marks Mage as "Proposed". It is presentation data only, to update now that COM-D05-B is approved.
- **Theme:** the shared `UI.Theme` Crimson `#8B1E3F` vs the HUD `#9B1E3F` awaits a director decision.

## Backlog (deferred)

- **System Menu QoL and responsive layout pass** (issue #36: QOL-UI-001–005, BUG-UI-001, BUG-UI-002). Deferred by the director's priority correction; not started, and no Studio changes were made for it. It still covers the CGA-02 inventory responsive gaps (untested desktop sizes, live resizing, label truncation at ≤ 800 px). It needs a new director instruction to schedule.
- **BUG-UI-002: Character page level / XP out of sync** (deferred System Menu bug; observed during UI-I r2 testing, 2026-12-02). After server-granted XP, the server and HUD showed level 3 while the System Menu Character page showed level 1, XP 0 / 80. Not investigated or fixed. It belongs to the deferred System Menu pass (issue #36).

## Outstanding dependencies

See [`MISSING_DOCUMENTATION.md`](MISSING_DOCUMENTATION.md). The ones blocking active work:
- Class ability implementation, ultimate state, class-resource runtime state, weapon stance (draw / sheathe) and Awakening state: designed in Combat Design Bible Rev 2.1 but not implemented; UI-I shows placeholders until CGA-03 / CGA-04 supply them.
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
| EVN-CGA02-b01 r2 | v187 | `c95115d0` | 2026-12-02, Checkpoint 1 |
| EVN-UII-b01 r3 (UI-I Gameplay HUD) | v204 | `fac50648` | 2026-12-02, Checkpoint 1 |

**Detailed local record:** the Development team's full build log (`Shared Context/CURRENT_BUILD_STATE.md` in the local project folder) and the phase reports are **not yet in this repository** (see `MISSING_DOCUMENTATION.md` → Local-only documents). This file is the canonical summary.
