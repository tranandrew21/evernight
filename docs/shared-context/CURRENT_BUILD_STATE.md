# Current build state

**Last updated:** 2026-12-02. Roblox universe 10780128562, place 107134714408974. **The game has never been published.**

Every implementer report below is *implementer-reported*. Director acceptance is stated where it was given; independent verification is not established unless stated.

## Latest approved build

| Item | Value |
|---|---|
| Build | **EVN-CGA02-b01 r2** (CGA-02 item, inventory and equipment systems, r2 refinement) |
| Studio version | **v187** |
| Script fingerprint | **`c95115d0`** (110 scripts) |
| Asset manifest | v2 `57516d18` |
| Recovery checkpoint | CGA-02 r1 / v182 / `751cb088`. Previous approved baseline: CGA-01 r2 / v170 / `548938b0` |
| Approval | Director-approved 2026-12-02 (Checkpoint 1, Development Complete). **UI development baseline.** Unverified: live persistence, live migration of player records, live text filtering, the full desktop resolution set (2560 × 1600, 3440 × 1440, 3840 × 2160, continuous resizing), real devices, independent audit |

Implementer-reported CGA-02 r2 summary:
- **Item systems:** server-authoritative item registry, six-tier rarity, per-character inventory (40 slots, development configuration), equipment (7 slots + 2 accessories), per-character Gold with transaction ledger.
- **UI:** Character and Inventory tabs (8-column responsive grid, fixed action footer); gameplay HUD hidden while the System Menu is open.
- **Icons:** production icons uploaded for WPN-000 and WPN-001 (WPN-001 not registered or grantable until the Swordsman package is approved); the 24 temporary test icons were not uploaded.
- **Not yet approved values:** equipment stats are displayed but not applied to combat (deferred to CGA-03); the Studio-only test items carry placeholder values that are not approved.
- **Regression:** 95/95, 47/47, 71/71, 38/38, 26/26, 34/34.
- **Validation:** two-player Studio validation reported; persistence evidence is simulated (in-memory).

## Pending approval

None.

## Current development phase

Core Gameplay Alpha (gameplay-first pivot, approved 2026-12-02). Sequence (`api/issues.js`): CGA-03 shared combat (CGA-03A design complete in Command Center; verify remaining source details before implementation), CGA-04 Swordsman, CGA-05 remaining classes, CGA-06 loot / economy, CGA-07 progression, CGA-08 enemies / bosses, CGA-09 quests / dungeons, CGA-10 multiplayer / persistence, CGA-11 Alpha QA, CGA-12 resume world production after approval. Permanent map production is paused.

## Active UI development

**Director priority correction (2026-12-02):** UI-I Gameplay HUD is the immediate priority. Studio owner: UI Development. Baseline: CGA-02 r2, v187 / `c95115d0`.
- **UI-I Gameplay HUD** (Visual Revision 1.0 with the twelve director implementation decisions). Checkpoint 1 **in progress**. Spec: [`../ui-ux/UI-I_GAMEPLAY_HUD_SPEC.md`](../ui-ux/UI-I_GAMEPLAY_HUD_SPEC.md).

## Backlog (deferred)

- **System Menu QoL and responsive layout pass** (issue #36: QOL-UI-001–005, BUG-UI-001). Deferred by the director's priority correction; not started, and no Studio changes were made for it. It still covers the CGA-02 inventory responsive gaps (untested desktop sizes, live resizing, label truncation at ≤ 800 px). It needs a new director instruction to schedule.

## Outstanding dependencies

See [`MISSING_DOCUMENTATION.md`](MISSING_DOCUMENTATION.md). The ones blocking active work:
- Combat Bible Rev 2.0 records five starter classes, four active skills plus ultimate, and class resources. Reconcile earlier HUD decisions; full ability contracts, runtime systems and Awakening mechanics remain pending.
- Status effect types recorded; exact rules and runtime integration remain pending.
- XP curve and level cap implemented as development values, not approved final balance (CGA-07).
- Consumable baselines recorded but provisional; Z/C versus prior Z/X/C HUD conflict requires reconciliation.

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

**Detailed local record:** the Development team's full build log (`Shared Context/CURRENT_BUILD_STATE.md` in the local project folder) and the phase reports are **not yet in this repository** (see `MISSING_DOCUMENTATION.md` → Local-only documents). This file is the canonical summary.
