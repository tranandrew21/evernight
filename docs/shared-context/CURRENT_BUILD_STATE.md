# Current build state

**Last updated:** 2026-12-03. Roblox universe 10780128562, place 107134714408974. **The game has never been published.**

Every implementer report below is *implementer-reported*. Director acceptance is stated where it was given; independent verification is not established unless stated.


## Director clarification — rounded R15 head (2026-12-03)
The Director confirms the character head changed from blocky to rounded. The rounded classic R15 head is the authoritative target for future asset fitting, not the obsolete blocky head proxy. This is a geometry change as well as the previously reported CGA-03B face/hair correction (r3 v267, fingerprint 43aead40). Development reports unchanged head dimensions, attachments, wrap cage, body proportions, joints and animation contracts; exact rounded mesh and Blender parity are not independently verified. Development must supply the current authoritative head/rig reference to Asset and Animation Production, with revision identification and fit evidence. Revalidate ARM-001 and ARM-002 helmets on non-destructive copies; use the rounded reference for ARM-003–006 hoods, masks and helmets. Hold new headwear fitting until reference synchronization; no automatic remodelling, source unlock, Guardian hold release, Studio edits or export authorized. Preserve prior checkpoints and record fit defects separately. CGA-03B r3 acceptance is separately recorded in PROJECT_CONTEXT and merged PR #96.

## ARM-001 Rev 1.5: rounded-head helmet and three-slot manifest (2026-12-03, Director-approved)

