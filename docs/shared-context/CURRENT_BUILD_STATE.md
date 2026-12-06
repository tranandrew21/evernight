# Current build state

**Last updated:** 2026-12-03. Roblox universe 10780128562, place 107134714408974. **The game has never been published.**

Every implementer report below is *implementer-reported*. Director acceptance is stated where it was given; independent verification is not established unless stated.


## Director clarification — rounded R15 head (2026-12-03)
The Director confirms the character head changed from blocky to rounded. The rounded classic R15 head is the authoritative target for future asset fitting, not the obsolete blocky head proxy. This is a geometry change as well as the previously reported CGA-03B face/hair correction (r3 v267, fingerprint 43aead40). Development reports unchanged head dimensions, attachments, wrap cage, body proportions, joints and animation contracts; exact rounded mesh and Blender parity are not independently verified. Development must supply the current authoritative head/rig reference to Asset and Animation Production, with revision identification and fit evidence. Revalidate ARM-001 and ARM-002 helmets on non-destructive copies; use the rounded reference for ARM-003–006 hoods, masks and helmets. Hold new headwear fitting until reference synchronization; no automatic remodelling, source unlock, Guardian hold release, Studio edits or export authorized. Preserve prior checkpoints and record fit defects separately. CGA-03B r3 acceptance is separately recorded in PROJECT_CONTEXT and merged PR #96.

## Director decision — UI development hold (2026-12-03)

The director accepted **EVN-UID2-b01 r3 / v296 / `9d5eba38`** as the **working System Menu development baseline** and paused further UI development to prioritize core gameplay. This is **not** UI-D Rev 2.0 Checkpoint 1 and **not** Production Ready.

| Item | Value |
|---|---|
| Latest saved Studio build | **v296** (Team Create save), EVN-UID2-b01 r3 |
| Script fingerprint | **`9d5eba38`** (147 scripts; 149 authored source containers) |
| Asset manifest | Local `UID-R2-ASSETS-r3` (asset IDs kept local, not in this public repository). No uploads in r3's final pass; floor-circle and aura artwork removed from the interface but kept registered |
| Recovery points | r2 v285 / `a5018bb0`; r1 v273 / `3cc51772`; CGA-03B r3 v267 / `43aead40` (director-accepted) |
| State | Development switches saved off. Not published |
| Studio | **Released by UI Development to Main Development** (see `ACTIVE_DEVELOPMENT_LOCK.md`) |

All implemented UI functionality, artwork, animations, source and recovery checkpoints are preserved. The approved gameplay HUD baseline (UI-I Checkpoint 1, below) is unchanged.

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

