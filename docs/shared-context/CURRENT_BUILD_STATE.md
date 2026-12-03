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

| Item | Value |
|---|---|
| Build | **EVN-UII-b01 r3** (UI-I Gameplay HUD, Checkpoint 1: Visual Revision 1.2 plus the director's mandatory layout corrections) |
| Studio version | **v204** |
| Script fingerprint | **`fac50648`** (128 scripts: r2 plus new `HUD.HudLayoutAudit`; modified `AbilityBar`, `Vitals`, `HudConfig`, `HudRoot`; server code unchanged) |
| Asset manifest | v2 `57516d18` (unchanged; no uploads) |
| Recovery checkpoint | **UI-I r2 / v200 / `1ff29908`**; r1 / v195 / `73266298`. Previous approved baseline: CGA-02 r2 / v187 / `c95115d0` |
| Status | **Submitted for director review.** Not approved |

Implementer-reported summary:
- **Reference:** director Revision 1.2 image, [`../concept-art/UI-I_REVISION_1.2_REFERENCE.webp`](../concept-art/UI-I_REVISION_1.2_REFERENCE.webp) (authoritative; supersedes the 1.0 concept where they differ).
- **Revision 1.2 (r2):** compact status block with a data-driven class-resource row (hidden until authoritative state exists); compass at the top edge; 4 ability slots (1–4) plus a gold Ultimate (R); 2 consumable slots (Z, C; X consumption removed; assignments reconciled); X weapon-stance indicator (inactive placeholder); thin XP bar; minimal aiming dot; slimmer minimap, quest tracker and chat.
- **Mandatory layout corrections (r3):**
  - The ability frame is computed from its slots: 388 × 97 at 1920 × 1080, with equal 12 px side padding and 7 / 7.5 px vertical padding.
  - The centre diamond is reduced, centred (0.00 px offset), and raised 5.1 px clear of the slots and their state rings.
  - The portrait and the information column have separate boundaries. Every info row starts 9.6 px past the portrait's rightmost rendered point, and the bar left edges are aligned.
  - A permanent spacing standard: decorative elements never touch functional ones. It is checked on rendered bounds by `HUD.HudLayoutAudit`.
- **Placeholders** (no invented values): abilities and ultimate, class resources, weapon stance, status effects, Awakening, Guild / Party tabs, consumable cooldowns. Studio-only labelled fixtures are off in the saved build.
- **Tests:**
  - Rendered-bounds audit: 80 / 80 (10 fixture states × 8 resolutions), 128 / 128 continuous resize sizes, native viewport.
  - Regression: 311 / 311.
  - Inputs: 1–4, R, Z, C pass; X is not bound.
  - Studio client: 60 FPS.
  - r2 also reported real keyboard input in Studio.
- **Not verified:** mobile / controller, real-device performance, two-client chat, kill-driven quest progress.
- Evidence: local `Development/Phase Reports/UI-I Gameplay HUD/` (reports, screenshots, comparison); not published to this public repository.

## Current development phase

Core Gameplay Alpha (gameplay-first pivot, approved 2026-12-02). Sequence (`api/issues.js`): CGA-03 shared combat (CGA-03A Combat Design Bible first), CGA-04 Swordsman, CGA-05 remaining classes, CGA-06 loot / economy, CGA-07 progression, CGA-08 enemies / bosses, CGA-09 quests / dungeons, CGA-10 multiplayer / persistence, CGA-11 Alpha QA, CGA-12 resume world production after approval. Permanent map production is paused.

## Active UI development

**Director priority correction (2026-12-02):** UI-I Gameplay HUD is the immediate priority. Studio owner: UI Development. Baseline: CGA-02 r2, v187 / `c95115d0`.
- **UI-I Gameplay HUD** (Visual Revision 1.2 reference, with the twelve director implementation decisions as amended by Revision 1.2). r1 (v195) reviewed; Checkpoint 1 Revision 1.2 (r2, v200) followed by the director's mandatory layout corrections, **submitted for director review** (EVN-UII-b01 r3 / v204 / `fac50648`). Spec: [`../ui-ux/UI-I_GAMEPLAY_HUD_SPEC.md`](../ui-ux/UI-I_GAMEPLAY_HUD_SPEC.md).

## Backlog (deferred)

- **System Menu QoL and responsive layout pass** (issue #36: QOL-UI-001–005, BUG-UI-001). Deferred by the director's priority correction; not started, and no Studio changes were made for it. It still covers the CGA-02 inventory responsive gaps (untested desktop sizes, live resizing, label truncation at ≤ 800 px). It needs a new director instruction to schedule.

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

**Detailed local record:** the Development team's full build log (`Shared Context/CURRENT_BUILD_STATE.md` in the local project folder) and the phase reports are **not yet in this repository** (see `MISSING_DOCUMENTATION.md` → Local-only documents). This file is the canonical summary.
