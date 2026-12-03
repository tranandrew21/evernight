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

**EVN-CGA03-b01 r1: CGA-03 Shared Combat Engine, Checkpoint 1 (L1 Functional), including DEV-01 #69 and CHAR-01 #73.** **Conditionally director-accepted as L1 Functional** on 2026-12-02. The implementation is not independently verified; final CGA-03 acceptance is pending. CGA-03 Checkpoint 2 (L2) is authorized for targeted follow-up and presentation.

**Asset checkpoints (Blender only; no build, Studio or manifest change):** WPN-002 Stage C is director-approved (2026-12-02); its source lock is held pending Development verification of the shield Grip, lock authorization and director decision S-1 (shield stance family). ARM-002 Guardian Recruit Set: Rev 1.0 rejected and archived; Rev 2.0 Stage A director-approved 2026-12-02; **Rev 2.0 Stage B** (production geometry, 16 meshes / 5,780 tris, not exported) preserved as the current checkpoint, not finally approved. B-02 gold trim, B-03 pauldron fit and B-11 helmet side-wrap corrections are **DEFERRED — DIRECTOR HOLD** (PR #75 comments 7368806689, 7368974774); B-01 pauldron penetration (helmet 0.237, head 0.077) **OPEN, not waived**; **Stage B.1 and Stage C on hold** pending explicit director authorization. See `memory/PROJECT_CONTEXT.md` → ARM-002 Rev 2.0 Stage B deferral.

| Item | Value |
|---|---|
| Studio version | **v216** |
| Script fingerprint | **`ffc907c0`** (138 scripts) |
| Asset manifest | v2 `57516d18` (unchanged; no uploads) |
| Recovery | v213 / `24a09be8` (internal); approved baseline v204 / `fac50648` |
| State | Development switches saved off. Not published. No live persistence |

Implementer-reported summary (not independently verified):
- **DEV-01 developer console (F8, Studio only):** Development Grounds, Character, Items, Combat and Quests sections.
  - Only registered commands, destinations, items, enemies and spawn points; no code, paths or coordinates; type, range and rate validation.
  - Character, item and quest changes need in-memory profiles. Published servers create no remote and refuse all requests.
- **CHAR-01 original clothing:** the player's original classic Shirt / Pants are stored per character and never overwritten by armour.
  - Chest armour substitutes the upper layer and legs armour the lower; unequipping restores. Previews use the same path.
  - **Missing dependency:** no approved civilian fallback or underarmour asset (covered layers show body colour).
  - Texture coverage on body regions is not visually verified.
- **Shared combat engine** (Combat Design Bible Rev 2.1):
  - server-authoritative intents with client prediction and reconciliation;
  - windup / active / recovery phases with damage only in active windows (one hit per target per strike);
  - Swordsman reference chain as engine fixture (L1–L4, heavy and branches, sprint, riposte; aerial contract disabled);
  - guard arc, parry, dodge i-frames, posture break, protection, riposte;
  - offensive actions cost zero stamina (LOCKED);
  - class-resource infrastructure (Resolve live as a labelled fixture);
  - authoritative X draw / sheathe;
  - collision-aware advances. CGA-03-D01 fixed with an exact volume (no hitbox inflation).
- **Equipment statistics applied to combat** (Chapter 9 pipeline; cached and invalidated; no stacking, forging or swap restoration). WPN-001 / ARM-001 not imported.
- **HUD:** Revision 1.2 layout preserved. Stance, class-resource and status providers live. Mage "Proposed" label removed. Crimson token unchanged.
- **Tests:**
  - regression 414 / 414, including 53 + 50 new combat tests;
  - two real Studio clients: 22 / 22 isolation, simultaneous-combat and forging checks, plus 10 / 10 respawn and disconnect checks;
  - real-client remote forging rejected;
  - real mouse / keyboard input for attacks, stance and the console.
  - The riposte-cleanup fix found in the two-client run was regression-tested solo; the prior two-client rerun was not performed; a targeted two-client rerun of the riposte-disconnect cleanup is required before final CGA-03 signoff.
- **Performance (Studio desktop):** server hit sampling 0.24 ms average / 0.62 ms max; client 60 FPS in combat.
- **Unverified:** MMB lock-on with real input, mobile / controller / real devices, live persistence, independent audit.
- **Provisional values:** every value the Bible doesn't give is tagged `PROTOTYPE_FIXTURE` in `CombatDefs` and listed for director values (`MISSING_DOCUMENTATION.md`).

**Conditional acceptance follow-ups:** (1) physical MMB lock-on targeting; (2) CHAR-01 appearance on actual R15 at partial armor and equip/unequip, with approved underarmour/fallback assets; (3) two-client disconnect riposte-cleanup retest; (4) independent audit, including server security and zero-offensive-stamina invariants. No P0/P1 accepted and no waived test marked as passed.\n\n## Current development phase

Core Gameplay Alpha (gameplay-first pivot, approved 2026-12-02). Sequence (`api/issues.js`): CGA-03 shared combat (CGA-03A Rev 2.1 approved; consolidated DEV-01 #69 and CHAR-01 #73 authorized), CGA-04 Swordsman, CGA-05 remaining classes, CGA-06 loot / economy, CGA-07 progression, CGA-08 enemies / bosses, CGA-09 quests / dungeons, CGA-10 multiplayer / persistence, CGA-11 Alpha QA, CGA-12 resume world production after approval. Permanent map production is paused.

## Active development — CGA-03

Director authorized 2026-12-02: Main Development owns Studio for the consolidated batch, from v204 / `fac50648`. **Checkpoint 1 (L1 Functional) received conditional director acceptance** as EVN-CGA03-b01 r1 / v216 / `ffc907c0`; **Checkpoint 2 (L2 Visually Complete) is authorized but has not started**. Final CGA-03 signoff requires real-input MMB targeting, real visual clothing coverage and approved fallback/underarmour, two-client riposte-disconnect retest, and independent validation; no skipped test counts as passed. No production class animation, finished equipment import, publication or live persistence.

## Active UI development

None. **UI-I Gameplay HUD Checkpoint 1 was director-approved on 2026-12-02** (EVN-UII-b01 r3 / v204 / `fac50648`). UI Development has **released Studio**. Ownership is assigned to Main Development for CGA-03 (`ACTIVE_DEVELOPMENT_LOCK.md`). No System Menu QoL or further UI development is authorized. The CGA-03 HUD combat providers (stance, class resource, status) are part of the pending Checkpoint 1.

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
- **Data label:** the Mage "Proposed" flag in `HudConfig.ClassResources` was removed in CGA-03 Checkpoint 1 (pending review).
- **Theme:** the shared `UI.Theme` Crimson `#8B1E3F` vs the HUD `#9B1E3F` awaits a director decision.

## Backlog (deferred)

- **System Menu QoL and responsive layout pass** (issue #36: QOL-UI-001–005, BUG-UI-001, BUG-UI-002). Deferred by the director's priority correction; not started, and no Studio changes were made for it. It still covers the CGA-02 inventory responsive gaps (untested desktop sizes, live resizing, label truncation at ≤ 800 px). It needs a new director instruction to schedule.
- **BUG-UI-002: Character page level / XP out of sync** (deferred System Menu bug; observed during UI-I r2 testing, 2026-12-02). After server-granted XP, the server and HUD showed level 3 while the System Menu Character page showed level 1, XP 0 / 80. Not investigated or fixed. It belongs to the deferred System Menu pass (issue #36).

## Outstanding dependencies

See [`MISSING_DOCUMENTATION.md`](MISSING_DOCUMENTATION.md). The ones blocking active work:
- Class ability implementation, ultimate state and Awakening state: designed in Combat Design Bible Rev 2.1 but not implemented; UI-I shows placeholders until CGA-04 / CGA-05 supply them. Weapon stance and class-resource runtime infrastructure are in the pending CGA-03 Checkpoint 1.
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