**EVN-UID2-b01 r3: UI-D Rev 2.0 arcane visual refinement + proportion & arcane effect refinement** (System Menu framework + Character page; issue #100). Submitted for director visual review on 2026-12-03, then **director-accepted the same day as the working System Menu development baseline under the UI development hold** (see the decision above). **Not Checkpoint 1; not Production Ready.** Implementer-reported, not independently verified.

| Item | Value |
|---|---|
| Studio version | **v296** |
| Script fingerprint | **`9d5eba38`** (147 scripts; no new scripts) |
| Assets | No new uploads in this pass. The director's floor-circle and aura artwork are removed from the interface (procedural replacements) but stay registered for possible future use. Asset IDs are in the local manifest, not in this public repository |
| Recovery | r2 v285 / `a5018bb0`; r1 v273 / `3cc51772` |
| State | Development switches saved off. Not published |

Implementer-reported summary:
- **Proportions:** the shell is 66 × 80 % of the viewport (was 72 × 76 %). Space is reallocated, not shrunk: Character Overview columns 29 / 40 / 31 %, with text and navigation sizes unchanged.
- **Outer frame:** the director's section-frame artwork, nine-sliced at the panels' SliceScale, so lines and ornamental corners match. The old strokes, corner ornaments, corner circles and animated bars are removed.
- **Orbiting border energy:** one small luminous head with a fading trail travels clockwise along the frame's traced outer line, corners included, at constant speed (10 s per orbit). It fades out before the SYSTEM crest and the close button.
- **Procedural summoning system:**
  - the rear rune ring and a new perspective floor circle are built from one rune specification (lines, 24 marks, small diamonds);
  - they share spin and one travelling illumination (measured 0.000° apart);
  - soft spiralling sparks, motes and a feet glow replace the vertical light streaks;
  - there is no static PNG and no large diamond.
- **Preview:** about 10 % smaller (camera distance only). Feet sit on the floor-circle centre and the body is centred in the rear ring. The camera stays constant through equip / unequip and rotation. The missing model in the earlier baseline screenshot was a temporary Studio render failure, not a preview defect.
- **Close button:** +25 %, anchored to the frame interior.
- **Fixes:** Detailed Stats is no longer clipped. Sub-tab widths now follow the shell on resize; before, shrinking the window after opening Inventory overflowed into the close button.
- **Tests:**
  - layout audit 168 / 168 in two orders (24 sub-pages × 7 resolutions), 41-step resize sweep, full orbit laps at three resolutions;
  - reduced motion is static and resumes live; open/close × 10 with 0 leftovers; 60 FPS;
  - regression 478 / 480. The two failures are known: ItemSystemLiveTests P3 (order-dependent) and C2-07b (#86 residual).
- **Not verified:** physical controller, mobile and real devices. The remaining pages are not redesigned.
- **Evidence:** local `Development/Phase Reports/UI-D Rev 2.0 Arcane Manifestation/`; not published to this public repository.

Superseded by r3, kept for the record:

**EVN-UID2-b01 r2: UI-D Rev 2.0 consolidated visual correction + navigation & summoning circle refinement** (System Menu framework + Character page; issue #100). **Submitted for director visual review on 2026-12-03. Not approved; not Checkpoint 1.** Implementer-reported, not independently verified.

| Item | Value |
|---|---|
| Studio version | **v285** |
| Script fingerprint | **`a5018bb0`** (147 scripts; no new scripts) |
| Assets | Director-supplied artwork imported under the director's controlled-import authorization: section frame, arcane background, aura, navigation bar, summoning circle. Validated (real alpha, no baked background), palette-corrected onto the approved tokens where needed, registered in `UI.Theme.Assets.SystemMenu`. Asset IDs are recorded in the local asset manifest, not in this public repository |
| Recovery | r1 v273 / `3cc51772`; CGA-03B r3 v267 / `43aead40` |
| State | Development switches saved off. Not published |

Implementer-reported summary:
- **Navigation bar:** director artwork as the container for the six sigils.
  - It is drawn in five pieces (end caps and centre ornament uniform; only the plain runs stretch), so its 825 × 142 size has no distortion.
  - Diamonds +35 %, icons +46 %, labels at the original size. Equal spacing; only the selected sigil glows.
  - The sigils sit inside the bar's inner field, clear of the frame and corner ornaments.
- **Footer:** the old separator and floating diamond were replaced by a thin arcane divider. Divider clearance is 17.5 px at 1920 × 1080 (minimum 16). The navigation area is reserved on every page.
- **Character page:**
  - transparent section frames from the director artwork, with no panel backgrounds or centre diamonds;
  - the director summoning circle replaces the procedural floor ring. It is static, anchored at the feet and centred;
  - separate animated layers: circle illumination, feet light, rising streaks, motes, rune highlights. These sit beside the rear rune ring and aura, with no ViewportFrame particles;
  - crest diamonds anchored (0.00 px);
  - the animated outer border uses overlays only.
- **Preview scaling fixed:** framing comes from body dimensions only. Camera distance and FOV stay constant through equip and unequip; rotation leaves the circle and camera unchanged.
- **Reduced motion:** static at once, and resumes live when turned off. Animation stops when the menu closes.
- **Tests:**
  - rendered-bounds audit 168 / 168 (24 sub-pages × 7 resolutions) and a 41-step resize sweep;
  - open/close × 10 with 0 leftovers; 60 FPS in Studio;
  - regression 479 / 480 in one combined run. The single order-dependent failure (ItemSystemLiveTests P3) passes 47 / 47 alone.
- **Out of scope / not verified:** the remaining pages are not redesigned (Inventory text is small at 1280 × 720, pre-existing). Physical controller, mobile and real devices are not verified.
- **Evidence:** local `Development/Phase Reports/UI-D Rev 2.0 Arcane Manifestation/` (report, screenshots, animation recording); not published to this public repository.

Superseded by r2, kept for the record:

**EVN-UID2-b01 r1: UI-D Rev 2.0 Arcane Manifestation, initial visual review** (shared System Menu framework + Character page; issue #100). **Submitted for director visual review. Not Checkpoint 1.** Implementer-reported, not independently verified.

| Item | Value |
|---|---|
| Studio version | **v273** |
| Script fingerprint | **`3cc51772`** (147 scripts: 3 new: `SystemMenu.ArcaneStyle`, `SystemMenu.MenuAudit`, `Pages.DetailedStatsPage`) |
| Asset manifest | v2 `57516d18` (unchanged; no uploads: the UIA PNG files were not received) |
| Recovery | v267 / `43aead40` (CGA-03B r3, director-accepted) |
| State | Development switches saved off. Not published |

Implementer-reported summary:
- **Shell:** centred, 72 % × 76 % of the viewport (grows instead of shrinking text below a minimum size). Arcane frame with corner ornaments. **SYSTEM crest centred within 0.00 px** at every size (director amendment). No logo. No CanvasGroup (a blur source at fractional scale).
- **Navigation:** six diamond sigils (Character, Inventory, Map, Quests, Social, Settings); only the selected one glows. Sub-pages per category; every UI-D v1 page is relocated (the Inventory, Map, Quests, Social and Settings content is unchanged until framework approval).
- **Character page:**
  - CHARACTER information (live data; "No class" until earned);
  - live projection with rune ring, summoning circle, rising particles and pulse (reduced motion respected);
  - EQUIPMENT: nine slots around a silhouette (Ring I / Ring II labels; D9 positions provisional);
  - Detailed Stats sub-page.
- **Fixes:** BUG-UI-002 (level and XP now read the HUD's live source). Text clipping is replaced by truncation in shared rows.
- **Tests:**
  - rendered-bounds audit 168 / 168 (24 sub-pages × 7 resolutions) and a 53-size resize sweep;
  - real-key input (Tab, Backspace, P; 0.00 studs of movement while open);
  - reduced motion;
  - leak test (10 cycles, 0 leftovers);
  - 60 FPS in Studio;
  - regression 480 / 481, matching the Main Development baseline (the one failure is the known #86 residual C2-07b).
- **Visual differences** from the concept come from missing assets (UIA-001 to UIA-014), Roblox limitations (no particles or bloom in ViewportFrames; fonts) and documented implementation choices (spec §9, D1–D15).
- **Not verified:** physical controller, mobile, real devices.
- **Evidence:** local `Development/Phase Reports/UI-D Rev 2.0 Arcane Manifestation/` (report, 9 screenshot sets, concept comparison); not published to this public repository.

**CGA-03B r3** (v267 / `43aead40`) was director-accepted on 2026-12-03; see `memory/PROJECT_CONTEXT.md`.

Earlier pending records:

**EVN-CGA03B-b01 r3: CGA-03B Character Creation & Selection (target L2 Visually Complete).** **Submitted for final director acceptance (2026-12-03). Pending.** Implementer-reported, not independently verified. Built on the conditionally accepted CGA-03 CP2 baseline v239 / `7d0a1c70`. r2 (v264 / `6d6f6ab0`) was conditionally director-accepted for continued development; r3 is the authorized face cleanup on it. r1 (v259 / `87738318`) is superseded.

| Item | Value |
|---|---|
| Studio version | **v267** |
| Script fingerprint | **`43aead40`** (144 scripts) |
| Asset manifest | v2 `57516d18` (unchanged; the curated hair library sits outside the manifest; no uploads) |
| Recovery | v264 (r2); v259 (r1); v243 (identical scripts to v239 / `7d0a1c70`) |
| State | Development switches saved off; entry flow on (`PlayerEntryEnabled`). Not published. No live persistence (session / mock only) |

Implementer-reported summary:
- **Flow:** the approved title screen and main menu are reused. Title → Main Menu → Character Selection → Character Creation (when the account has none) → World Entry. Built from the approved UI framework in the existing panel layout; no redesign.
- **Creator (simplified, CC-D01 revised):**
  - pages Name / Body (type A / B, 8 skin tones) / Hair (13 styles, 4 colours) / Face (default only);
  - interactive drag-to-rotate 3D preview;
  - server-validated names (format, duplicates, text filter).
- **No class at creation** (binding director correction, `memory/PROJECT_CONTEXT.md`):
  - the server rejects a class in the create request, and new characters start classless (`unassigned` in combat, no class resource);
  - existing characters keep their classes;
  - a one-time, server-only class-grant hook is in place for the future Chapter 1 quest. The quest is **not** implemented.
- **Curated free Roblox Marketplace hair** (delegated curation): 45 Roblox-created, free variants across 12 styles, plus None; layered accessories fitted to the rig's wrap cages (r2). **Faces (r3):** the engine default face only. The seven earlier Marketplace faces were off-sale Roblox classic faces with unverified licensing; no verified compatible alternative exists (Roblox no longer sells classic faces), so the director's default-face fallback applies. Retired face indices are reserved; stored values are repaired to the default.
- **r2 appearance correction** (director-requested investigation; director approved F1, 2026-12-03):
  - *Investigation result:* the player's avatar was not the cause. Only the classic shirt and pants ids are read, and no HumanoidDescription is applied at runtime.
  - *Root causes:*
    - the rig builder's blank description gave the engine's default **dynamic head**, whose painted face doubled every selected face;
    - r1 mounted the layered hairs rigidly, which put them inside the torso (invisible in play).
  - *Fix:* the standardized head is now the engine's classic R15 head mesh (same part size, attachments, joint and wrap cage; no painted texture or FaceControls; the non-forkable head-asset warning is gone), and the hair masters were restored as layered accessories.
  - *Unchanged:* body, joints, mount attachments, armour and animation contracts.
- **Clothing (CHAR-01):** original classic shirt and pants captured at creation and shown in previews and in the world. Default clothing is a fallback only. Incompatible accessories and body packages are not applied.
- **Saved-location restore:** the last valid standing position is restored on spawn (bounds, walkable ground and core-clearance checks); otherwise the normal spawn is used.
- **Session-only profiles:** when saving is unavailable, selection explains it and disables create / enter. A Studio-only development route remains.
- **Tests (r3):** **480 / 481** (character-creation suite 30 / 30, including the rig head contract and the default-face whitelist); the one failure is the intermittent #86 test C2-07b (#86 stays open in the combat backlog). r2: 479 / 480; r1: 478 / 478. Existing tests were updated for the classless rule (justified in the local report). The #86 residual failed in r3 and is intermittent; #86 stays open. Two-client suites not run (multiplayer deferred).
- **Performance (Studio client, simulated):** preview update 0.17 ms median.
- **Visual evidence:** re-shot with 3D rendering active in r2: creator, selection, world entry and helmet hair modes.
- **Limitations:** production helmet fit checks are deferred to CGA-04 (director, r3). There is no in-game route back to character selection in the approved UI. No approved Chapter 1 class-acquisition quest contract exists. Classless combat values are prototype fixtures.
- **Deferred by director:** cinematic creation, class preview animations, multiplayer validation, production equipment (CGA-04).

**EVN-CGA03-b02 r1: CGA-03 Shared Combat Engine, Checkpoint 2 (L2).** Conditionally director-accepted for development; not full L2 or final CGA-03 acceptance. Implementer-reported, not independently verified.

| Item | Value |
|---|---|
| Studio version | **v239** |
| Script fingerprint | **`7d0a1c70`** (141 scripts) |
| Asset manifest | v2 `57516d18` (unchanged; no uploads) |
| Recovery | v218 (identical scripts to CP1 v216 / `ffc907c0`) |
| State | Development switches saved off. Not published. No live persistence |

Implementer-reported summary:
- **#86 dodge rolls over enemies.**
  - Root causes: the dodge's collision probe excluded enemies, and the roll pose swept the rig through the floor (about 1.1-stud pop, also over enemies).
  - Fix: a body probe (always obstructs, shortens the roll), a dead stop, and a pose-only lift. I-frames unchanged.
  - Real input: the roll now stops about 3 studs short of a stationary enemy, with no rise (before: it ended inside the body).
  - **Open residual:** a charging Thornwolf can lift the stopped player 3–5 studs about 0.4 s after a shortened roll. Root cause not isolated; kept as a failing test.
- **#88 weaponless attacks.**
  - Root cause: presentation. The client only refused "Sheathed", and scheduled slash VFX, trail and audio survived rejection.
  - The server already rejected these requests. Its gap: a mid-swing unequip still dealt damage, now cancelled.
  - Real input: sheathed and unequipped clicks show no animation, VFX, trail or request.
- **#89 repeated overhead swing.** Mechanical and visual.
  - Mechanical: the riposte was chosen whenever any enemy offered one (out of reach or the wrong target) and was not consumed on a whiff.
  - Visual: client chain prediction never reset after a pause (a stray L4 overhead, then a snap back).
  - Fix: target-bound, single-use riposte; client chain reset; client riposte prediction.
  - Real input through a break: exactly one riposte, then a normal combo, with 0 corrections. The overhead animation was not replaced.
- **CHAR-01.**
  - A CP1 defect is fixed: armour kept showing the original layer while reporting it covered.
  - Default civilian fallback slot added (preservation contract unchanged).
  - Draft templates are with Asset Production. **Assets not approved or uploaded; covered layers still show body colour (not visually complete).**
- **Responsiveness and presentation (Ch12).**
  - Localized pose-only hitstop on the attacker's own confirmed hits.
  - Camera shake on confirmed hits only, reduced and globally scalable.
  - Reduced effects for other players' hits; riposte confirmation.
  - Timing contracts unchanged; offence costs 0 stamina. New values tagged `PROTOTYPE_FIXTURE`.
- **Tests:** 450 / 451. The 414 baseline is intact, and two new suites add 37 tests. The one failure is the visible #86 residual.
- **Production mode:** DEV-01 and the new Studio-only test bridge stay Studio-only.
- **Performance (Studio desktop):** 60 FPS in combat; server hit sampling 0.15 ms average.
- **Deferred by director (2026-12-02):** all two-client validation, until multiplayer functionality is implemented. This includes the riposte-disconnect retest and the three defects with two clients.

**EVN-CGA03-b01 r1: CGA-03 Shared Combat Engine, Checkpoint 1 (L1 Functional), including DEV-01 #69 and CHAR-01 #73.** **Conditionally director-accepted as L1 Functional** (2026-12-02); superseded as the working baseline by CP2 above. v216 / `ffc907c0` (138 scripts); recovery v213 / `24a09be8`. Full implementer summary: `memory/PROJECT_CONTEXT.md` → "CGA-03 Checkpoint 1 submitted for director review (2026-12-02)" (condensed here by EVN-STD-AI-001 to remove duplication; nothing removed from the record).

**Conditional acceptance follow-ups:** (1) physical MMB lock-on targeting; (2) CHAR-01 appearance on actual R15 at partial armor and equip/unequip, with approved underarmour/fallback assets; (3) two-client disconnect riposte-cleanup retest; (4) independent audit, including server security and zero-offensive-stamina invariants. No P0/P1 accepted and no waived test marked as passed.

## Current development phase

Core Gameplay Alpha (gameplay-first pivot, approved 2026-12-02). Sequence (`api/issues.js`): CGA-03 shared combat (CGA-03A Rev 2.1 approved; consolidated DEV-01 #69 and CHAR-01 #73 authorized), CGA-04 Swordsman, CGA-05 remaining classes, CGA-06 loot / economy, CGA-07 progression, CGA-08 enemies / bosses, CGA-09 quests / dungeons, CGA-10 multiplayer / persistence, CGA-11 Alpha QA, CGA-12 resume world production after approval. Permanent map production is paused.

## Active development — CGA-03B

Director authorized CGA-03B Character Creation & Selection (2026-12-02) on the CP2 baseline v239 / `7d0a1c70`, with the amendment (reuse title and menu) and the binding class correction (2026-12-03). **Submitted for director review** as EVN-CGA03B-b01 r1 / v259 / `87738318`, then corrected as r2 / v264 / `6d6f6ab0` after the director-requested appearance investigation (conditionally accepted for continued development), then **r3 / v267 / `43aead40`** (face cleanup), submitted for final director acceptance (see "Pending approval"). Main Development holds Studio; no further edits until the director decides.

## CGA-03 (conditionally accepted; open gates)

Director authorized 2026-12-02: Main Development owns Studio for the consolidated batch, from v204 / `fac50648`. **Checkpoint 1 (L1 Functional) received conditional director acceptance** as EVN-CGA03-b01 r1 / v216 / `ffc907c0`; **Checkpoint 2 (L2) was submitted for director review on 2026-12-02** as EVN-CGA03-b02 r1 / v239 / `7d0a1c70` (see "Pending approval"); director conditionally accepted the working checkpoint; no further Studio edits authorized. Final CGA-03 signoff requires real-input MMB targeting, real visual clothing coverage and approved fallback/underarmour, two-client riposte-disconnect retest (deferred by director instruction until multiplayer functionality is implemented), resolution of the #86 moving-enemy residual, and independent validation; no skipped test counts as passed. No production class animation, finished equipment import, publication or live persistence.

## UI development (on hold)

**UI-D Rev 2.0: Arcane Manifestation** (System Menu redesign; issue #100). The director authorized the initial implementation on 2026-12-03, subject to Studio ownership and the lock. **On hold since 2026-12-03** (director decision above): r3 is the working baseline and Studio is released to Main Development.
- **Status:** Studio transferred to UI Development on 2026-12-03. Initial visual review r1 (v273 / `3cc51772`) superseded. Consolidated visual correction r2 (v285 / `a5018bb0`) superseded. **Arcane visual refinement + proportion & arcane effect refinement submitted** (EVN-UID2-b01 r3 / v296 / `9d5eba38`; see Pending approval). Director-accepted as the working baseline; further UI development paused. No UI assignment is active.
- **Specification and plan:** [`../ui-ux/UI-D_REV2_ARCANE_MANIFESTATION.md`](../ui-ux/UI-D_REV2_ARCANE_MANIFESTATION.md).
- **First milestone:** initial visual review of the shared framework plus the Character page. This is not Checkpoint 1.
- **Open before implementation:**
  - the individual UIA PNG files;
  - director confirmation of the equipment-position mapping (D9);
  - confirmation that the concept art may be published;
  - upload authorization for textures.
- **Approved baseline:** UI-I Gameplay HUD Checkpoint 1 is unchanged (EVN-UII-b01 r3 / v204 / `fac50648`).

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

- **System Menu QoL and responsive layout pass** (issue #36: QOL-UI-001–005, BUG-UI-001, BUG-UI-002). **Folded into UI-D Rev 2.0 (#100):** QOL-UI-001 to 003, BUG-UI-001 and BUG-UI-002 are in the first milestone; QOL-UI-004 and 005 are in later Rev 2.0 phases. #83 (minimap) is tracked separately. Deferred by the director's priority correction; not started, and no Studio changes were made for it. It still covers the CGA-02 inventory responsive gaps (untested desktop sizes, live resizing, label truncation at ≤ 800 px). It needs a new director instruction to schedule.
- **BUG-UI-002: Character page level / XP out of sync** (deferred System Menu bug; observed during UI-I r2 testing, 2026-12-02). After server-granted XP, the server and HUD showed level 3 while the System Menu Character page showed level 1, XP 0 / 80. Not investigated or fixed. It belongs to the deferred System Menu pass (issue #36).

- **UI-D Rev 2.0 (on hold, #100).** Deferred UI-D Rev 2.0 work (preserved for resumption; each item needs a new director instruction):
  - **Remaining page redesigns:** Inventory (seven sub-pages; QOL-UI-004 sidebar and button sizing, QOL-UI-005 grid icon and slot sizes), Map (including the mouse-wheel camera-zoom bug), Quests, Social, Settings. These currently show the UI-D v1 content inside the Rev 2.0 framework.
  - **Aesthetic refinements:** any further frame, orbit, summoning-system, typography or animation polish; the D9 equipment-slot positions (still provisional); possible reuse of the registered but unused floor-circle and aura artwork.
  - **Mobile and device development:** touch layout, controller navigation, real-device performance and memory, phone and tablet aspect ratios.
  - **Outstanding defects and validation:**
    - Inventory text renders at 8.25 px at 1280 × 720 (pre-existing; fixed only with the Inventory redesign);
    - the Character list scrolls at 1280 × 720 (Gold below the fold; scrolling by design, to revisit with the page pass);
    - physical controller, mobile and real-device validation not done;
    - independent verification of r3 not established;
    - remaining #36 items not folded into the first milestone (UI-B title-screen subtitle);
    - known test residuals outside UI: ItemSystemLiveTests P3 (order-dependent; passes alone) and CombatCP2Tests C2-07b (#86).
  - **Resume point:** open Studio only after the lock records a transfer to UI Development; verify fingerprint `9d5eba38` (or a later recorded baseline) first; local evidence and the asset manifest (UID-R2-ASSETS-r3) are in the local project folder `Development/Phase Reports/UI-D Rev 2.0 Arcane Manifestation/` and `Assets/UI/SystemMenu_R2/`.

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

## Director CP2 disposition
Director conditionally accepted CP2 as working development baseline v239 / 7d0a1c70 (141 scripts); not full L2 or final CGA-03 acceptance. #86 residual C2-07b remains failing; #88/#89 corrections accepted for development, independent verification pending; #69 F8 and MMB basic functionality director verified; #73 assets pending. Two-client tests deferred until CGA-10 multiplayer. All five issues remain open. No new Studio assignment authorized.

## Cross-team status reconciliation (2026-12-03)
CGA-03B r3 v267 / 43aead40 is the accepted gameplay handoff baseline. UI Development holds Studio; PR #104 reports initial visual review v273 / 3cc51772, pending acceptance. Main Development CGA-04 waits for transfer. See ROADMAP_STATUS.json for scoped approvals, open PRs, dependencies and deferred work. Historical latest approved HUD entry above is UI-specific, not the latest gameplay handoff. No Studio edits authorized by reconciliation.

## Map 1 planning (2026-12-03)
GBX-01 accepted as a documentation audit (main `8305e906`). GBX-02 layout decisions approved (`design/MAP1_WORLD_SPEC.md`); technical preflight complete (read-only). GBX-03 Stage A r2 accepted as the functional Blender greybox baseline, subject to downstream validation gates (GBX3-A1–A7; `design/MAP1_GBX03_STAGE_A.md`). GBX-04 plan decided (G4-D01–D07). Stage 4A (Blender and data only) accepted 2026-12-03 as the functional Blender and gameplay-marker data baseline (r3: SQ02b C4A-14, E3 option B, CHEST1 option 2c; `design/MAP1_GBX04_STAGE_4A.md`). Stage 4B r1 (export-ready marker, NPC, quest-hook and encounter data) accepted 2026-12-04 as the export-ready data baseline; MAP1-EXPORT-1.0 approved as the 4C input schema (`design/MAP1_GBX04_STAGE_4B.md`). Stage 4C (D01–D04 approved, D05 conditional staging copy; world spec §2g) **paused** 2026-12-04 by the director's Blender-first priority change (world spec §2h); tooling, data, checkpoints and evidence preserved; no Studio instance was accessed. **Blender-first environment production:** the complete Chapter 1 environment is built in Blender from the accepted 4A r3 master before Studio integration; director decided a custom Blender-built world (world spec §2i: DOM/ARC assets not used, libraries preserved); plan r2 (original building and Gothic strategies, regions E01–E13, M0 foundations, M1 first-building proof of quality) **accepted** 2026-12-04 and M0 authorized (world spec §2j); **ENV-M0 accepted** 2026-12-04 (world spec §2k; `design/MAP1_ENV_M0.md`): component library, collection hierarchy, Map 1 material set, R15/armoured clearance tests, regression kit, R-LIB audit and review rig; standards approved (cottage 30k tris, 12k per mesh, interior doorway ≥ 5 × 9, swept armoured clearance mandatory). **C1 infirmary design r2 submitted** 2026-12-04 for review (paired full-opening doors, enlarged 47.2 stud² workroom, plastered interior plinth; clearances, sightlines, camera, budget and regression all pass); **C1 r2.1 submitted** 2026-12-04 (world spec §2l: visual corrections, full hip roof, W4 removed, approved-material instances, R-LIB v2; regression all pass); **C1 r2.2 accepted** 2026-12-04 (world spec §2m: non-enterable, exterior healer station, interior archived; interiors only where gameplay or narrative needs them); placing C1 in the master and adding the healer NPC need director decisions; **Bellwyn Inn M1 r1 accepted** 2026-12-04 as submitted (world spec §2n–§2o: built in the master from the concept sheet, two accessible floors, seven guest rooms, about 43.8k tris against an approved 45k inn budget, regression all pass, greybox hidden in place, accepted master checkpointed; HD02 prop left unresolved); **Chapter 1 class progression revised** 2026-12-04 (world spec §2p: the Aether Assessment becomes a practical class trial at the practice range under Aldren; register with Seren, try Swordsman, Ranger and Mage, select, then Garrick issues permanent equipment; no assessment chamber; marker IDs kept, assignments proposed pending director; quest mechanics not implemented; the trial-class state is new, unauthorized engineering); **Hunter Association M1 r1 accepted** 2026-12-04 as submitted (world spec §2q–§2r: built in the master from the concept sheet, ground floor accessible, upper floor decorative, no assessment chamber, about 32.0k tris against an approved 35k budget, overhangs, west doorway, interior and clearances accepted, Lantern Tower greybox at a provisional relocated position, accepted master checkpointed; banner fabric gap open); **next building: Garrick's Blacksmith**: concept-art brief (§2s); **M1 r1 accepted** 2026-12-04 with two corrections applied (world spec §2t–§2u: exterior-only building, covered outdoor forge, fieldstone platform edges, roof cut around the chimney, about 10.3k triangles, all regression checks pass, accepted master checkpointed locally); **Merchant Stall and Watchtower M1 r1 accepted** 2026-12-04 as submitted (world spec §2v–§2w: built in the master from the concept sheets; Tavin and the merchant quest volumes clear, customer approach open, about 6.2k triangles; watchtower with an inaccessible interior and no stairs at the provisional Lantern Tower position, about 7.0k triangles; existing materials only; all regression checks pass; accepted master checkpointed locally). **COT-001 Hearthwood Cottage M1 r1.1 accepted** 2026-12-04 (world spec §2x–§2y, r1.1 z-fighting correction: one reusable master cottage, about 5.5k triangles, instanced on residential plots C2–C7 at 6.0k–6.9k with removable props; existing materials only; all validation and regression checks pass; accepted master checkpointed locally). **Old Ward Gate M2 r1 accepted** 2026-12-04 as submitted (world spec §2z–§2aa: gatehouse arch, gallery bridge, two jettied towers and ruined shored walls from the concept sheet; separate gate leaves on hinge pivots, open by default, no animation; about 14.7k triangles, below the proposed 18k–25k; existing materials only; passage clear; all validation and regression checks pass; accepted master checkpointed locally); **Finn's house** uses the COT-001 cottage on C3 (world spec §2ab, no new geometry); **C1 infirmary r2.2 integrated** in the master as accepted 2026-12-04 (world spec §2ac: geometry identical to the accepted study, about 14.3k triangles, greybox hidden in place, all regression checks pass, checkpointed locally; healer NPC still needs a director decision); **Unfading Flame monument r2 accepted** 2026-12-04 as submitted (world spec §2ad–§2af; accepted master checkpointed locally; r1 approved then revised to four stairs with two lanterns each, 8 newel lanterns, about 8.5k triangles: three-tier octagonal platform, pedestal, emblem pillar, curved iron supports, brazier with a flame attachment for later Studio VFX; separate reusable lantern, banner and planter props; about 6.4k triangles; inside the square reservation, clear of MQ02 and HD01; all regression checks pass); **Lumen's Rest environment dressing r1 accepted** 2026-12-04 as submitted (world spec §2ag–§2ah: ground surfacing, street furniture, props, vegetation, gathering tree and practice-range dressing in the master; about 35.3k triangles, instanced; all regression and clearance checks pass; accepted master checkpointed locally; D1–D7 open); **Lumen's Rest complete texturing pass r1.1 accepted** 2026-12-04 (world spec §2ai–§2aj: approved materials kept, 19 new seamless environment texture sets with normal and roughness maps, shared terrain blend shader with natural transitions, no placeholders left, materials 72 to 45, regression passes, checkpointed locally; D1–D7 open; r1.1 corrects infirmary plaster/timber z-fighting, §2ai.1; accepted master checkpointed locally); **Whisperwood Forest WF-01 vegetation and natural-asset library r1 submitted** 2026-12-04 (world spec §2ak: 37 original assets with LODs, three new atlas materials, separate rule-placed test scene, Whisperwood greybox unchanged, regression passes, checkpointed locally; D1–D7 open); **WF-01 r2 accepted** 2026-12-05 as submitted 2026-12-04 at the director's direction to reuse the Lumen's Rest assets (world spec §2al: the Lumen's Rest tree, bush, shrub, grass and flower kit meshes are linked, not copied; the r1 trees and ground cover are superseded and hidden; r1 deadwood and rocks are retextured with Lumen's Rest materials; separate test scene about 72k triangles; regression passes; accepted checkpoint saved locally, world spec §2am; large-scale forest placement awaits director direction); **Whisperwood forest placement WF-02 W-A (Lower Whisperwood) r1 accepted** 2026-12-05 (world spec §2an: about 5,640 instances of the accepted library, about 480 trees; footprints clear of routes, encounter discs, the E1 clearing and markers; placeholder canopy hidden in place; regression passes; checkpointed locally); **WF-02 W-B to W-F r1 accepted** 2026-12-05 (whole forest placement accepted, world spec §2ap); **WF-03 Great Oak landmark r1.1 accepted** 2026-12-05 (world spec §2ar; r1.1 connects the limbs to the trunk geometrically); **WF-05 Collapsed Lookout r1 submitted** 2026-12-05 for visual approval (world spec §2au: extracted W-D ruin plan kept; tower shell not climbable; collapsed lookout platform and roof, arch wall, leaning gallery, terrace with stair stump; HD04 court and approach clear; approved materials, original geometry; about 52k LOD0 triangles with dressing, LOD1/LOD2, 26 collision boxes; regression passes; checkpointed locally); **WF-04 environmental dressing r1.2 accepted** 2026-12-05 (world spec §2at; r1.1 connects the log bridge to the terrain and puts the gate on the base ground; r1.2 extends the stone road over the Lumen's Rest dirt trail) (world spec §2as: Great Oak clearing, ravine and crossing approaches, Old Ward Gate transition, canopy-edge softening, ring and log-bridge textures; about 4,100 library instances, no new geometry or materials; MQ08 space and regression pass; checkpointed locally) (world spec §2aq: ancient oak in the Lumen's Rest tree style, about 56 studs tall; shared root, limb and crown meshes; about 7.5k / 3.0k / 0.5k triangles; simplified collision; MQ08 clearances and regression pass; placeholder hidden in place; checkpointed locally) (world spec §2ao: the rest of the forest placed with the same rules, keeping clear of ruins, bridges and the Great Oak glade; whole forest about 16,000 instances and 1,300 trees; placeholders hidden in place; ravine and V-G strip not placed; checkpointed locally). No Studio, Roblox import/export or build change; the build state above is unchanged. Permanent-world production, Studio lock and export gates remain binding.