**Director decision (2026-12-03):**
- **Rev 1.5 is approved,** including the silhouette change: brow band 0.38 higher, taller cheek guards, lower dome tier about 0.12 higher.
- **The three-slot grouping (Helmet / Chest / Legs) supersedes the Hands / Gloves retention amendment (2026-12-02, #52).**
  - The bracers belong to the Chest slot.
  - The glove look stays a body texture.
  - There is no separate Gloves or Hands equipment slot.

Rev 1.4 stays locked as the blocky-head checkpoint. Export, the UV clean-up pass, final icons, upload, Studio work and integration still need separate authorization.


**Scope:** Asset Production revalidated the ARM-001 helmet on the EVN-RIG-R15-r2 rounded head, on a non-destructive copy.

- Rev 1.4 on the rounded head was loose at the sides, corners and rear, and its brow covered the eyes.
- Rev 1.5 is a **helmet-only** revision:
  - liner refitted with at least 0.020 clearance to the r2 head and the live head.mesh;
  - jaw taper;
  - face opening raised by 0.38 at the Director's direction, so the eyes and mouth are fully visible from the front, three-quarter, above and below views.
- Size and budget: 1,174 triangles; the set is 5,502 of 6,000.
- Unchanged: transform, mount and metadata (EVN-EQP-ATT-r2; `EVN_HairMode = Hide` remains mandatory).
- Rounded head only: it does not fit the blocky r1 cube head.

**Validation:**
- Core poses (T-pose, neutral, idle, combat stance, walk, jog, sprint) are identical to Rev 1.4.
- Head nod and turn-plus-nod contacts with the chest plates are up to 0.024 deeper. They are deferred to production animation alongside the existing head-nod limit.
- The UVs are unchanged, but texel density varies on the stretched brow walls and the compressed dome tier. A UV clean-up pass is required before export.

**Three-slot manifest (proposed):**
- Helmet: 1 mesh.
- Chest: 18 meshes (chest, pauldrons, bracers; the glove look stays a body texture).
- Legs: 14 meshes (legs and boots).
- Every mesh stays independent on its own body part.
- Three EVN-ICON-r1 icon previews.
- The Stage D five-item package is archived as a checkpoint and stays locked in place.
- Reconciliation with the Hands / Gloves retention amendment (#52) is open.

**Integrity and status:**
- Approved Rev 1.4 sources and every locked file are unchanged (hash-verified).
- Implementer-reported; not independently verified.
- No export, upload, Studio edit or gameplay integration.
- **UV clean-up and three-slot export (authorized and completed 2026-12-03; implementer-reported):**
  - Helmet re-unwrapped at the set density into unused atlas space. Only its texels were rebaked, into a Rev 1.5 copy of the atlas; the locked masters are untouched.
  - Texel-density outliers: 226 → 1. Palette and PBR in range.
  - Three FBX files (Helmet / Chest / Legs; 33 meshes, 5,502 tris) with 1024 maps. Reimport is exact.
  - The 32 unchanged meshes are identical to the locked Stage D export.
  - Locked files unchanged.
  - Exported for Director review. Not uploaded, imported or registered.
- **Final three-slot icons (authorized, completed and Director-approved 2026-12-03):**
  - Helmet, Chest and Legs icons to the existing icon standard, rendered from the approved models on the Rev 1.5 atlas, mannequin-supported; the helmet sits on the rounded head.
  - Highlight clipping is within the range the Director accepted for the earlier five icons. Locked files and the approved Rev 1.5 sources are unchanged.
  - Director-approved as delivered, in the Rev 1.5 package. Not uploaded or registered.
- **Final package verification and CGA-04 handoff (2026-12-03; implementer-reported): PASS with findings. Complete package and handoff Director-approved 2026-12-03.**
  - Checked from the delivered files:
    - the three FBX files reimport identical to the approved sources (33 meshes, 5,502 tris);
    - mounts, sizes, maps, icons and package hashes are consistent;
    - locked files are unchanged;
    - WPN-001 is unchanged in its approved package.
  - Helmet on the rounded head: clearance at the approved minimum, eyes and mouth fully visible, hair-hide metadata present, core poses unchanged.
  - Findings:
    - extreme overhead arm raises press the lower-arm pieces into the cheek guards more than recorded at submission. Deferred to production animation with the head-nod items; no geometry change.
    - The live rig still reports r1; Development reconciles it during Studio integration.
  - A consolidated Development handoff is prepared. The outdated icon line in the approved manifest is superseded by a status addendum, not edited.
  - **Asset-ready, not integrated.** Nothing imported, uploaded or registered; each step needs separate authorization. Registration stays blocked on #52.

- **Rev 1.6 belt coverage correction (2026-12-03; implementer-reported): Director-approved 2026-12-03.** The Director then directed a Rev 1.6 helmet refit: the helmet is still too large and does not hug the rounded head, with visible gaps at the front.
  - Defect: the belt covered only the front and back of the lower torso. It stopped short of the torso corners and had no side completion, so the sides read as gambeson in game. It originates in the Blender model.
  - Correction, in a separate Rev 1.6 working copy:
    - the belt is corner-wrapped to the torso contact planes, with no new triangles; buckle, thickness, material, colour and UVs unchanged;
    - a Chest-owned leather belt band is added to the lower-torso body appearance, completing the sides.
    That gives continuous 360° coverage. Physical side geometry is not possible: the arms rest on those faces.
  - Validation: rest and core poses clean; no joint bridging; triangle budgets unchanged. A few existing hand-to-torso contacts in torso-twist and extreme test animations deepen slightly; deferred to production animation.
  - Set-wide wraparound audit: no other encircling component is uncovered. Two small corner gaps (boot inner face, tunic corners), already completed by body textures, are reported and not modified.
  - Rev 1.5 sources, the approved package and all locked files are unchanged. The helmet is untouched; its fit issue stays open.
  - New permanent standard: encircling components need continuous 360° coverage (EVN-EQP-STD-001).
  - **Stopped before final export, icon updates and Studio integration.** In game, the side band needs Development's body-appearance implementation.
- **Rev 1.6 rounded helmet (2026-12-03; implementer-reported): Director-approved 2026-12-03,** including the visor height, the straight skirt and the deferral of the small head-motion contacts. Export, the Helmet icon re-render and Studio integration still need authorization.
  - Defect: Rev 1.5 moved only the helmet liner onto the rounded head. The outer shell, brow band and cheek guards kept their cube-head size: gaps up to about 0.34 at the corners and 0.29 at the front, crown about 0.45 above the head.
  - A warp of the existing helmet was tried and rejected (its square-topped topology cannot follow the rounded head). On Director direction the helmet is rebuilt as a rounded shell on the rounded head profile, in the Rev 1.6 working copy.
  - Result: even gap of about 0.03 all round; visor lowered (Director direction); straight skirt that does not hug the jaw (Director direction); 1,096 triangles (set 5,424 / 6,000); eyes and mouth fully visible; manifold, no self-intersections.
  - Re-textured with the approved Rev 1.5 pipeline into Rev 1.6 copies of the atlas; every other island unchanged.
  - Validation: rest and core poses clean (the Rev 1.5 pauldron and strap contacts are gone). A few small head-tilt / look-up contacts with the chest plates, plus the existing overhead-arm extremes, are deferred to production animation.
  - Hair hiding stays mandatory. Rev 1.5 sources, the approved package and all locked files are unchanged.
  - **Stopped for Director review** before final export, the Helmet icon re-render, package revision and Studio integration.
- **Stage D Rev 1.6 three-slot package (2026-12-03; implementer-reported): Director-approved 2026-12-03,** together with the re-rendered Helmet icon. It supersedes the Rev 1.5 package, which is kept as an archived checkpoint.
  - Helmet icon re-rendered with the unchanged icon standard (the setup reproduces the approved Rev 1.5 icon). Chest and Legs icons kept: the belt change alters 0.07 % of the Chest icon's pixels.
  - Three FBX files, 33 MeshParts, 5,424 / 6,000 triangles. Reimport is exact. Legs identical to Rev 1.5; Chest identical except the belt; helmet replaced. Mount positions unchanged.
  - Texture maps differ from Rev 1.5 only inside the new helmet's atlas area.
  - **Final verification and CGA-04 handoff revision (2026-12-03; implementer-reported): Director-approved 2026-12-03.** ARM-001 Rev 1.6 is asset-ready, not integrated.
    - Result: PASS with findings. The delivered files reproduce the approved sources exactly, and the helmet clearance and face visibility hold on both heads.
    - The pose suite on the delivered helmet matches the source; core poses have no helmet contact; the weapon-to-helmet contact in the Swordsman diagonal improves.
    - Findings carried as deferred: overhead arm extremes and small head-motion contacts (D-R16-06), and the live rig version (r1).
    - The revised handoff adds the two replaced MeshParts, the Rev 1.6 texture maps, and the Chest-owned lower-torso belt band, which Development must implement for the 360° belt in game.
    - Import, upload and registration are not authorized.
## Director decision — UI development hold (2026-12-03)
- **ARM-001 Rev 2.1 Valorbound starting-armour package, 2026-12-04. Director-approved 2026-12-04 ("Approve Rev 2.1"): the Rev 2.1 package and its CGA-04 handoff are approved; the Rev 2.1 package is now the current ARM-001 package and the approved replacement for the Rev 1.6 starting armour, superseding Rev 2.0 (kept as an archived checkpoint).** The Director asked for a belt that truly wraps 360°, the blue under-armour as body textures, and all checks plus a handoff so the Valorbound set can replace the Rev 1.6 starting armour. The work ran in a copy of the approved Rev 2.0 file, so the Rev 2.0 package stays frozen.
  - **Closed belt (implementer-reported):** one continuous leather loop around the lower torso replaces the front-and-back belt (set 5,216 triangles). As directed, it passes about 0.02 into the resting arms, like the accepted side plates.
  - **Body textures:** Shirt and Pants templates carry the navy under-layer, inner-arc completions, leather hands and soles, and the hip panels. Development must verify placement in Studio.
  - **Validation (implementer-reported):** the atlas was re-baked at the same density, and all texture checks pass. The full QA pose sweep has now run on the final set, closing the open sweep finding. Large-motion contacts are recorded for production animation.
  - **Package and handoff:** a three-slot package (15 MeshParts) with body templates, icons and manifest. Reimport is identical; every protected and approved set is unchanged. A CGA-04 handoff is prepared for replacing the starting armour.
  - No Studio import, upload, registration or integration.
- **ARM-001 Rev 2.0 Valorbound set: Stage C (materials) and Stage D (export) for the Helmet, Chestplate and Greaves, 2026-12-04. Director-approved 2026-12-04 ("Approve Rev 2.0"); the Rev 2.0 package is now the current ARM-001 package, superseding Rev 1.6 (kept as an archived checkpoint).** Authorized by the Director ("continue all stages now for all gear"). The work ran in a new Rev 2.0 working file, a copy of the approved Rev 1.9 file, so the Rev 1.7–1.9 files stay frozen and the geometry is unchanged.
  - **Stage C (implementer-reported):**
    - one shared 1024 SurfaceAppearance atlas at 85 px/stud, baked from a procedural Valorbound material;
    - uniform texel density, no overlapping texels, bake margin under half the island gap;
    - palette within ΔE 0.9 of the approved colours; roughness and metalness in range for at least 99 % of texels.
  - **Body appearance:** delivered as a per-body-part specification in the package manifest, for Development to implement. It covers the navy under-layer, the inner-arc completions of straps, bracers and greaves, the torso side completions, and the concept's hip panels (navy with a gold border on the outer thigh).
  - **Stage D (implementer-reported):** a three-slot package (Helmet / Chest / Legs):
    - 15 MeshParts, 5,136 triangles (limit 6,000; largest 1,036);
    - FBX with mount empties under the unchanged attachment convention, the 1024 maps, three icons, a manifest and hashes;
    - the reimport of every FBX is identical; the package file check passes;
    - every protected and approved set is unchanged, including the current Rev 1.6 package.
  - **Open:** the full QA pose sweep was not run, per Director instruction (D-R18-04 / D-R19-02); one marginal knee angle remains (D-R19-01).
  - Next: a CGA-04 handoff revision for the Valorbound package (not yet written). No Studio, import, upload, registration or integration.
- **ARM-001 Rev 1.9 Valorbound Greaves: Stage B (geometry) Director-approved 2026-12-04 ("Approve both"; decisions G1–G8 stand as applied); Stage C not authorized.** A Director-directed Legs redesign from a concept sheet, built from scratch (the concept is kept locally). The Director authorized Stage B directly after Stage A.
  - **Build (implementer-reported):** one Legs item that includes the boots; 6 MeshParts, 1,400 triangles (target at most 1,800). Per leg: a thigh guard (outer plate and 360° strap), a greave (with knee strap, pointed knee cop, calf strap and buckle) and a boot.
  - **Rules:** no inner-thigh armour or hanging cloth. The inner arcs are Legs-owned appearance, and the concept's hip panels are planned as Stage C appearance.
  - **Validation (implementer-reported):** geometry clean; nothing inside any body at rest. Rigid knee, ankle and hip flexion are body-level, except one marginal knee angle (D-R19-01). The full pose sweep was not run, per Director instruction (D-R19-02).
  - **Set:** Valorbound Helmet 1,036 + Chestplate 2,700 + Greaves 1,400 = 5,136 triangles (limit 6,000).
  - **Preservation:** every protected and approved baseline is unchanged. The current Legs item stays approved and current. No Studio, upload or integration.
- **ARM-001 Rev 1.8 Valorbound Chestplate: Stage A and Stage B (geometry) Director-approved 2026-12-04; Stage C not yet authorized.** Stage B was approved at 2,596 triangles (over the 2,200 target) after two rounds of Director feedback: emblem, top straps, plate definition, curving in to the neck.
  - **After approval (Director-directed, 2026-12-04):**
    - the older armour was removed from the chest working file, keeping the Valorbound Helmet;
    - real side plates were added, joined to the front and back plates on all sides (2,700 triangles). Their overlap with the arms at rest was accepted (D-R18-05). The side plates were Director-approved 2026-12-04 ("Approve both").
  - **Pose validation:** the full pose sweep was not re-run on the final geometry, per Director instruction (D-R18-04).
- **ARM-001 Rev 1.8 Valorbound Chestplate, Stage A record (Director-approved 2026-12-04).** A Director-directed Chest redesign from a concept sheet, built from scratch (the concept is kept locally).
  - **Director decisions:**
    - a separate revision, Rev 1.8 (not Rev 1.7);
    - **every plate follows the 360° encircling standard**: geometry wraps to the corners; the remaining arc is completed in the component's own material; a per-face coverage audit gates export;
    - everything else as recommended: collar at or below 4.47, upper-arm bands as pauldron mounts, new glove and sleeve appearance, the helmet palette plus navy and slate with gold extended, "Valorbound Chestplate", pauldrons at least 0.02 from the helmet in T-pose.
  - **In scope:** breastplate, backplate, pauldrons, bracers, belt; glove and undersuit appearance.
  - **Excluded:** waist cloth and tabards (the sheet's tassets are excluded by the directive).
  - **Planned:** about 2,000 triangles (target 2,200).
  - **Preservation:** the approved helmet Stage B is hash-baselined; the current Chest item stays approved and current.
  - **Decisions that were requested (C1–C9), now decided as above:**
    - revision placement;
    - the 360° belt as geometry plus a Chest-owned side band, because the arms rest flush against the torso;
    - plate sides as body appearance;
    - a low collar at or below about 4.47, to keep the helmet's head-motion clearance;
    - upper-arm bands as pauldron mounts;
    - new glove and sleeve appearance;
    - the palette, with gold extended to the chest;
    - the name;
    - pauldrons inside the strict T-pose envelope.
  - No modelling, Studio, upload or integration.
- **ARM-001 Rev 1.7 Valorbound Helmet: Stage A Director-approved 2026-12-04; Stage B geometry Director-approved as is 2026-12-04.** The concept differences are kept; D-R17-01 / D-R17-02 are deferred to production animation; Stage C (materials) is not yet authorized.
  - **Stage A decisions** (all as recommended):
    - D1 hybrid crown;
    - D2 rim 4.50 with a flare of at most 0.06;
    - D3 gold;
    - D4 "Valorbound Helmet" as the display name; the id stays ARM-001_HELMET;
    - D5 regions in one atlas;
    - D6 the concept's steel;
    - D7 about 1,000 triangles.
  - **Stage B results:**
    - 1,036 triangles; manifold; 0 self-intersections;
    - clearance 0.031 (r2 head) and 0.029 (live head); eyes and mouth 100 % visible in five views;
    - core poses clean; head motion equal to Rev 1.6 or better (look-up +0.005);
    - set total 5,364 triangles.
  - **Deferred (Director):** D-R17-01 (overhead arms vs fins and band) and D-R17-02.
  - No UVs, materials, export, Studio, upload or integration.
- **Stage A record (2026-12-04):** A Director-directed helmet redesign from a concept sheet (the concept is kept locally, not in this public repository).
  - Separate revision; Rev 1.6 and its package stay approved and current, hash-baselined.
  - The runtime is reported to use Rev 1.5 (CGA-04 r1, conditionally accepted).
  - Findings that need Director decisions:
    - only about 0.26 studs between the eye top and the head top, against about 0.6 for the concept's brow band and dome (recommended: front, sides and back hug the head; only the crown is lifted);
    - the chest pieces reach z 4.45–4.49 around the neck, so the rear neck guard stays at or above 4.50 with a limited flare;
    - gold vs the set's silver trim on a Common item;
    - the "Valorbound" name;
    - material regions in one atlas;
    - the steel tone;
    - about 1,000 triangles (cap 1,200).
  - No modelling, Studio, upload or integration.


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

## Environment development — NEX-001 Nexus (Stage B01 Revision 2 accepted; Revision 3 and B02 detail pass d1 in review)

**NEX-001 Stage B01: Central Plaza and Aetherian Axis architecture. The director required revision of r1; Revision 2 accepted by the director on 2026-12-03 as the B01 architecture baseline (PR #108, not merged).** Stage A Revision 4 is the director-approved greybox baseline. NEX-D01–D10 are approved. The work is in Blender only, under the director's B01-only GOV-04 exception. It is not exported to Roblox, and Studio is unchanged.

- **Records:** [`design/NEXUS_NEX-001.md`](../../design/NEXUS_NEX-001.md) section 8; [`design/NEXUS_DESIGN_GATES.md`](../../design/NEXUS_DESIGN_GATES.md); [`design/NEXUS_DESIGN_BIBLE.md`](../../design/NEXUS_DESIGN_BIBLE.md).
- **References:** NEX-C01 original unrecoverable; the director-approved replacement is [`docs/concept-art/NEX-C01_Aetherian_Axis.png`](../../docs/concept-art/NEX-C01_Aetherian_Axis.png). NEX-C02 Central Plaza approved.
- **B01 scope built:** plaza paving and inlays, ceremonial platform, four-tier pedestal ornament, four stairs, buttresses, energy well, faceted suspended crystal, floating finial, three detailed orbital rings, visual-only beam, arcades, obelisks, lanterns and plaza-side entrance framing. District layouts unchanged.
- **Revision 2 (section 8.6):** integrated Gothic buttresses replace the pavilions; 8 stair-head lanterns; well braziers removed; continuous tier facades, parapets and cheek walls; seamless stairs; blind arcades; profiled gold; well as a recessed ring mechanism; profiled rings; elongated crystal. Blender continuity audit: 0 floating parts, 0 z-fighting, 0 stair holes, 0 wall gaps.
- **Locked dimensions:** all 11 verified from the geometry (plaza 200, platform 110, pedestal 85 × 20, Axis 180, crystal 60, outer ring 200, well 18, stairs 16 × 4, rings 3).
- **Validation (Blender only):** 4,642 path samples, same 18 Convergence Gate obstructions as r4; no overhead clearance under 7; 1,065 of 1,065 void edges protected; 31 of 38 sightlines; step-free network unchanged. Blender camera-probe blocks 17 (r1 25, r4 49). All 49 r4 samples remain mandatory Roblox integration tests.
- **Performance:** plaza and Axis about 148,800 triangles (r1 128,200) against the provisional 180,000 allocation.
- **Distortion correction (Revision 3, in review; section 8.8):**
  - **Root cause:** the widespread z-fighting the director reported came from stacked solids that left hidden faces 0.02–0.3 behind visible surfaces, amplified by the default 0.01 viewport near clip.
  - **Fix:** layers integrated by exact boolean union; the buried-surface scan's B01 hits fell from about 193,000 to 0; continuity audit clean; validation unchanged.
  - **Open:** triangle count about 265,000 against the provisional 180,000 (director decision). Not accepted.
- **Revision 3 submitted (2026-12-03; section 8.9):**
  - **Changes:** radial placement (pylons r 101, obelisks r 130, lanterns r 98.5, 8.535° spacing); merged inlays; layered Gothic arcades; unified obelisks.
  - **Staircases:** district approach stairs classified as Stage A placeholders for the district packages.
  - **Audit:** craftsmanship audit and buried-surface scan clean.
  - **Triangles:** 248,937 after chord reductions, about 69,000 over the provisional 180,000 (director decision).
  - **Radial alignment correction (added):**
    - **Audit:** a plaza-wide audit from the plaza centre covering all eight entrances.
    - **Fixes:** entrance-mouth ticks replaced by frame lines parallel to each avenue's centreline; octagram strips clipped at the runners; overlapping stars removed.
    - **Result:** placements exact; 248,621 triangles.
  - **Status:** not accepted.
- **Stage B02 Portal Sanctuary r1 submitted (2026-12-03, Workstream B; `design/NEXUS_NEX-001.md` section 9):**
  - **Authorization:** the parallel production directive extended the GOV-04 exception to the Portal Sanctuary architecture only. Reference NEX-C03 ([`docs/concept-art/NEX-C03_Portal_Sanctuary.png`](../../docs/concept-art/NEX-C03_Portal_Sanctuary.png)).
  - **Layout:** director decision "forecourt sanctuary" (Stage A forecourt zone; Gate stays at r 318 in the rear chamber; rear door onto the Stage A rear stairs). All Stage A pathways preserved; final detailing of shared paths stays with B04.
  - **Build:** open nested-arch entrance with step-free ramps; single-level nave; vault; front and rear towers; ceremonial platform; Gate as separate components with an energy-surface proxy; modular kit; collision proxies. Separate working file, nothing integrated.
  - **Validation (Blender only):** buried-surface scan B02 = 0; mesh checks clean; mirror-exact; 22 / 22 route targets (step-free to the Gate platform, aisles, ambulatory and both dormant portals); 37,572 triangles against the D07 guide of about 100,000.
  - **Status:** **rejected by the director (2026-12-04)**; preserved as a rejected development checkpoint.
- **Stage B02 Revision 2 simplified massing submitted (2026-12-04; `design/NEXUS_NEX-001.md` sections 9.7 and 9.8):**
  - **Authority:** NEX-C03 governs the sanctuary's appearance, silhouette and proportions; Stage A governs placement and circulation. Stage A placeholder heights are no longer mandatory.
  - **Massing:** broad symmetrical front (W 149), matching the concept's front proportions within 2 %:
    - straight gable over three nested pointed arches;
    - two integrated primary towers;
    - lower arcade wings with turrets;
    - layered pitched roofs;
    - 3-bay single-level nave; rear exit kept. Rear towers removed.
  - **Proposed Stage A changes (director approval required):** Gate ring about 57 → 24 (NEX-C03 interior proportion); dormant portals (±54, 288) → (±67, 295) into the wing halls.
  - **Validation (Blender only):** 26 / 26 route targets; mesh checks clean; mirror-exact.
  - **Decisions requested:** depth (concept implies about twice the 66–68 available), Gate size, portal position, plinth height, silhouette approval.
  - **Status:** not accepted; no detailing. Followed the same day by the full-footprint revision directive.
- **Stage B02 Revision 2 full-footprint revision submitted (2026-12-04; `design/NEXUS_NEX-001.md` section 9.9):**
  - **Massing:** facade moved forward to y 226; depth 110.4 (depth/width 0.80, concept about 0.8); width 137.2 (92 % of the concept, limited by the platform wedge at the bridge line). Full-height front block (gable 84, spires 85) with a long arcaded body (ridge 64; decision D1); 3-bay nave with a chancel arch; rear corner turrets; closed rear gable with the great window.
  - **Circulation:** wings are enclosed pedestrian walkways only (22 clear, bridge doors 18), carrying a straight step-free GLD–CLS route through the narthex. Dormant portals stay at Stage A positions in side portal courts. Gate ring 24 moved to y 313 for a 22.5 bypass. Rear stairs removed under director chat authorisation; a parapet closes the opening.
  - **Validation (Blender only):** 36 / 36 route targets step-free; no reachable cell beyond the platform edge; headroom at least 7; mesh checks clean; mirror-exact; 7,274 triangles.
  - **Decisions requested:** profile, narthex cross route, terraces L1/R1 removal, portal positions, Gate, rear-stair removal and promenade dependency, fast-travel node, width, silhouette approval.
  - **Status:** not accepted; no detailing.
- **Stage B02 Revision 2 conditional massing approval and g1 refinement (2026-12-04; `design/NEXUS_NEX-001.md` section 9.10):**
  - **Director:** conditional massing approval D1–D9 on PR #108 (not final); interior corrections directive rejected the f1 ceiling and Gate monuments.
  - **g1:** Gothic quadripartite ribbed vault (transverse apex 60.5, six bays, ribs on shafts with gold capitals); purpose-built Gate aedicule (stepped, layered, tapered monuments with recessed panels and violet crystals, clasping the ring; mounting screen with niche screening the rear window); coped rear gable for the D1 transition; envelope, footprint, wings, single level and circulation unchanged.
  - **Validation (Blender only):** 42 / 42 route targets; mesh clean; mirror-exact; 41,022 triangles. Fast travel (0, 214) fits (provisional).
  - **D6 audit:** no connection or step-free connection lost; no reserved expansion access dependent; detour +836 studs (about 60 s) from the Portal to the promenade behind it. Options D6-A (corner-court descents) / D6-B (accept). **D6 gate open.**
  - **Status:** not accepted; no detailing.
- **Stage B02 g1 accepted with corrections; g2 submitted (2026-12-04; `design/NEXUS_NEX-001.md` section 9.11):**
  - **Corrections:** wings shortened 2.0 per side so the outer turrets clear the platform parapet (width 137.2 → 133.2; 0 overlaps); wing roofs continue as cross gables fused with the nave roof; rear parapet rebuilt symmetrical (15 mirrored bays) in place of the g1 infill; L-junction eaves and one wrapping cornice at the aisle/wing corner (director request).
  - **Validation (Blender only):** 42 / 42 route targets; mesh clean; mirror-exact; 41,190 triangles. D6 re-run unchanged. **Director confirmed D6-B (D6 gate closed) and the revised width 133.2 (2026-12-04).**
  - **Status:** not accepted; no detailing.
- **B02 g2 accepted; D9 granted (2026-12-04):** g2 is the massing baseline. No Stage C materials, export or Studio.
- **B02 detail pass d1 submitted (2026-12-04; `design/NEXUS_NEX-001.md` section 9.12):** NEX-C03 architectural detail set on the g2 massing. The wing turrets now stand proud, with the roof stopping at the turret (director feedback). A new coplanar-overlap scan found visible z-fighting, now removed. 42/42 targets; mesh clean; 53,338 triangles. Awaiting director review; not accepted.
- **B02 detail revision d1r2 submitted (2026-12-04; section 9.12.1):** after director feedback, the facade and rear gables are parapets standing above the roof, and the roof and facade gold forms one connected network. 42/42 targets; mesh clean; 53,868 triangles. **Director accepted it "for now" (2026-12-04)** as the provisional detail baseline; gable pitch and opening-rim bands left open.
- **NEX-G01 Portal District Gate r3 submitted (2026-12-04; `design/NEXUS_NEX-001.md` section 10):** built in Blender from the director-approved NEX-G01 concept. It has two slender towers, a layered two-centred pointed arch, a violet crest crystal and banners, and no windows, lanterns, doors or effects. Clear width 60 (the Stage A maximum), which keeps the step-free ramp landing open; axis y 189.5. Clipping, mesh, symmetry, circulation and coplanar checks are clean; 2,710 triangles. Director decisions are open on width, springing height, position and retiring the stand-in. Not accepted.
- **B02 banner stars and gold spire tips submitted with G01 (section 9.12.2):** at the director's request. 42/42 targets; no new coplanar or stacked pairs; 54,420 sanctuary triangles. Not accepted.
- **NEX-G01 r3b submitted (section 10.1):** following director feedback, the gold arch rolls now continue down the jambs to the ground. Checks are clean; 2,802 triangles. Not accepted.
- **B02 detail batch d2 submitted (section 9.12.3):** buttress pinnacles, rear corner piers, blind lancet arcading on the rear elevation and turret crown bands. 42/42 targets; no new coplanar or stacked pairs; 57,094 triangles. Revision d2b connects the interior glow strips from base to capital on every nave shaft (director feedback); 57,214 triangles. Revision d2c rebuilds the Portal ring to the NEX-C03 portal-ring detail (stone body, gold rims, glow line, faceted gold clasps, static vortex) with the D5 dimensions kept; 62,098 triangles. **The director accepted d2, d2b, the d2c Portal ring and NEX-G01 r3b (2026-12-04)** as submitted. The B02 detail baseline is now d2c, and G01 r3b is the gate baseline (width 60, springing 27, axis y 189.5).
- **Portal District finalization submitted (section 11):** the dormant regional portals, the Stage A placeholder buildings, the stand-ins and the district placeholder lamps are removed. The sanctuary, NEX-G01 and all connecting routes are preserved. Six empty Stage C landscaping reserves are outlined, and the approach ramp head now meets the platform flush (it had a 0.4–0.7 lip). Perimeter: 0 unprotected drops. All 16 destinations are reachable; the 14 required ones are step-free. Sanctuary 42/42 targets with no new coplanar or stacked pairs; district 67,226 triangles. Awaiting a director decision.
- **NEX-C04 Arrival Sanctuary r1 submitted (section 12):** on the director's instruction, from the NEX-C04 concept: Gothic hall on the Stage A footprint with a 40-clear pointed portal, central spire with halo, suspended crystal over the arrival dais, curved open colonnades around an arrival plaza (gold rolls on both faces, director feedback), and NEX-G01 reused as the gate to the Central Axis (director feedback). Single level; all 18 destinations reachable, step-free except the gate stairs (ramp alternative). 0 defects, symmetry 0.03, no new coplanar pairs; 17,028 triangles. Not accepted.
- **NEX-C04 r1 returned; r2 submitted (section 12.8):** the director found r1 did not match the concept. r2 rebuilds it from the NEX-C04 views: steep gabled frontispiece with three receding orders and the diamond crystal, slender banner towers, crossing spire with crystal finial and a large halo ring, an oval arrival court enclosed by deep curved colonnades (gold rolls on both faces), straight wings with end towers, NEX-G01 as the court gate. Single level; all 20 destinations reachable; 21,248 triangles. Terraces L2/R2 hidden (decision requested). Not accepted.
- **NEX-C04 r3 submitted from concept v2 (section 12.9; r2 superseded before review):** the director supplied a new concept sheet ("new concept follow this instead"). r3 is an open pavilion on the Stage A footprint: A-frame portal with three orders (24 clear), banner towers, open side and rear arches, crossing spire with crystal finial (h 68.3) and halo ring (r 29), suspended crystal over the unchanged spawn. Curved wing arcades (two arches each, gold rolls on both faces) wrap round an oval court on the cross street, with end towers bannered on both faces, open gateways and a low front balustrade; NEX-G01 r3c reused. Single level; 0 own defects, no own coplanar faces, all destinations step-free except the Stage A gate stairs; 19,120 triangles. NEX-G01 r3c (banners on both faces, section 10.2) submitted.
- **NEX-C04 r3b ACCEPTED by the director (2026-12-04; section 12.10; architecture baseline as built; G01 r3c and the ramp-head fix ACCEPTED 2026-12-04, "Accept both"):** on director feedback, the front balustrade, front pillars (north gateway towers) and north landing rails are removed, and the wing end towers are squared to the wall. The checks pass again; 17,024 triangles.
- **Arrival District finalization submitted (2026-12-04; `design/NEXUS_NEX-001.md` section 13):** the superseded Stage A placeholders (hall, dais, pylons, entry arch, terraces L2/R2, lamps 071–082) are deleted. NEX-C04 r3b, the NEX-G01 r3c reuse and all routes and bridges are preserved. Four empty Stage C reserves are outlined (front gardens, side courts). New stair cheek walls and a ramp-head corner pier close the open stair sides; the perimeter has 0 unprotected drops. All 21 destinations are reachable, step-free except the gate stairs (ramp alternative). 19,888 district triangles. **r2 (section 13.9):** on the director's instruction the ramps beside the front and rear stairs are removed and the ramp-head parapet openings are closed. The stairs are now the only links to the commons and the promenade; the district is step-free inside. 0 unprotected drops; 19,980 triangles. Stairs-only links CONFIRMED by the director 2026-12-04. **r2b ACCEPTED by the director 2026-12-04 (section 13.10)** as the district baseline: the grey Stage A stair rail blocks that poked through the gold-coped stair cheek walls were removed, and the cheek walls kept; 0 unprotected drops; 19,892 triangles. **r2c ACCEPTED by the director 2026-12-04 (section 13.11)** as the district baseline: newel piers with gold caps give clean junctions where the four stair cheek walls meet the edge parapets; 19,988 triangles.
- **Nexus-wide staircase finalization r1 ACCEPTED by the director 2026-12-04 (section 14)** as the Nexus staircase baseline: on the director's instruction the accepted Arrival stair treatment is applied to all other district approaches (MER, CLS, POR, GLD, PTY, TRN, FRG; 13 flights). The changes:
  - the step-free ramps are removed;
  - the grey stair rail blocks are stripped;
  - gold-coped cheek walls are added;
  - the ramp-head parapet openings are closed;
  - newel piers are added at every stair head.
  - Result: 8,522 new triangles; no new unprotected drop; 0 true coplanar overlaps.
  - **No step-free route to any district remains.**
  - The pre-existing CLS/GLD platform-base ground slit is reported for a separate Stage A pass (open).
- **NEX-C05 The Ascendant Sanctum (Awakening Hall) r1b submitted 2026-12-04 (section 15; not accepted):** on the director's instruction, built from the NEX-C05 concept to replace the former Class Sanctuary.
  - **Layout:** on the director's correction ("enlarge it and put it in the middle") the hall is centred in the Class district, and the plaza walkways, placeholder buildings and avenue lamps are hidden for now, with the shrines and the Orrery. Every hidden object can be restored.
  - **Building:** octagonal Gothic hall, 87 across the flats, with corner towers, a gabled portal and functional double doors; octagonal roof, one apex crystal and a floating gold halo.
  - **Interior:** single level with a 16-rib vault, and the golden Awakening monument on a 3-tier ceremonial platform.
  - **Locked interaction:** the Awakening interaction is a locked marker only; no unlock values are invented and there is no class selection.
  - **Checks:** clean; 0 visible z-fighting. The floor is flush (0.2 rise), and the hall, the rear stair head and every side are step-free; the platform tiers are reached by steps.
  - **Budget:** about 17.8k triangles.
- **NEX-C05 r1c ACCEPTED by the director 2026-12-04 (section 15.6; "Accept both") as the NEX-C05 architecture baseline:** on the director's instruction ("push it back towards the back a little bit") the hall moves 12 studs toward the rear (centre u 272). Checks pass again; the rear stair head stays step-free.
- **District entrance gate rollout r1 ACCEPTED by the director 2026-12-04 (section 16; "Accept both"):** on the director's instruction ("i need those entrance gates from the other two districts on all districts") the accepted NEX-G01 gate from the Portal and Arrival entrances is placed at the six other district entrances (MER, CLS, GLD, PTY, TRN, FRG).
  - Each is a linked duplicate set to the district's axis and platform level.
  - The Stage A entry arches and the placeholder buildings that clashed with the gates (two each in five districts) are hidden; this can be undone.
  - No unexpected clipping and 0 coplanar overlaps; the walk through every new gate passes, with a measured clear width of 59.
- **Circular side walkways r1 submitted 2026-12-04 (section 17; not accepted):** on the director's instruction ("the side walkways should be circular to match the circular center axis") the eight district-to-district bridges are bent from straight chords onto circular arcs concentric with the Central Axis (r 252–272).
  - Cross-section, slope and end landings are kept; the straight originals are hidden, so the change can be undone.
  - The checks match the originals: the same end embeds and the same walk results.
  - r1b (same day): the Arrival–Forge arc corrected; all eight arcs are now exactly concentric with the Central Axis.
  - r1d (same day): every bridge junction made a true geometric L. The parapets butt instead of overlapping, the copings sit at equal height, the runs are flush, and the inner-corner pier is refitted (section 17.2d).
  - r1c (same day): bridge-to-district junctions fitted: avenue overhangs trimmed, bridge ends stop inside the district parapets, copings capped by 0.05, and the Arrival pier tucked in.
  - Decision requested: whether the district cross streets should also become circular.
- **Shared Nexus PBR material library (NEXL) r1 submitted 2026-12-04 (section 18; not accepted):**
  - 11 materials from the D06 palette: 1024² seamless tiles at 64 px/stud, with Color, Normal (OpenGL), Roughness, Metalness and Emissive maps.
  - Tested on the Portal Sanctuary only, in a separate test file. Geometry hash unchanged.
  - Checks:
    - 46 maps, 0 failures; seam ratio at most 1.16.
    - Texel density 99.8 % within 2 %; stretch at most 1.12; 0 flipped UVs.
    - 7 multi-material meshes need splitting at export.
  - Facade gable roofing proposed (section 18.3).
  - Portal changed to a spinning vortex (`NEXL_PortalVortex`, two counter-rotating layers at 8 s and 14.5 s per turn, shader-driven; section 18.4b). **ACCEPTED by the director 2026-12-04 ("Accept vortex").** The rest of NEXL r1 is still awaiting review.
  - Director rule: one wall parapet per corner from now on (section 18.4).
  - **r2 (section 18.4c):** the gates and all permanent structures are textured: 574 meshes, 424k triangles. Placeholders are untouched. Density 99.5 % within 2 % (excluding the platform undersides). 2 meshes over 20k triangles and 168 multi-material meshes need splitting at export.
  - **r2b (section 18.4d), ACCEPTED by the director 2026-12-04 as the UV baseline:** textures now follow each object's shape. Courses and paving run round rings and arcs, and round parts wrap about their own axis. Bridge side courses run parallel to the deck and copings. Revision 2 fixes the inner ring and plaza view: the arcade copings and plaza bands now follow the circle, and the inlays follow their strips. Density 99.5 % within 5 %, 100 % within 12 %; geometry unchanged. **Revision 3 (submitted after acceptance):** the plaza paving joints line up across cells, the radial walkways are continuous through the ring crossings, and the darker two-tone cells use a tinted Polished Stone (proposal). Z-fighting fixed (hidden foundation slab dropped under the plaza, avenue layers re-spaced); gold spikes and collar bands added to every stone pointed cap (74 spikes, 43 bands). Pointed-cap textures audited and realigned (courses level across hips and continuous with the walls, 83 caps); an all-gold-caps change was reverted at the director's request; bridge landing decks raised over the avenue crossings; district cross streets rebuilt as arcs that end flush with the circular walkways; Arrival end of the Arrival–Forge walkway given geometric L corners (walkway compressed to the district wall line, east corner pier refitted).
  - No Stage C production.
- **Next:**
  - Director review of the NEXL material library r1 (section 18), the circular side walkways r1, B01 Revision 3 and the Portal District finalization. NEX-C05 r1c and the gate rollout r1 are accepted. Still open: the later Class district layout, the gate size on the diagonal flights, and whether the placeholders hidden for the gates stay hidden.
  - Already accepted: Arrival District finalization r2c; Nexus-wide staircase finalization r1; NEX-C04 r3b, G01 r3c and the Arrival ramp-head fix.
  - No Stage C, export, Studio or gameplay work is authorised.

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
