# Map 1 (Chapter 1) world specification

**Canonical Map 1 record.** It holds the director decisions, the world structure and the quest-world requirements for the Chapter 1 master world (Lumen's Rest, Whisperwood, Forgotten Sanctuary).
**Revision:** 1.0, 2026-12-03, recorded from the director's GBX-02 approval and GBX-03 authorization.
**Related:**
- [GBX-01 audit](MAP1_GBX01_AUDIT.md) (accepted)
- [GBX-02 decision package](MAP1_GBX02_DECISION_PACKAGE.md) (decisions approved)
- `docs/shared-context/MAP1_CONTEXT.md` (brief, PR #110, unmerged)
- `design/PHASE_2_2_1_R3_DECISIONS.md` (D-01–D-22)

Coordinates, internal place and asset IDs and local paths are kept out of this public document. The detailed technical references are local.

## 1. Status

| Gate | Status |
|---|---|
| GBX-01 documentation audit | **Accepted** by the director 2026-12-03 as a completed documentation audit. Not an independent technical validation of the existing Studio world |
| GBX-02 layout decisions | **Approved** 2026-12-03 (§2). Technical preflight complete: read-only extraction of the existing Studio world data, no live-world change |
| GBX-03 master world greybox | Stage A r2 **accepted** by the director 2026-12-03 as the **functional Blender greybox baseline**, subject to downstream technical validation gates (§2b). Not a Roblox runtime pass. Nexus arrival stays provisional ([summary](MAP1_GBX03_STAGE_A.md)) |
| GBX-04 gameplay-marker integration | Plan decided (§2c). **Stage 4A accepted** 2026-12-03 (r3; §2d–§2e, [summary](MAP1_GBX04_STAGE_4A.md)). **Stage 4B r1 accepted** 2026-12-04 (§2f, [summary](MAP1_GBX04_STAGE_4B.md)). **Stage 4C paused** 2026-12-04 by the Blender-first priority change (§2h); decisions and tooling preserved ([summary](MAP1_GBX04_STAGE_4C_PREFLIGHT.md)) |
| Environment production (Blender-first) | Custom Blender-built world (§2i; DOM/ARC assets not used). Plan r2 **accepted** 2026-12-04 and M0 authorized (§2j). **M0 accepted** 2026-12-04 (§2k); **C1 design r2 submitted** 2026-12-04 for review ([summary](MAP1_ENV_M0.md) §6); M1 construction on hold |
| GBX-05 runtime validation | Not authorized |

## 2. Director decisions (2026-12-03)

| ID | Decision | Approved option |
|---|---|---|
| LD-1 | Layout baseline | **A.** R3 kept as the functional layout foundation |
| LD-2 | Authoring source | **C. Hybrid.** Blender is the authoritative world-layout source (spatial relationships, elevations, placed meshes, composition). Roblox native terrain is used for runtime ground and water. Studio stays authoritative for gameplay implementation and native runtime terrain |
| LD-3 | Coordinate contract | **A. NEX-001 convention:** 1 Blender unit = 1 stud; Z up in Blender; +Y north (Roblox −Z); Map 1 origin = the R3 plan origin |
| LD-4 | Regions | **A.** Ten logical regions plus a scenery ring (§3) |
| LD-5 | Class acquisition placement | **A.** During MQ03, Association registration |
| LD-6 | Launch class stations | **A.** Three active (Swordsman, Ranger, Mage) and three reserved |
| LD-7 | MQ12 staging | **A.** Static fracture spaces built; mechanics deferred |
| LD-8 | Story marker identity | **A.** All 55 existing R3 reservation IDs preserved |
| U-01 | Class acquisition form | **B.** An immersive Aether assessment, then the player picks the class (*assessment form superseded by §2p: practical class trial at the practice range*). The assessment must not randomly assign or restrict the choice among the three launch classes |
| U-03 | MQ12 spaces | **A.** The existing R3 fracture spaces are built with documented placeholder dependencies |
| U-04 | Nexus transfer | **A.** Departure and arrival contracts are reserved now; the transfer itself is implemented later |

U-01, U-03 and U-04 are resolved **for spatial planning and greybox construction only**. Their detailed gameplay contracts remain outstanding.

## 2a. Director decisions on GBX-03 Stage A r1 (2026-12-03)

| ID | Decision |
|---|---|
| GBX3-D01 | Proposed regional boundaries approved **provisionally**; ten logical regions plus the scenery ring kept. Runtime streaming acceptance remains GBX-05 |
| GBX3-D02 | The six approved training station reservations are preserved (Swordsman, Ranger, Mage active). The ranged training lane is reconfigured in GBX-03 r2 so it does not intersect the Swordsman station, validated for line of sight, basic attack range, player clearance and station separation |
| GBX3-D03 | Cottage door openings are corrected in the greybox for the full armoured R15 envelope (EVN-RIG-R15-r1) and reasonable camera clearance, without inventing final domestic asset dimensions. Changes affecting approved architecture or future asset revisions are documented |
| GBX3-D04 | Corrections to the hidden chest and one merchant interaction marker are authorized **for GBX-04**, preserving immutable IDs, original positions, source revision and relocation reasons. The production marker registry is not moved during Stage A |
| GBX3-D05 | Default lighting-state inheritance is defined for the 18 previously unassigned village markers, derived from the approved scripted time progression; ambiguous markers are flagged, not assigned invented story states |
| GBX3-D06 | MQ03 Aether assessment placeholder positions **provisionally accepted**; the layout stays compatible with player-selected Swordsman, Ranger and Mage. Final UI, camera and VFX validation outstanding |
| GBX3-D07 | The optional E4 clearing is improved by adjusting procedural placeholder vegetation only; boundary and quest reservations preserved; no terrain enlargement without further approval |
| GBX3-D08 | The Map 1 master Blender file is designated the **official working Map 1 Blender source**, with r1 and future revision checkpoints preserved. This does not approve r1 geometry as production-ready |

## 2b. Director acceptance of GBX-03 Stage A r2 (2026-12-03)

r2 is accepted as the functional Blender greybox baseline, subject to downstream technical validation gates.

| ID | Decision |
|---|---|
| GBX3-A1 | The Ranger training lane extending north beyond the courtyard into the natural earth-bank backstop is **approved**. The approved stations and target reservations are preserved |
| GBX3-A2 | The widened cottage door openings are approved **for greybox clearance only**, not as the permanent doorway design. A future **DOM-009 revision** for an appropriately sized single-door module is registered. The approved DOM-009 is preserved until its separate asset-production authorization |
| GBX3-A3 | The lighting inheritance rules are **approved**. Main-quest markers follow the scripted Chapter 1 lighting progression. Village side quests and discoveries are available across ordinary pre-departure Chapter 1 states, subject to their existing prerequisites, until the established point of no return. No new time-limited quests |
| GBX3-A4 | Procedural vegetation appearance, organic canopy transitions, the Great Oak silhouette and the square's vegetation composition are **deferred to environment production**. Forest route readability and gameplay clearance remain functional requirements |
| GBX3-A5 | Remaining visual defects, including the tight MQ03 camera clearance, are retained for runtime validation or targeted correction. Untested runtime behaviour is not marked as passed |
| GBX3-A6 | All 55 story marker IDs and all source checkpoints are preserved. The hidden chest and merchant marker seating corrections remain assigned to GBX-04 |
| GBX3-A7 | The Nexus arrival marker, position and facing stay **provisional** until Nexus Development supplies a separately approved arrival contract |

GBX-04 is authorized for **planning only**: no Blender or Studio change, quest logic, production asset import or export, Nexus change or GBX-05 work.

## 2c. Director decisions on the GBX-04 plan (2026-12-03)

| ID | Decision |
|---|---|
| G4-D01 | Stage 4A is authorized for Blender and data only |
| G4-D02 | Bounded hidden-chest and merchant-interaction corrections are approved, with immutable IDs and change logs |
| G4-D03 | Indoor floor seating on the approved floor reference is approved, with minimal horizontal movement where required |
| G4-D04 | NPC reservations are approved conditionally. The existing MQ05 Instructor marker represents Aldren Vale. Seren's locations are state-specific appearances of one NPC. The noticeboard is an interactable object |
| G4-D05 | Placeholder encounter reservations are approved. Sourced Thornwolf values are used, and territory placement is validated against approach routes, overlaps and chokepoints. Unsourced Mossling, E4 and composition fields stay null |
| G4-D06 | The existing availability rules are approved. MQ11b closes physical access to Map 1 side content. Discoveries and rewards are not permanently deleted or forfeited. The hidden chest follows Map 1 accessibility; repeat-loot behaviour is unresolved |
| G4-D07 | The village export unit owns the training lane. The distant target's seat area is levelled |

Stage 4A r1 was submitted 2026-12-03 ([summary](MAP1_GBX04_STAGE_4A.md)). Stages 4B and 4C, Studio and Nexus changes, quest implementation, production export and final environment production are not authorized.

## 2d. Director review of GBX-04 Stage 4A r1 (2026-12-03)

Stage 4A r1 is **conditionally accepted** as a Blender/data baseline. Final acceptance and Stage 4B authorization stay on hold pending targeted corrections and spatial evidence. All checkpoints and marker IDs are preserved.

| ID | Decision |
|---|---|
| G4R1-D01 | DR-16: minimal correction of SQ02b within 6 studs, to a walkable position that supports the full armoured R15 approach envelope. The Ranger training display does not move. The relocation is logged, the original position preserved, and the registry, collision and quest-reachability tests repeated |
| G4R1-D02 | DR-18: the approved Forgotten Watchpost geometry is preserved. Nearby E3 locations are surveyed for Swordsman, Ranger and Mage without compromising MQ09's story progression. Moving the reservation is preferred over altering the ruin. No relocation before director review |
| G4R1-D03 | The CHEST1 cliff-foot seat is provisional. It is compared with an accessible upper-cliff location and any other solution that preserves the discovery experience. No new position is finalized without director approval |
| G4R1-D04 | DR-14, DR-15 and DR-17 are retained as provisional placements pending gameplay implementation or runtime checks |
| G4R1-D05 | E2 ranged-clearance testing and the E1/E3 chase-boundary chokepoints are carried into the validation register |
| G4R1-D06 | Mossling statistics, enemy composition, the E4 enemy identity and other missing balance values are not invented |

Stage 4A r2 was submitted 2026-12-03 for director review.

## 2e. Director review of GBX-04 Stage 4A r2 and Stage 4B authorization (2026-12-03)

| ID | Decision |
|---|---|
| G4R2-D01 | SQ02b: correction C4A-14 accepted. DR-16 is closed |
| G4R2-D02 | E3: option B. The encounter reservation moves 6.3 studs away from the Forgotten Watchpost, and the three identified placeholder canopy masses are thinned. The approved ruin, terrain, pathways, quest markers and region boundaries are preserved. Ranger and Mage engagement clearance, MQ09 order and chase-boundary chokepoints are validated |
| G4R2-D03 | CHEST1: option 2c, the hidden upper ledge in W-E, with an explicit exception to the usual 6-stud correction threshold. The original and provisional positions are preserved in the correction history. The route and climb are confirmed traversable with approved movement before the marker is final |
| G4R2-D04 | Validation register VR-4A-01 to VR-4A-04 retained |
| G4R2-D05 | Stage 4A accepted as the functional Blender and gameplay-marker data baseline, subject to the corrections above and regression checks |
| G4R2-D06 | Stage 4B authorized: export-ready marker and hook data preparation, only after those checks pass |

All 55 story marker IDs, 32 construction reservations, correction logs, source checkpoints and the authoritative coordinate conventions are preserved. Stage 4B must not invent encounter counts, enemy statistics, quest mechanics, interaction distances or reward values.

**Outcome:** the corrections were implemented and the checks passed (Stage 4A r3, accepted baseline). No approved movement baseline exists yet, so the CHEST1 route is confirmed as a walking route under the greybox walkability limit, with runtime confirmation carried as VR-4A-05. Stage 4B r1 was submitted 2026-12-03 ([summary](MAP1_GBX04_STAGE_4B.md)). Stage 4C (Studio import) requires separate director authorization and coordination with the Studio lock owner; Nexus, quest logic and GBX-05 are not authorized.

## 2f. Stage 4B acceptance and Stage 4C handoff (2026-12-04)

- **Stage 4B r1 is accepted** as the export-ready data baseline.
- **MAP1-EXPORT-1.0 is approved as the Stage 4C input schema**, subject to Studio compatibility and runtime validation.
- This accepts the data contract, not the correctness of all gameplay behaviour or Roblox runtime geometry.
- The passing 52-check validation is recorded as implementer-reported data validation.

**Preserved:**
- the 55 immutable story marker IDs;
- all 32 construction reservations;
- the 9 NPC reservations and the noticeboard;
- the 55 quest-hook records;
- the four encounter reservation groups and the 13 export units;
- all 15 correction-log entries;
- all 262 intentionally unresolved fields with their gap references;
- the Stage 4A r3 checkpoint;
- the transform contract MAP1-XFORM-1.0;
- the manifest and its deterministic export hashes.

**Stage 4C: preflight and implementation preparation only.**
- Coordinate with Main Development, the Studio lock owner. Do not access or modify its live session without explicit approval. Request an integration window, and determine whether an isolated staging copy can be used.
- Prepare an integration plan covering:
  - source build and manifest verification;
  - place identity and origin verification;
  - read-only duplicate comparison;
  - attribute and CFrame compatibility;
  - a namespaced additive import into an isolated staging copy;
  - snapshot and rollback;
  - idempotent import;
  - validation of all records;
  - existing-system conflicts;
  - safe handling of null dependencies;
  - runtime tests, keeping 4C placement distinct from GBX-05 acceptance.
- Open validation requirements stay open: CHEST1 climb and route, E3 off-centre Ranger engagement, E1 and E3 chokepoints, E2 ranged clearance, world-origin alignment, NPC and interaction-camera clearances, and unresolved gameplay dependencies.
- No fabricated balance or quest values.
- No import until the director explicitly authorizes 4C execution and the relevant Studio lock is granted.
- No merges, publishing, Nexus changes, quest mechanics or environment production.

**Outcome:** the Stage 4C preflight was submitted on 2026-12-04 ([summary](MAP1_GBX04_STAGE_4C_PREFLIGHT.md)).
- Main Development has no window until its CGA-04 Batch 1 checkpoint. It prefers a local-file staging copy, and it identified that the architecture build tool rebuilds the reservations folder, so the namespace goes beside that folder.
- No Studio access has taken place.

## 2g. Stage 4C authorization (2026-12-04)

| ID | Decision |
|---|---|
| 4C-D01 | Approved: staging is a local-file copy created by Main Development, opened as a separate instance |
| 4C-D02 | Approved: records are identified by `EvnId` in a new namespace placed outside the folder regenerated by the architecture build tool; existing story-marker parts are preserved |
| 4C-D03 | Approved: encounter centres and radii only; no invented vertical extents |
| 4C-D04 | Approved: read-only Studio inventory on the staging copy |
| 4C-D05 | **Conditionally approved:** execution against an isolated Studio staging copy only |

**Coordination gate:**
- Main Development completes and saves its CGA-04 Batch 1 checkpoint, provides the exact version and fingerprint, and grants a documented integration window.
- Until then, no Studio instance is listed, opened, read or modified.
- Main Development then creates the staging copy, and the Map 1 agent uses that copy only.

**Before import (read-only):** verify the target build and place identity, the MAP1-EXPORT-1.0 input hashes, MAP1-XFORM-1.0 and the world origin. Compare the 55 existing story markers and 32 construction reservations. Detect drift, existing IDs and script dependencies. Confirm the namespace location. Stop and request review if a critical comparison fails.

**Staging import:**
- Import the 138 inert records, identified by `EvnId`, preserving the existing story-marker parts.
- Create no scripts and activate no gameplay.
- Import centres and radii only, and keep null fields as unresolved metadata.
- Verify CFrames and attributes, confirm there are no changes outside the namespace, run the import a second time to prove idempotency, and rehearse rollback.

**Report:** Stage 4C Revision 1. **Stop conditions:** stop after the staging submission. No live development place change, Team Create, publishing, quest implementation, GBX-05, merges or Nexus change without separate authorization.

**Execution state (2026-12-04):**
- Waiting for the coordination gate. Main Development has been notified.
- The import, snapshot, rollback and evaluation tooling is prepared and self-tested offline.
- No Studio instance has been accessed.

## 2h. Map 1 development priority change: Blender-first environment (2026-12-04)

- **Decision:** the complete Map 1 Chapter 1 environment is built in Blender before full Roblox Studio integration, continuing from the accepted Stage 4A r3 master. The master must eventually hold the entire visually complete Chapter 1 world.
- **GBX-04 Stage 4C is paused,** including the conditional staging-import authorization (§2g). The completed tooling, data, checkpoints and validation evidence are preserved for later use. The Studio lock is not awaited.
- **Preserved:** approved world boundaries, quest routes, encounter reservations, story markers, construction reservations and coordinate conventions. No map enlargement.
- **Terrain and water** are represented visually in Blender; the hybrid runtime (LD-2 C) stands, and the terrain is not a mandatory single-mesh export.
- **Asset rules (as issued; reuse superseded by §2i):** audit the approved libraries; register required revisions without silently modifying approved sources; modular linked instances, consistent texel density, practical budgets, Roblox-compatible materials; no generic procedural layouts, tree grids, unfinished interiors or placeholder geometry in finished regions.
- **Approval:** each region needs the director's visual approval before it is marked complete.
- **First submission:** the environment production plan, asset inventory, dependency matrix and milestone sequence ([summary](MAP1_ENVIRONMENT_PRODUCTION_PLAN.md)), with current overview renders (local). Mass asset production waits for its review.
- **Not authorized:** Roblox Studio access, imports, publishing, Nexus changes and PR merges.


## 2i. Environment production plan r2: custom Blender-built world (2026-12-04)

- **Decision:** the director does not want previously developed DOM or ARC assets used to assemble Map 1. Every building, ruin, landmark and environmental structure is authored specifically for the Chapter 1 world in Blender. This supersedes r1's mandatory approved-asset reuse.
- **Asset restrictions:** existing DOM Village Batch 001 and ARC-001–009 assets are not imported, linked, instanced or otherwise used, and are preserved unchanged for historical reference and other uses. New modular components may be developed internally when they are original to this Map 1 production. Earlier DOM/ARC geometry and dimensions do not constrain the new buildings.
- **Preserved:** the accepted Stage 4A r3 checkpoint as the starting point; world layout, building plot allocations, main routes, quest markers, NPC reservations, encounter areas, coordinate conventions and checkpoint history. Changes to approved footprints, gameplay clearances or routes need documented review.
- **Plan revision:** the 13 regional work packages stay; asset requirements and sequence are rewritten for original construction. Dependencies on DOM-009-REV, ARC backlog variants and U-09 are removed; unique building configurations suit the approved plots and narrative.
- **New M0:** custom-world production foundations. **New M1:** an original-building proof of quality (one representative Lumen's Rest building with exterior, roof, door and window detail, interior plan, materials, gameplay-scale validation, and neutral and atmospheric renders), establishing the visual standard before the remaining buildings.
- **Gate:** no mass production until the revised plan and first-building direction are approved. Blender-first priority continues; GBX-04 Stage 4C remains paused. No Studio access, publishing, Nexus changes or PR merges.
- **Outcome:** plan r2 submitted 2026-12-04 ([summary](MAP1_ENVIRONMENT_PRODUCTION_PLAN.md)); recommended first building: Cottage C1 (infirmary).

## 2j. Environment production M0 authorization (2026-12-04)

- **Decisions:**
  1. Plan r2 accepted.
  2. M0 (custom-world production foundations) authorized.
  3. Cottage C1 (infirmary) selected as the M1 proof-of-quality building.
  4. The C1 direction approved as a concept brief, not final geometry.
  5. A C1 design sheet and floor-plan review are required before M1 construction is authorized.
  6. Map 1 Design owns the authoritative world, architectural designs, environment composition, materials, assembly and regression validation.
  7. Asset Production may develop Map-1-specific vegetation, rocks, cliffs, furnishings, props and bridges under Map 1 specifications and gates.
  8. Gothic site footprints, floors, stairs, landings and clearances are spatial constraints; all Gothic geometry is newly authored.
- **M0 scope:**
  - the original component-library structure;
  - the collection hierarchy;
  - material and UV standards;
  - geometry and texture budget calibration;
  - game-ready modelling and collision conventions;
  - R15 and armoured door, stair, headroom and interior-clearance tests;
  - automated plot, marker, route, encounter and coordinate regression;
  - an R-LIB audit;
  - fixed neutral and atmospheric review-camera rigs;
  - the C1 concept and technical design package.
- **C1 constraints:** no reuse of DOM or ARC geometry; the accepted village layout and story-marker positions are not altered.
- **Gate:** stop for director review before M1 geometry. GBX-04 Stage 4C remains paused. No Studio access, publishing, Nexus changes, PR merges, unauthorized production or mass construction. Existing Blender and export checkpoints are preserved.
- **Outcome:**
  - M0 was submitted 2026-12-04 ([summary](MAP1_ENV_M0.md)), and every regression check passes.
  - The C1 design sheet requests decisions on P-EAVE, P-PORCH, H-RIDGE, D-LEAF, W-ROOM and I-PLINTH.
  - Disclosure: a 4C preflight file had drifted after preservation (the paused note). It was restored to its preserved bytes, and the note was moved to a separate file.

## 2k. ENV-M0 acceptance and C1 design refinement (2026-12-04)

- **Decisions:**
  1. ENV-M0 accepted as complete.
  2. Approved standards: cottage budget 30,000 tris; per-mesh ceiling 12,000; minimum clear interior doorway 5 × 9 studs; swept armoured R15 clearance remains mandatory; the original Map-1-only component library and R-LIB checks are preserved.
  3. P-EAVE: the 0.75-stud roof overhang beyond the plot is conditionally approved, subject to plot and surrounding-clearance verification.
  4. P-PORCH: the 2.5-stud porch projection is conditionally approved; the approved route and lane clearance must be preserved.
  5. H-RIDGE: the taller roof silhouette is approved, subject to village sightline and camera checks.
  6. D-LEAF: paired entrance doors, both leaves able to open fully; the complete swing envelopes must be validated.
  7. W-ROOM: revise; the healer's workroom is to be enlarged or reorganized for shelves, medicines, preparation surfaces and R15 circulation.
  8. I-PLINTH: plaster the interior-facing foundation; keep the exterior fieldstone.
- **Scope:** update only the C1 design package; do not repeat the environment production plan.
- **Gate:** M1 final building construction remains on hold until the revised C1 design is reviewed. No mass building production, Studio access, Nexus changes, publishing or PR merges. GBX-04 Stage 4C remains paused.
- **Outcome:** C1 design Revision 2 submitted 2026-12-04 ([summary](MAP1_ENV_M0.md) §6). Clearances verified with no overlaps; no village sightline newly blocked; camera occlusion unchanged; paired-door envelopes clear; workroom 47.2 stud² with an armoured turning circle; estimated budget about 29k of 30k; all regression checks pass.

## 2l. C1 visual corrections and environment material direction (2026-12-04)

- **Decisions:**
  1. C1 targeted visual corrections: close the wall-to-roof gaps; refine the porch and main roof junction; finish exposed partition edges; correct stretched and repetitive timber textures; refine the foundation seams; resolve the workroom overhead frame. Design, dimensions, plan and clearances preserved; no new planning cycle.
  2. Material direction: the reuse restriction applies to **geometry**, not textures or materials. Approved Evernight texture and material sets (timber, stone, plaster, roofing, metal) are reused with their original appearance, texel density and scale, through Map 1 material instances; originals are never modified; new materials only where the library has a gap. All buildings keep newly authored geometry. R-LIB distinguishes prohibited geometry reuse from permitted texture and material reuse.
  3. Inspection of the corrected model: remove the porch-roof z-fighting; the roof must wrap around and read as complete; remove the right-most rear window (W4); fix the chimney texture.
- **Outcome:** C1 r2.1 submitted 2026-12-04 ([summary](MAP1_ENV_M0.md) §7). The roof is now a **full hip** (approved 60° hip pitch, ridge height unchanged, end eaves inside the plot); W4 removed; every C1 surface uses an instance of an approved material; R-LIB v2 and its self-test pass; all regression checks pass.
- **Gate:** unchanged from §2k. M1 construction stays on hold until the director reviews C1 r2.1.

## 2m. C1 scope reduction and acceptance (2026-12-04)

- **Decisions:**
  1. C1 becomes a **non-enterable** building with an exterior healing NPC station under the covered porch. The r2.1 exterior architecture and approved textures are preserved; the operable entrance is replaced by closed decorative doors; the interior design is archived (not deleted) and excluded from the production model; footprint and village layout unchanged.
  2. **Standard:** accessible interiors are built only for buildings with a meaningful gameplay or narrative purpose.
  3. C1 r2.2 **accepted** on completion.
- **Outcome:** C1 r2.2 ([summary](MAP1_ENV_M0.md) §8): closed doors; curtains behind the windows; porch flagstones; healer station (counter, remedies, hanging herbs, medicine shelf, supply crates, emblem on the existing signboard); bench, planters, barrel and crate along the front. About 14.3k tris; every regression check passes. No accepted marker, NPC, hook or encounter record depends on the C1 interior; three quest references to the infirmary are flagged (none needs the interior). The healer station marker is proposed only: the healer NPC is not yet defined (gap).
- **Gate:** placing C1 in the master (M1 construction) and adding the healer NPC to the export data each need a director decision. 4C stays paused; no Studio, publishing or merges.

## 2n. Bellwyn Inn M1 construction in the master (2026-12-04)

- **Decision (director):** build the Bellwyn Inn directly in the Map 1 Blender master, with the inn concept sheet as the primary visual reference. Geometry is new; textures are approved Evernight materials. The approved footprint, quest markers and player start are preserved. Two accessible floors: reception, common room, fireplace, staircase, player bedroom and guest rooms. Armoured R15 clearance and the optimisation standards apply. Concept inconsistencies are adapted to the approved map dimensions. A checkpoint of the master was taken before construction.
- **Outcome:** r1 submitted for visual review ([summary](MAP1_ENV_M0.md) §9):
  - two-storey half-timbered inn: stone plinth, slate roof with four dormers, stone chimney, recessed entrance porch, iron-bracket sign with a bed emblem;
  - common room with a reception and bar counter, hearth, tables and a stair to a galleried landing;
  - wing hall and player bedroom on the ground floor, at the accepted wake and belongings markers;
  - seven guest rooms upstairs.
  - About 43.8k visual tris (largest mesh about 2.5k; none over 12k). Every regression check passes. The greybox inn is hidden in place, not deleted.
- **Adaptations from the concept:**
  - the entrance is recessed into the gable at the lane end, instead of a projecting porch, so lane and route clearance are kept;
  - the chimney is on the long wall that serves the hearth;
  - 45° roof pitch;
  - the player bedroom is in the wing, following the accepted markers.
- **Decisions requested:**
  - a budget class for large two-storey buildings (the cottage standard is 30k);
  - guest-room and dormer counts;
  - the sign design;
  - the eave and sign projection allowances;
  - the adaptations above;
  - furniture-front worst-case armoured clearance.
  - Gap: the HD02 discovery prop is undefined.
- **Gate:** 4C stays paused; when it resumes, the export takes the new inn collection. No Studio, publishing or merges.

## 2o. Bellwyn Inn acceptance and next building (2026-12-04)

- **Decisions (director):**
  1. Bellwyn Inn M1 r1 **accepted as submitted**. The proposed visual refinement pass is cancelled.
  2. Accepted:
     - the architecture and furnishings;
     - seven guest rooms and four dormers;
     - the signage;
     - the eave and sign overhang allowances;
     - the concept adaptations (recessed gable entrance at the lane end, chimney on the hearth wall, 45° pitch, player bedroom in the wing);
     - the reported armoured clearances, including the furniture fronts that pass only in the oriented test.
  3. **Budget:** 45,000 visual triangles approved for the inn (r1 uses about 43.8k). The 12k per-mesh limit is unchanged.
  4. The HD02 discovery prop is **left unresolved**.
  5. The accepted master is saved as a local checkpoint.
  6. **Next building:** the **Hunter Association** (the Association outpost, MQ03 registration and Aether assessment). Construction waits for its concept art.
- **Gate:** 4C stays paused. No Studio, publishing or merges.

## 2p. Chapter 1 class progression revision: practical class trial (2026-12-04)

- **Decision (director):** the Aether Assessment becomes a **practical class trial** at the existing outdoor practice range, supervised by Aldren.
  - The player registers with Seren at the Hunter Association, goes to the practice range, temporarily tries Swordsman, Ranger and Mage combat, and selects a class.
  - Garrick then issues the permanent starter equipment.
  - No Aether Assessment chamber or magical assessment machinery is built in the Hunter Association.
  - The existing training range and the approved combat design are reused. The map is not expanded.
  - Existing quest marker IDs are preserved wherever possible, and their assignments are reconciled with Main Development.
  - Quest mechanics are **not** implemented yet.
- **Supersedes in part:** U-01 B (the assessment form) and GBX3-D06 (the assessment placeholder inside the outpost). LD-5 stays: class acquisition still belongs to MQ03, which now spans registration, trial and selection. U-01's rule stands: the trial never assigns or restricts the choice.
- **Marker reconciliation** (**proposed, pending director**; no new IDs, no quest renumbering). Main Development reviewed it on 2026-12-04: no code objection to keeping the IDs and the trial inside MQ03; the engineering notes are below; no decision recorded by Main Development.

| Step | Location | Existing IDs used | Change |
|---|---|---|---|
| MQ03 registration | Hunter Association ground hall | `MQ03`, `C1_HOOK_MQ03`, `C1_NPC_Seren_A1_Outpost` | Unchanged |
| MQ03 class trial | Practice range | `C1_NPC_Aldren`; the Swordsman, Ranger and Mage station reservations; the evaluation ring | Aldren's quest list gains CH01-MQ03 in a later 4B data revision (not applied) |
| MQ03 class selection | Practice range, with Aldren | As above | The one-time server class grant fires at selection |
| MQ04 permanent equipment | Forge | `MQ04`, `C1_HOOK_MQ04`, `C1_NPC_Garrick`, the three active displays | Unchanged; Garrick issues the chosen class's starter equipment |
| MQ05 practice | Practice range | `MQ05`, `C1_HOOK_MQ05`, `C1_NPC_Aldren`, the same stations | Unchanged; practice with the chosen class |
| Retired | Hunter Association | GBX-03 greybox placeholder `MQ03_AetherInstrument` (never in the 4B export) | Hidden in place and tagged as superseded |

- **Main Development engineering notes (2026-12-04, facts only):**
  - The existing one-time server class grant is permanent and persisted. It refuses a second class, so it **cannot** carry the trial.
  - The trial needs a separate **session-only trial-class state**: server-held, never persisted, cleared on leaving the trial or disconnecting. Ability gating would read it, and the trial weapon would be a temporary loan outside the inventory. The class grant then fires once, at the selection step.
  - This trial state is **new engineering work, not built**, and needs director authorization.
  - Only the Swordsman is implemented. Ranger and Mage (CGA-05) are not started, so a three-class trial cannot run until they exist.
  - No code references an assessment, the instrument, Seren, Aldren or Garrick. Chapter 1 marker records in the build carry positions only, with no behaviour.
- **Open (director):**
  - authorization of the trial-class state;
  - confirmation of the marker assignments;
  - final objective and dialogue wording (narrative revision).

## 2q. Hunter Association M1 construction in the master (2026-12-04)

- **Decision (director):** build the Hunter Association directly in the Map 1 Blender master, with the Association concept sheet as the architectural reference.
  - Keep the two-storey exterior, a prominent entrance, the stone foundation, timber framing, slate roof and Association banners.
  - New geometry only; approved Evernight textures.
  - Only the ground floor is accessible: Seren's registration counter, the quest noticeboard, waiting benches and furnishings.
  - The upper floor is decorative and closed. No upstairs rooms, furniture or staircase.
  - No Aether Assessment chamber and no training equipment (§2p: the class trial takes place at the practice range).
  - The plot, surrounding routes and gameplay markers are preserved. Armoured R15 clearance and the optimisation standards apply.
- **Outcome:** r1 submitted for visual review ([summary](MAP1_ENV_M0.md) §10); **accepted 2026-12-04** (§2r).
  - Fieldstone ground storey with quoins.
  - Half-timbered upper storey with leaded, curtained windows.
  - Slate roof at 45° with a central cross gable over the entrance, two dormers and a fieldstone chimney.
  - Gabled entrance hood on braces; double plank doors.
  - Association banners and an iron-bracket shield sign with crossed swords.
  - A second doorway on the west gable, where the lane from the practice range ends.
  - About 32.0k visual tris (largest mesh about 6.4k; none over 12k). Every regression check passes. The greybox outpost and its GBX-03 interior placeholders are hidden in place, not deleted; the assessment placeholder is retired.
- **Director review corrections before submission (2026-12-04):**
  - The Lantern Tower greybox massing is moved away from the Association's east wall onto clear ground, clear of routes, plots, markers and structures. It is still greybox; its final position belongs to the tower's own building pass.
  - The shield sign's emblem is redrawn as crossed swords centred on the shield.
  - The central banner is shortened so that it clears the cross-gable roof and the entrance hood.
- **Adaptations from the concept:**
  - an entrance hood on braces replaces the projecting porch on posts, because the street lane ends at the facade;
  - no side verandas (the plot leaves no room);
  - the noticeboard is inside, at the accepted quest-noticeboard point;
  - an added west doorway faces the practice-range lane.
- **Decisions requested:**
  - a budget class for this building (about 32k used; the inn's 45k was approved for the inn only);
  - the entrance hood and sign projection allowances;
  - the west doorway;
  - the Lantern Tower relocation.
  - Gap: the concept's blue banner fabric has no approved Evernight material, so a flat concept blue is used.
  - Worst-case armoured clearance at two accepted stand points and at the furniture fronts passes only in the oriented test, as for the inn.
- **Gate:** 4C stays paused. No Studio, publishing or merges.

## 2r. Hunter Association acceptance and next building (2026-12-04)

- **Decisions (director):**
  1. Hunter Association M1 r1 **accepted as submitted**. Further visual revisions are cancelled.
  2. **Budget:** 35,000 visual triangles approved for the Association (r1 uses about 32.0k). The 12k per-mesh limit is unchanged.
  3. The entrance hood and sign overhangs are approved.
  4. The west doorway and the existing interior are kept.
  5. The reported interaction clearances are accepted, including the stand points and furniture fronts that pass only in the oriented test.
  6. The Lantern Tower greybox keeps its **provisional** relocated position.
  7. The accepted master is saved as a local checkpoint.
  8. **Next building: Garrick's Blacksmith** (plot SMITH). Prepare the plot, quest, interior and architectural requirements for concept art. Reuse the approved textures and materials. Keep the village's architectural identity while giving the forge a distinct silhouette. **No construction** until the concept art is supplied and approved.
- **Gate:** Studio and 4C stay paused. No publishing or merges.

## 2s. Garrick's Blacksmith: concept-art brief r1 (2026-12-04)

Prepared from the accepted master and the approved documents; no new gameplay values ([summary](MAP1_ENV_M0.md) §11).

- **Plot:** 25 × 21, flat. The greybox is a 24 × 20 open-fronted hall facing its yard; the yard faces the merchant stall and the square. Only a village lane arrives, at the yard front; no other route or plot is close.
- **Markers to preserve** (accepted 4A r3 and 4B):
  - Garrick's reservation inside the open front, facing the yard;
  - the MQ04 stand point in front of the service counter;
  - SQ03b (crafting interaction) beside the anvil;
  - SQ03a (iron) in the rear store;
  - SQ02b (Tavin's package) in the yard;
  - six class displays in a row in the yard: three active (longsword, bow, staff), three reserved and covered.
  - The display row stands just beyond the plot line.
- **Quests:**
  - MQ04: Garrick issues the permanent starter equipment of the class chosen in the trial (§2p).
  - SQ03, Honest Work: retrieve iron, prepare the forge, controlled crafting interaction.
  - SQ02: one package at the forge.
  - Garrick Holt is a former Guardian.
- **Interior:** accessible ground-floor working hall (SQ03 needs it):
  - service front with the counter;
  - anvil;
  - hearth with bellows and quench trough;
  - iron store;
  - display yard.
  - Doorways or the open front are at least 5 × 9; swept armoured clearance applies. Any loft is decorative, with no stairs.
- **Identity:** the village materials (fieldstone, half-timber, plaster, slate). Proposed distinct silhouette:
  - low and broad (against the two-storey inn and Association);
  - a massive fieldstone hearth and chimney as the dominant vertical;
  - a wide open front;
  - a lean-to over the displays;
  - a ridge smoke vent.
  - The environment plan direction is "open timber forge hall with a massive hearth and chimney, and a lean-to over the displays".
- **Materials:** approved Evernight instances only.
- **Open:**
  - a lean-to over the displays would project beyond the plot (allowance or freestanding canopy);
  - the forge budget class (35k or less proposed);
  - U-20 crafting scope;
  - no approved hot-metal, ember or leather material;
  - Ranger and Mage starter weapons are gated;
  - a decorative loft (yes or no).

## 2t. Garrick's Blacksmith: M1 construction r1 submitted (2026-12-04; accepted with corrections, §2u)

**Director, 2026-12-04:** build Garrick's Blacksmith in Blender from the supplied concept sheet, as a compact single-storey building with no interior and an accessible covered outdoor forge; preserve the plot, routes and gameplay requirements; concept-sheet dimensions disregarded; fire and smoke are VFX placeholders. **Submitted for visual approval; the next building is not started.**

| Item | r1 |
|---|---|
| Main building | Closed, exterior-only: fieldstone base, half-timbered plaster walls, 45° slate gable running forward over a front porch; one permanently shut plank door; curtained leaded casements; banner with crossed hammers on the front gable; iron-bracket sign (crossed hammers, no text) |
| Covered forge | Open-sided timber pavilion beside the building with a lower 30° slate roof: arched fieldstone furnace with soot-lined mouth and fire preview, chimney rising above both ridges, anvil, quench trough, bellows, tool rack, workbench with vice, iron stock rack, coal bin, log pile, barrels |
| Gameplay | Garrick's reservation at the porch/forge boundary facing the yard, with a short counter and weapon stand beside him; MQ04 stand point on the porch in front; SQ03b beside the anvil; SQ03a at the iron store; SQ02b and the six class displays unchanged in the yard. No geometry in any hook or NPC volume; MQ04, SQ03a, SQ03b and SQ02b reachable with swept armoured clearance |
| Budget | About 10.2k visual triangles at submission, about 10.3k after the §2u corrections (target 9–12k); no mesh over 12k; box collision; LOD1 |
| Materials | Existing Map 1 instances of approved Evernight materials and existing concept materials; no new textures. Gaps: leather, hot metal and embers, bronze, furnace brick |
| Overhangs | Eaves, verges and the sign within the approved 1.05 allowance |
| VFX | Furnace fire and chimney smoke are placeholder anchors for future Roblox VFX |
| Greybox | The blacksmith greybox shell and its R3 forge fixtures are hidden in place, not deleted |
| Regression | Full Blender regression passes |

**Open:** visual approval; the spot directly in front of Garrick has minimum-width clearance only (MQ04 uses its own fully clear stand point); material gaps; display canopy not built. Studio and 4C remain paused. Design sheet, measurements and renders are local.

## 2u. Garrick's Blacksmith acceptance (2026-12-04)

**Director, 2026-12-04:** r1 is accepted, subject to two corrections, both applied:
1. The stone foundation (porch and forge platform edges) uses the stone wall material, the same approved fieldstone instance as the building base and village walls; flagstone paving stays on top.
2. The chimney no longer clips through the forge roof: the roof, its trim and the rear tie beam are cut around the stack (measured: no overlap).

Result: about 10.3k triangles; full regression passes; accepted master checkpointed locally. The next building awaits director direction. Studio and 4C remain paused.

## 2v. Merchant Stall and Watchtower: M1 construction r1 submitted (2026-12-04)

**Director, 2026-12-04:** build the Merchant Stall and the Watchtower directly into the Map 1 Blender master with the supplied concept sheets as production references. **Merchant Stall:** compact open-air timber construction with a covered canopy, counter, shelving, crates, barrels and displays; Tavin's placement and the quest interactions preserved; the customer approach clear; simple geometry and minimal triangles. **Watchtower:** octagonal stone foundation, timber-framed upper section, covered lookout platform, railings, slate roof, banners and side awning; interior inaccessible, with no stairs or concealed geometry; the approved placement and surrounding paths preserved. Reuse approved materials and assets; match the completed buildings. **Both submitted together for visual approval.** Studio integration and 4C are not started.

| Item | Merchant Stall r1 | Watchtower r1 |
|---|---|---|
| Form | Covered merchant wagon (plank body on an oak frame, curved slate roof, four spoked wheels, shafts) with an open stall bay under a blue scalloped canopy on oak posts | Octagonal fieldstone base with a closed arched door and arrow slits; half-timbered octagonal upper section; open lookout platform with railings under a 45° octagonal slate roof with an iron finial; slate lean-to on one side |
| Dressing | Counter with a crossed-swords cloth, wall shelves and a standing unit of goods, side table, crates, barrels, sacks, two lanterns, hanging crossed-swords banner (no text) | Tower-emblem banner (no text), two lanterns, barrels, a crate and a spear rack under the lean-to, boulders at the foot |
| Gameplay | Tavin's NPC reservation, the SQ02c customer volume and the MQ02b and MQ02c2 hooks unchanged and clear of geometry; customer approach open across the counter (no post in front); SQ02c, MQ02b and MQ02c2 reachable with swept armoured clearance | Interior inaccessible (closed door, solid shell, no stairs); no marker or hook nearby; the nearest ground-level element is more than 3 from the lanes; the roof eave overhangs high above |
| Budget | About 6.2k visual triangles (concept 7–10k; kept low per the brief); box collision; LOD1 | About 7.0k visual triangles (concept 12–16k; no stairs, interior or hidden geometry); octagonal collision; LOD1 |
| Placement | Inside the MERCHANT plot | The Lantern Tower greybox's current position, which remains provisional (§2r) |

**Shared:**
- **Materials:** existing Map 1 instances of approved Evernight materials and existing concept materials; no new textures. Gaps: awning canvas (the concept-banner blue is a placeholder), rope, leather, brass.
- **Greyboxes:** both shells are hidden in place, not deleted.
- **Review:** checked from all sides before submission. Fixed: a canopy post in front of the counter; beams through the canvas; valances above the canopy; broken slate rows on the curved roof; mixed plank direction on the deck edge.
- **Regression:** full Blender regression passes.

**Open:** visual approval of both; the watchtower position stays provisional; both are below the concept-sheet triangle targets by design; material gaps. Studio and 4C remain paused. Design sheet, measurements and renders are local.

## 2w. Merchant Stall and Watchtower acceptance (2026-12-04)

**Director, 2026-12-04:** both r1 buildings are accepted as submitted (§2v). Result: Merchant Stall about 6.2k triangles, Watchtower about 7.0k; full regression passes; accepted master checkpointed locally. The watchtower position stays provisional (§2r). The next building awaits director direction. Studio and 4C remain paused.

## 2x. COT-001 Hearthwood Cottage: M1 construction r1 submitted (2026-12-04)

**Director, 2026-12-04:** build COT-001 Hearthwood Cottage as the reusable residential building for Lumen's Rest from the supplied concept sheet. Single-storey rectangular cottage with a pitched slate roof, stone foundation, chimney, timber framing and a covered entrance; exterior-only with a closed door; existing materials only; shutters, entrance lantern, flower boxes and optional props; proposed 5,000–8,000 triangles; one master with independently removable props, village variation through rotation, prop placement and restrained material variation.

**Result (r1, submitted; full detail in `design/MAP1_ENV_M0.md` §14):**
- One master cottage (about 5.5k triangles) built once and instanced on the six residential plots C2–C7 (C1 is the accepted infirmary). Every placement shares the master meshes; no unique building meshes.
- Placed totals with props 6.0k–6.9k triangles, inside the proposed range.
- Variation: plot orientation, shutter finish (oak, boards or banner blue) and per-plot prop sets (flower boxes, lantern, barrels, crate, shrubs, fence), each removable under its own pivot.
- Validation: no roof gaps, no chimney clash, consistent UVs, foundations seated on every plot, no floating props, no hook or NPC intersections; door clear height matches the armoured R15. Full regression passes.
- Open for the director: visual approval, window emissive style, whether to add the concept's awning and vines variants, required props, final budget.
- **r1.1 (director review, 2026-12-04):** z-fighting on the roofing and the front corrected. Every coplanar overlap of visible surfaces was separated: barge boards proud of the slate ends on the main and porch roofs, porch truss and corner plates, window layers, crossing frame timbers and planting. Triangle counts unchanged; all checks pass; resubmitted.

Studio and 4C remain paused.

## 2y. COT-001 Hearthwood Cottage acceptance (2026-12-04)

**Director, 2026-12-04:** COT-001 Hearthwood Cottage r1.1 accepted (§2x), as the reusable residential building on plots C2–C7. Result: one master of about 5.5k triangles, 6.0k–6.9k placed with props; z-fighting corrected; full regression passes; accepted master checkpointed locally. Still open: window emissive style, the awning and vines variants, required props and the final budget. The next building awaits director direction. Studio and 4C remain paused.

## 2z. Old Ward Gate: M2 construction r1 submitted (2026-12-04)

**Director, 2026-12-04:** build the Old Ward Gate from the supplied concept sheet as the production reference. Two compact stone-and-timber watchtowers, a central stone archway, a connecting slate roof, open iron-reinforced wooden gates and partly deteriorated defensive walls. About 75% intact and 25% weathered, with the archway kept functional and deterioration concentrated on the outer walls. Reuse approved stone, timber, slate and iron materials. Exterior-only towers with no accessible interiors or stairs. Reuse existing lanterns, supports and modular components; rubble, moss and vegetation stay for the dressing pass. Proposed 18,000–25,000 triangles with reusable geometry and simplified collision. Keep the central passage clear and preserve quest markers, patrol routes and the Whisperwood transition. Separate gate leaves with hinge-aligned pivots, open by default, no animation. Build within the existing footprint.

**Result (r1, submitted; full detail in `design/MAP1_ENV_M0.md` §15):**
- Built on the GATE plot: gatehouse with a round arch (13.4 clear, crown 16.7), a timber gallery bridge with a slate roof, two jettied timber-stage towers with pyramidal slate roofs, and ruined curtain walls stepping down to 7.6 at the outer ends, propped by timber shores. Banners and lanterns either side of the arch.
- Reuse: tower B and wall B share tower A's and wall A's meshes; the four lanterns reuse the accepted COT-001 lantern meshes.
- Gate leaves are separate objects under hinge pivots, open at 115° toward the village by default, each with its own collision. No animation.
- **About 14.7k triangles placed, below the proposed range.** Raising it is a director option, not a requirement.
- Validation: passage volume empty (minimum headroom over the road 12.6); no roof gaps; no intersection with markers, NPC reservations or neighbouring buildings; foundations seated; no floating parts; no visible z-fighting; consistent UVs. Full regression passes.
- Existing approved material instances only. The ARC library palette was not used because it clashes with the concept and the village.
- Open for the director: visual approval, budget, dimensions and arch clearance, gate angle and strap face, wall extent and ruin percentage, dressing and signage, placement, the tower-roof plot allowance.

Studio and 4C remain paused.

## 2aa. Old Ward Gate acceptance (2026-12-04)

**Director, 2026-12-04:** Old Ward Gate r1 accepted as submitted (§2z). Accepted with the build: about 14.7k triangles, gate leaves open at 115° toward the village by default, walls ending at the plot edge, and the tower-roof plot allowance. Full regression passes; the accepted master is checkpointed locally. Still open: budget headroom, which face carries the iron straps, wall extent and ruin percentage, dressing and signage. The next asset awaits director direction. Studio and 4C remain paused.

## 2ab. Finn's house uses COT-001 (2026-12-04)

**Director, 2026-12-04:** Finn's house uses the accepted COT-001 cottage. It is the C3 placement (Finn's garden house in the production plan), which already carries the COT-001 instance with the garden-side fences. No new building or geometry; the C3 cottage is tagged as Finn Bellwyn's house in the master. Finn's reservation stands in the garden beside the cottage, and it and the SQ04 approach are clear of the cottage. Full regression passes. Studio and 4C remain paused.

## 2ac. C1 infirmary integrated in the master (2026-12-04)

**Director, 2026-12-04:** integrate the healer's house as accepted. The accepted C1 r2.2 (§2m: non-enterable, exterior healer station under the porch, closed decorative doors, interior archived) is now in the Map 1 master on plot C1, unchanged. Its production objects were appended from the accepted study copy under one root pivot; the geometry matches the accepted study. About 14.3k triangles. The C1 greybox is hidden in place. No intersection with neighbouring buildings, hooks or NPC reservations; full regression passes; integrated master checkpointed locally. **Not placed:** the healer NPC and its station marker, which still need a director decision (no healer is defined in the design data). Studio and 4C remain paused.

## 2ad. Unfading Flame monument r1 submitted (2026-12-04)

**Director brief, 2026-12-04:** build the Unfading Flame monument in Lumen's Rest from the concept sheet.
- **Must keep:** the octagonal stone platform, central pedestal, curved supports and ceremonial brazier.
- **Materials:** reuse approved stone, timber and metal.
- **Budget:** 6,000–10,000 triangles.
- **Keep intact:** all MQ02 markers, interaction areas and village routes.
- **Props:** lanterns, banners and planters as separate reusable assets.
- **Flame:** an attachment point only; the flame VFX comes later in Studio.
- **Footprint:** fit the existing square without expanding it, and do not modify accepted buildings.

**Built (r1, submitted for visual approval):**
- **Placement:** in the existing flame-monument reservation on the village square, with the front stair facing the HD01 inspection approach.
- **Structure:**
  - a three-tier octagonal fieldstone platform with slab caps;
  - a raked front stair;
  - an octagonal pedestal drum carrying a blank iron plaque for HD01;
  - a chamfered stone pillar with a diamond emblem on each face;
  - four slender curved iron supports, standing clear of the pillar and tied back to it;
  - a lathed iron brazier with an ember bed;
  - a flush flagstone apron with a kerb.
- **Proportions:** the pillar is 45% of the height and the brazier 17%, as on the concept sheet.
- **Props:** five lantern pillars with post lanterns, four tower-emblem banners and four planters, each a separate pivot with shared-mesh instances.
- **Flame:** a flame attachment Empty sits over the ember bed. There is no flame geometry in the master.
- **Budget:** about 6.4k triangles as placed (structure about 2.8k, props about 3.6k).
- **Materials:** existing approved instances and concept materials only.
- **Collision and LOD:** simplified box collision and a hidden LOD1.

**Adaptations to confirm:**
- Raised geometry stays inside the square's MQ02a approach envelope edge, so the platform is smaller than the reservation and the apron fills the rest.
- Five lantern pillars instead of four, because the stair takes the south position.
- Planters sit on the diagonal faces.
- The supports are in iron.
- Bronze and gold are not approved materials, so the metal is iron for now.

**Validation:** no intersection with hooks, NPC reservations or neighbouring buildings; markers unchanged; no visible z-fighting or inverted faces; full regression passes.

**Open:**
- budget use;
- dimensions;
- bronze/gold finish;
- banner emblem;
- planter style;
- plaza tile pattern and radius;
- extra ornamentation;
- plaque text.

Studio and 4C remain paused.

## 2ae. Unfading Flame monument r2: four stairs (2026-12-04)

**Director, 2026-12-04:** r1 approved, then revised: stairs on all four sides, with two lanterns at each.

**r2 (submitted for visual approval):**
- **Stairs:** four identical stairs (one master plus three instances) cut into the platform, so none projects past the first tier. This keeps the west side clear of the MQ02a approach envelope.
- **Platform:** the tiers are lowered to make room for the stairs, and tiers 1 and 2 are notched at each stair.
- **Lanterns:** eight newel lantern posts, two flanking each stair, each with a lantern and a tower-emblem banner on its outward face.
- **Planters:** four, centred on the diagonal faces.
- **Unchanged design:** the pedestal, emblem pillar, curved iron supports, brazier and flame attachment, set down with the platform. The proportions stay within the concept ranges.
- **Budget:** about 8.5k triangles as placed (structure about 3.4k, props about 5.2k), inside the 6k–10k target.
- **Validation:**
  - no intersection with hooks, NPC reservations or neighbouring buildings;
  - markers unchanged;
  - no visible z-fighting or inverted faces;
  - full regression passes.
- **The r1 approval** is recorded in a local checkpoint.

**Open:** the r1 items (budget use, dimensions, bronze/gold finish, banner emblem, planter style, plaza tiles and radius, ornamentation, plaque text), plus stair width and banner count.

Studio and 4C remain paused.

## 2af. Unfading Flame monument acceptance (2026-12-04)

**Director, 2026-12-04:** Unfading Flame monument r2 accepted as submitted (§2ae).
- **Accepted with the build:**
  - four stairs cut into the lowered, notched platform;
  - eight newel lantern posts with tower-emblem banners;
  - four planters on the diagonals;
  - the pedestal, emblem pillar, curved iron supports and brazier;
  - the flame attachment point for later Studio VFX;
  - about 8.5k triangles, iron metal finish.
- **Validation:** full regression passes; the accepted master is checkpointed locally.
- **Still open:** budget use, dimensions, bronze/gold finish, banner emblem, planter style, plaza tile pattern and radius, extra ornamentation, plaque text, stair width and banner count.
- **Next:** the next asset awaits director direction. Studio and 4C remain paused.

## 2ag. Lumen's Rest environment dressing r1 submitted (2026-12-04)

**Director brief, 2026-12-04:** the final dressing pass for Lumen's Rest in the Blender master: paths, dirt lanes and plaza paving; fences, low walls, lanterns and benches; working props; vegetation; practice-range equipment for the Swordsman, Ranger and Mage trials. Reuse approved assets, instance repeated geometry, keep every accepted building, marker, NPC, plot and route, keep R15 movement and camera clearance, no redesign and no gameplay systems.
- **Built (ENV-M1 LRD r1):**
  - ground surfacing in three non-overlapping layers: plaza flagstones following the painted square (with a hole for the monument apron), a cobbled main road to the Old Ward Gate, and dirt lanes and yards; rounded outlines replace the blocky terrain paint, and each surface follows the drawn terrain;
  - 18 street lanterns, 6 benches, 35 post-and-rail fence spans, 8 low fieldstone wall spans along the gate road;
  - barrels and crates (approved COT-001 meshes), sack piles, firewood, produce baskets and hand carts, clustered by building;
  - 46 trees, bushes (including the approved COT-001 shrubs), grass tufts and flower clumps;
  - a real gathering tree with a ring bench inside the placeholder envelope; the placeholders are hidden, not deleted;
  - practice range: training dummies and sword racks (Swordsman), target faces, bales, stands and a bow rack (Ranger), focus stones and a lectern (Mage), a yard fence and spectator benches.
- **Budget:** about 35.3k triangles as placed; every repeated item is an instance of one mesh.
- **Validation:** full regression passes; no clash with accepted buildings; hook envelopes, NPC reservations, festival-lantern reservations, the MQ05 line of fire and door approaches stay clear; no floating items; walk-blocking collision stays off the routes; no z-fighting in the new kit; existing approved materials only.
- **Open (D1–D7):** foliage colour, surfacing delivery in Studio (terrain paint or flush meshes), density, gathering-tree form, the elevated 40 target sitting above its seat pad, greybox station pads left undressed, extra props (well, signpost, awnings).
- **Status:** submitted for director review; checkpointed locally. Whisperwood Forest waits for approval. Studio and 4C remain paused.

## 2ah. Lumen's Rest environment dressing acceptance (2026-12-04)

**Director, 2026-12-04:** Lumen's Rest environment dressing r1 accepted as submitted (§2ag).
- **Accepted with the build:** ground surfacing (plaza flagstones, cobbled road, dirt lanes and yards), street lanterns, benches, fences and low walls, working props, vegetation, the gathering tree in its placeholder envelope, and the practice-range dressing for the three trials; about 35.3k triangles, all repeated items instanced.
- **Validation:** full regression passes; the accepted master is checkpointed locally.
- **Still open (D1–D7):** foliage colour, surfacing delivery in Studio, density, gathering-tree form, the elevated 40 target, greybox station pads, extra props.
- **Next:** Whisperwood Forest awaits director direction. Studio and 4C remain paused.

## 2ai. Lumen's Rest complete texturing pass r1 submitted (2026-12-04)

**Director brief, 2026-12-04:** complete the texturing of Lumen's Rest in the Blender master.
- Apply the approved Evernight materials everywhere, reusing the library without recreating approved textures, and correct UVs.
- Create new seamless, Roblox-compatible textures (with normal and roughness maps) for terrain and natural surfaces, with natural transitions.
- Leave no visible placeholder; preserve geometry, terrain, markers and routes; optimize reuse.
- **Built (ENV-M1 TX r1):**
  - Buildings and interiors keep the approved procedural material instances.
  - A new Map 1 environment texture library (19 tileable sets, Color/Normal/Roughness): grass, meadow, dirt, soil, rock, slate, sand, snow, cobblestone, bark, foliage, pine needles, grass blades, produce, straw, sackcloth, banner cloth, petals, water.
  - The terrain materials keep their names and painted faces (the Studio terrain-paint reference) but share one blend shader, so painted surfaces meet in ragged, natural transitions instead of block edges.
  - Lanes and the road fade softly into the terrain.
  - Concept placeholders on foliage, herbs, straw, textiles, banners and flowers are replaced; tree trunks use bark.
  - The practice-range pads, ring, firing line, target boards and class displays use approved stone and boards, with geometry and names unchanged.
  - Identical duplicate approved material copies are merged: visible materials 72 to 45.
- **Validation:** full regression passes; no visible placeholder material remains in the village; geometry unchanged.
- **Visual review:** colour and edge corrections applied. Director viewport concern about the infirmary checked: unchanged from the accepted build (viewport display only).
- **Open (D1–D7):** palette and tile sizes, foliage cards, sign paint, display racks, the coplanar instructor pad (pre-existing), Whisperwood placeholders (out of scope), Studio delivery and baking.
- **Status:** submitted for director visual approval; checkpointed locally. Studio and 4C remain paused.

### 2ai.1 r1.1: infirmary z-fighting correction (2026-12-04)

- **Report:** the director saw z-fighting on the C1 infirmary, which also looked untextured in the viewport.
- **Cause:** 24 plaster-infill faces sat flush, facing the same way, with timber-frame faces: four at the end-wall panels and twenty at the upper window reveals. This came from the accepted C1 geometry.
- **Fix:** those faces now sit 0.08 studs behind the timber. Nothing else changed.
- **Check:** the re-audit no longer reports the plaster/timber overlap, and the full regression passes. Checkpointed locally as r1.1.
- **Textures:** the infirmary uses exactly the same approved materials as the other buildings. In Blender's Solid view, every building's procedural materials appear as flat colours; the textures show in Material Preview or a rendered view. No renders were made, per the director.
- **Status:** r1.1 submitted for visual approval.

## 2aj. Lumen's Rest complete texturing pass acceptance (2026-12-04)

**Director, 2026-12-04:** Lumen's Rest texturing r1.1 accepted (§2ai, with the infirmary z-fighting correction in §2ai.1).
- **Accepted with the build:**
  - approved procedural materials kept on buildings and interiors;
  - 19 new seamless environment texture sets (Color, Normal, Roughness);
  - the shared terrain blend shader with natural transitions;
  - soft lane and road edges;
  - placeholders replaced;
  - range and display greybox in approved stone and boards;
  - visible materials reduced from 72 to 45;
  - the infirmary plaster recess.
- **Validation:** the full regression passes. The accepted master is checkpointed locally.
- **Still open (D1–D7):**
  - palette and tile sizes;
  - foliage cards;
  - sign paint;
  - display racks;
  - the coplanar instructor pad;
  - Whisperwood placeholders;
  - Studio delivery and baking.
- **Next:** Whisperwood Forest awaits director direction. Studio and 4C remain paused.

## 2ak. Whisperwood Forest WF-01 r1: vegetation and natural-asset library submitted (2026-12-04; superseded by r2, §2al)

**Director brief, 2026-12-04:** begin the Whisperwood vegetation and natural-asset library in the accepted master. It should cover:
- reusable trees with organic trunks, branching silhouettes, bark and layered foliage;
- variants, logs, roots, rocks, bushes, ferns, ground plants and debris;
- instancing, leaf cards, shared materials, atlases and LODs;
- R15 navigation, combat visibility and Roblox performance in mind.

Preserve Lumen's Rest and the Whisperwood greybox, don't replace the forest or implement encounters, and submit r1 before large-scale placement.

**r1:**
- **Library:** 37 original procedural assets, in a library collection staged off-map and excluded from world renders:
  - six broadleaf trees (oak, beech, sapling) and three conifers, with LOD1 and LOD2;
  - a snag, logs (including a hollow log), stumps and roots;
  - boulders, an outcrop, a slab and a stone scatter;
  - bushes, ferns, grass, flowers, clover and rosettes;
  - litter, twigs, a branch pile and mushrooms.
- **Triangles:** about 35.7k in total at LOD0; the largest asset is about 4.4k.
- **Materials:** three new Roblox-ready 1024² materials, each with Color, Normal (OpenGL) and Roughness maps. They are an alpha leaf-card atlas, a banded bark atlas (bark, mossy bark, end-grain and fungus cells) and a banded rock atlas. The TX foliage materials are reused for the LOD2 crown hulls.
- **Collision:** boxes on trunks, logs, stumps and rocks only. Foliage and ground cover don't collide. Broadleaf crowns start above armoured R15 height.
- **Test scene:** a separate copy of the master. A Lower Whisperwood patch along the main route is dressed with about 1,265 instances, keeping clear of routes, encounter discs, markers and water. The master's greybox, routes, terrain, encounter volumes, markers and reservations are unchanged.
- **Validation:** the full regression passes. The master and test scene are checkpointed locally.
- **Budgets:** the vegetation budgets are proposals.

**Open (D1–D7):**
- palette and density;
- budgets and LOD distances;
- species mix and landmark trees;
- collision policy;
- the full-forest placement approach;
- leaf cards versus hulls at distance;
- Studio delivery.

**Status:** superseded by r2 (§2al). Originally submitted for director visual approval before large-scale forest placement. Studio and 4C remain paused.

## 2al. Whisperwood Forest WF-01 r2: Lumen's Rest assets reused (2026-12-04; accepted 2026-12-05, §2am)

**Director direction on r1, 2026-12-04:** reuse the assets used for Lumen's Rest.

**r2:**
- **Lumen's Rest kit reused:** the library now links the same accepted mesh data as the Lumen's Rest dressing. No new geometry was made for these assets:
  - the oak, pine and young-tree kits;
  - the bush kit and the COT-001 shrub;
  - the grass tuft and the blue and cream flower clumps.
  - They keep their approved M1E materials (bark, foliage, pine needles, grass blade, petals).
  - In the test scene, oaks and pines are scaled up to about 1.6–1.7 so the forest reads taller than the village. The young tree's crown sits below armoured R15 height, so it is kept off routes.
- **r1 assets superseded:** the r1 procedural trees, conifers, bushes, grass, flowers and leaf ground cover (18 entries) are hidden and tagged as superseded. Nothing was deleted.
- **Gap assets retextured:** Lumen's Rest has no deadwood or rocks.
  - The r1 snag, logs, stumps, roots and branch pile now use the Lumen's Rest bark material.
  - The r1 rocks use a material instance of the TX-approved rock texture set.
  - UVs were re-projected at the Lumen's Rest texel scale. The r1 moss and end-grain detail are gone.
  - Ferns, leaf litter, twigs and mushrooms keep the WF-01 atlases, because Lumen's Rest has no equivalent.
- **Library:** 27 active entries, about 7.0k LOD0 triangles in total.
- **Test scene:** a separate file, the same patch and placement rules as r1. It has about 1,140 instances and about 72k triangles if all drew at LOD0 (r1: about 259k), from 32 unique meshes.
- **Validation:** the full regression passes. The master and test scene are checkpointed locally, and the r1 package is kept.

**Open:**
- whether the three Lumen's Rest tree meshes are enough for the whole forest, or more variants in the same style are needed;
- keep or replace the WF-01 atlases for ferns and debris;
- keep or remodel the r1 deadwood and rocks;
- collision, placement approach, LOD distances and Studio delivery, as in r1.

**Status:** accepted 2026-12-05 (§2am).

## 2am. Whisperwood Forest WF-01 r2 accepted (2026-12-05)

**Director:** r2 approved as submitted. The Whisperwood library now reuses the Lumen's Rest kit, with r1 deadwood and rocks in Lumen's Rest materials and the WF-01 atlases for ferns and debris. The accepted master and test scene are checkpointed locally; they are identical to the submission.

**Still open:** tree variety beyond the three Lumen's Rest meshes, the fern and debris atlases, a deadwood and rock remodel, collision, the placement approach, LOD distances and Studio delivery.

**Next:** forest placement started 2026-12-05 (§2an). Studio and 4C remain paused.

## 2an. Whisperwood forest placement WF-02: Lower Whisperwood (W-A) r1 submitted (2026-12-05; accepted, §2ao)

**Director, 2026-12-05:** start forest placement, region by region, beginning with Lower Whisperwood.

**r1:**
- **Placement:** W-A is dressed in the master with instances of the accepted WF-01 r2 library. There is no new geometry or material. Assets with collision get a matching collision-box instance.
- **Placeholder:** the W-A placeholder canopy is hidden in place, not deleted. It also serves as the density mask: dense forest where it stood, sparse trees and meadow cover in the open.
- **Rules:**
  - every item's full footprint, tree crowns included, stays off the route surfaces and out of the encounter discs;
  - no trees, deadwood or rocks inside the E1 clearing;
  - marker clearances kept, no placement in water, and a slope limit for large items.
- **Result:**
  - about 5,640 instances, including about 480 trees (oak, pine, young, snag);
  - understorey, deadwood, rocks and ground cover;
  - about 394k triangles if all drew at LOD0, from 32 unique meshes.
  - The densities are proposals.
- **Unchanged:** routes, terrain, encounter volumes and reservations, markers, hooks, Lumen's Rest and the other regions' placeholders.
- **Validation:** the full regression passes on the placed master. The master is checkpointed locally before and after placement.

**Open:**
- W-A density and the open/canopy balance;
- softening the canopy edges;
- the order of the next regions (proposed: W-B, W-F, W-E, W-D; the Great Oak landmark separately);
- per-region Roblox budgets, which need Studio validation.

**Status:** accepted 2026-12-05 (§2ao).

## 2ao. Whisperwood forest placement WF-02: W-A accepted; W-B to W-F r1 submitted (2026-12-05; accepted, §2ap)

**Director, 2026-12-05:** W-A r1 approved as submitted; continue with the rest of the forest.

**r1 (W-B to W-F):**
- **Placement:** the same placer, library and rules as W-A, region by region:
  - W-B Mossling Grove;
  - W-C Great Oak, keeping a glade around the landmark;
  - W-D Collapsed Lookout, keeping clear of the ruin and the rope bridge;
  - W-E Hidden Stream;
  - W-F Upper Whisperwood, keeping clear of the Forgotten Watchpost.
- **Placeholders:** each region's placeholder canopy is hidden in place, not deleted.
- **Result:** with W-A, the whole forest has about 16,000 instances, including about 1,300 trees. That is about 1.08M triangles if everything drew at LOD0, from 32 unique meshes and 9 materials. The densities are proposals.
- **Not placed:**
  - the W-R ravine, which has no canopy placeholder;
  - the V-G Old Ward Gate strip, part of the village approach, whose placeholder is unchanged.
- **Unchanged:** routes, terrain, encounter volumes and reservations, combat clearings, markers, hooks, ruins, crossings, the Great Oak placeholder and Lumen's Rest.
- **Checkpoints:** the W-A accepted and whole-forest submitted masters are checkpointed locally.

**Open:**
- whole-forest density;
- canopy edges;
- the Great Oak landmark build;
- ravine and V-G dressing;
- Roblox budgets, LOD and streaming, which need Studio.

**Status:** accepted 2026-12-05 (§2ap).

## 2ap. Whisperwood forest placement accepted (2026-12-05)

**Director:** W-B to W-F r1 approved as submitted. With W-A (§2an), the whole Whisperwood forest placement is accepted as the Blender forest baseline. The accepted master is checkpointed locally and is identical to the submission.

**Still open:**
- whole-forest density;
- softening the canopy edges;
- the Great Oak landmark build (W-C still has the placeholder trunk and crown);
- dressing for the ravine and the V-G strip;
- Roblox budgets, LOD and streaming, which need Studio.

**Next:** the Great Oak landmark (§2aq). Studio and 4C remain paused.

## 2aq. Whisperwood WF-03 r1: Great Oak landmark submitted (2026-12-05)

**Director brief, 2026-12-05:** an ancient, enormous oak for W-C. It should have:
- a broad canopy, a massive twisting trunk, exposed roots, thick branching and subtle moss;
- the established tree design and approved forest materials;
- a welcoming but mysterious MQ08 clearing;
- reusable branches, LODs and simplified collision.

Replace only the placeholder trunk and crown. No effects, mechanics or other structures.

**r1:**
- **Design:** the accepted Lumen's Rest tree design at landmark scale, about 56 studs tall with a crown about 55 studs across, within the placeholder footprint and the forest's glade margin.
  - The trunk is massive and twisting, with buttress ribs.
  - Seven exposed roots avoid the north sector, which holds MQ08c and its camera reservation.
  - Eight forked limbs carry a broad canopy of reused Lumen's Rest oak crown masses.
  - There are subtle moss pads.
- **Reuse:** one shared root mesh, one shared limb mesh, the reused Lumen's Rest crown mesh and one moss-pad mesh. Only the trunk is unique.
- **Materials:** approved materials only (Lumen's Rest bark and foliage, plus the WF-01 bark atlas moss cell). No new material.
- **Triangles:** about 7.5k at LOD0, 3.0k at LOD1 and 0.5k at LOD2.
- **Collision:** a trunk box and four low, walkable root boxes.
- **Preserved:** the placeholder trunk and crown are hidden in place, not deleted. The W-C forest placement, terrain, paths, markers, encounter areas and reservations are unchanged.
- **Validation:** a dedicated check finds no geometry in the MQ08c camera reservation, the MQ08 approach volumes or the validation walk, near the MQ08 markers, or over routes. The full regression passes. The master is checkpointed locally before and after.

**Open:**
- overall scale;
- the amount of moss;
- LOD distances and Studio delivery;
- MQ08 clearing dressing.

**r1.1 (director, 2026-12-05: connect the branches to the trunk geometrically):**
- Every limb now starts on the trunk's centre line, with its base buried inside the trunk, and swells into a branch collar where it leaves the bark. The trunk top tapers into the limb cluster. The two uppermost limbs were lowered slightly.
- At LOD0 and LOD1, every limb's base ring lies inside the trunk mesh.
- Triangles are about 7.8k / 3.2k / 0.5k.
- MQ08 clearances and the full regression pass, and the master is checkpointed locally.

**Status:** accepted 2026-12-05 (§2ar).

## 2ar. Whisperwood WF-03 Great Oak r1.1 accepted (2026-12-05)

**Director:** r1.1 approved as submitted. The Great Oak, with its limbs connected to the trunk, is the accepted W-C landmark in the Blender master. The accepted master is checkpointed locally and is identical to the submission.

**Still open:**
- overall scale and the amount of moss (kept as submitted unless the director revisits them);
- LOD switch distances and Studio delivery, which need Studio;
- MQ08 clearing dressing;
- the r1 notes: open root tips at the ground and faint trunk banding near the base.

**Next:** awaits director direction. Studio and 4C remain paused.

## 2as. Whisperwood WF-04 r1: environmental dressing submitted (2026-12-05)

**Director brief, 2026-12-05:**
- dress the Great Oak clearing and keep the MQ08 space;
- dress the ravine and the crossing approaches;
- make a natural transition from the Old Ward Gate into Lower Whisperwood;
- soften the straight canopy edges;
- texture the remaining unfinished natural surfaces.

Reuse approved assets, keep everything accepted, keep combat and navigation clear, and avoid new assets and over-decoration. No ruin construction.

**r1:** about 4,100 new instances of the accepted WF-01 r2 library, with no new geometry and no new material.
- **Great Oak clearing:** roots, rocks, deadwood, ferns, grass, flowers and litter around the oak, with bushes only at the clearing edge. The trunk foot is repainted to bare soil in the terrain-paint reference (elevations unchanged). The MQ08c camera reservation, the MQ08 approach volumes, the validation walk and the area round both MQ08 markers stay open.
- **Ravine:** rim trees and bushes, rocks seated into the slopes, boulders and logs on the floor out of the water, ferns and grass, and extra dressing at both ends of each crossing.
- **Gate transition:** the V-G placeholder canopy is hidden in place. A meadow at the gate becomes forest where Lower Whisperwood begins, with a tree-free glade around the gate opening.
- **Canopy edges:** additive only, so the accepted forest is unchanged. An irregular band 3–18 studs wide of young trees, oaks, pines, bushes and ground cover breaks up the straight placeholder edges.
- **Textures:** the scenery ring's slopes get the approved rock texture by slope, and the placeholder log bridge gets the approved bark. Playable terrain was already textured.
- **Load:** about 0.28M LOD0 triangles and about 500 collision instances added. Whisperwood is about 1.37M LOD0 triangles if nothing used LOD; Roblox budgets need Studio.
- **Validation:** placement rules and a dedicated MQ08 check pass, and the full regression passes. The master is checkpointed locally before and after.

**Open:**
- edge-band density;
- gate meadow depth and glade size;
- the amount of ravine rock;
- MQ08 clearing detail;
- the ring's rock blend angle;
- Roblox budgets.

**r1.1 (director, 2026-12-05: connect the log bridge to the terrain; put the gate on the base ground):**
- **Log bridge:** the flat placeholder is hidden in place. Three faceted logs in the approved bark now run rim to rim along the main route at a 15° grade, with their tops flush with the ground at both heads and their ends buried in the rims.
- **Gate:** the slate pad painted under the Old Ward Gate in the terrain-paint reference now takes the surrounding ground. Gate geometry and elevations are unchanged.
- The full regression passes, and the master is checkpointed locally.

**r1.2 (director, 2026-12-05: the stone path should follow and cover the Lumen's Rest dirt trail):**
- The cobble road is extended over the dirt-trail band beside it, between the road and the east low walls, from the square to the gate threshold. The dirt faces move into the cobble surface, the small gaps are filled and the edge fades are recomputed.
- West lane junctions stay dirt, and the gate keeps the base ground.
- The full regression passes, and the master is checkpointed locally.

**Status:** accepted 2026-12-05 (§2at).

## 2at. Whisperwood WF-04 r1.2 accepted (2026-12-05)

**Director:** r1.2 approved as submitted. The WF-04 dressing is the accepted Blender baseline: the Great Oak clearing, the ravine and its crossings, the Old Ward Gate transition, the softened canopy edges and the ring and log-bridge textures, with the log bridge connected, the gate on the base ground and the stone road covering the Lumen's Rest dirt trail. The accepted master is checkpointed locally and is identical to the submission.

**Still open:**
- edge-band density;
- gate meadow depth and glade size;
- the amount of ravine rock;
- MQ08 clearing detail;
- the ring's rock blend angle;
- Roblox budgets, LOD and streaming, which need Studio.

**Next:** awaits director direction. No ruin construction, Studio or 4C.

## 2au. Whisperwood WF-05 r1: Collapsed Lookout submitted (2026-12-05)

**Brief (director, 2026-12-05):** build the Collapsed Lookout in W-D on the accepted WF-04 baseline: an abandoned stone-and-timber lookout, partly collapsed, reclaimed by the forest and still recognisable. Keep terrain, vegetation, routes, encounters, ruin footprints, quest markers and reservations. Give player access only where the approved quest design needs it. Use modular, efficient geometry with simplified collision and LODs, and no inaccessible interiors. Do not build the Forgotten Watchpost or the Sanctuary.

**Layout:** the extracted C1-ARCH-B05A ruin plan is kept module for module.
- **Tower:** a square tower shell on the south-west pad; the south-west pier becomes its buttress.
- **West wall:** the ruin wall with the 11-wide arch (spring height as extracted) between the piers.
- **North and east walls:** a low north wall with a collapsed gap, and a broken east wall.
- **Lower platform:** the south-east low block becomes a stone terrace with a broken parapet and steps up from the court. A climbable stair stump against the tower ends at a broken landing (production plan: "a fallen tower with a climbable stair stump").
- **HD04:** the north-east pad stays open for HD04, reached from the end of the optional route through the east gap.
- **Tower access:** none. It is a closed shell whose doorway and windows are shallow niches; the doorway is blocked by collapse, and the lookout is out of reach.

**Components (concept A–F):**
- **Roof:** collapsed slate pyramid roof, intact on two sides, with exposed and snapped rafters on the fallen half.
- **Platform and tower:**
  - a cantilevered plank lookout platform with railing and brackets, its north-east third fallen;
  - an upper tower with arched openings under a string course;
  - a mid tower with slit windows, quoins and a plinth.
- **Gallery:** a leaning timber gallery on the tower's north face, collapsing toward the breach.
- **Base:** the arch wall with voussoirs, rubble piles placed by hand, fallen timber and slates, and paving remnants.
- **Ground:** the terrain paint under the ruin becomes an old cobbled floor with soil and grass (elevations unchanged).
- **Overgrowth:** ivy, moss and WF-01 library vegetation, including two young trees in the court.
- **Banner:** a tattered banner in a faded-red hue variant of the approved banner cloth.

**Materials:** approved materials only (M1MI_ stone, timber and slate instances, the M1E moss cell and foliage, the banner-cloth variant). The geometry is original and there are no new textures.

**Load (proposal):**
- **Triangles:** about 15.5k for the ruin plus about 36k for 402 library instances, so about 52k at LOD0, inside the concept's estimate. LOD1 is about 2.1k and LOD2 about 0.6k.
- **Collision:** 26 simplified boxes for walls, the terrace and the steps.
- **LOD distances:** 0–60, 60–150 and 150–300 studs. The billboard and Roblox budgets need Studio.

**Validation:**
- The HD04 marker and approach volume, the walk from the route to HD04, routes, encounter discs and the accepted forest are all clear.
- The ARC proxy is hidden in place, not deleted.
- The full regression passes, and the master is checkpointed locally before and after.

**Open:**
- the concept's metric scale against the extracted layout;
- the stair stump and terrace as the only raised access (confirm against the HD04 quest design);
- the banner hue variant and the missing emblem;
- ivy built as foliage cards;
- the amount of damage;
- Roblox budgets.

**Status:** submitted for director visual approval.

## 3. World structure

| Region | Name | Role |
|---|---|---|
| V | Lumen's Rest | Village: 12 structures, square, training grounds; MQ01–MQ05, SQ01–SQ04, HD01–HD02 |
| V-G | Old Ward Gate | Village exit; MQ06 departure |
| W-A | Lower Whisperwood | MQ06 investigation and gathering; E1 (MQ07) |
| W-B | Mossling Grove | E2 (MQ08) |
| W-C | Great Oak | MQ08 voice and cinematic |
| W-D | Collapsed Lookout | Optional; HD04 |
| W-E | Hidden Stream | Optional; SQ05 and E4 |
| W-R | Ravine crossings | Main and optional crossings |
| W-F | Upper Whisperwood and Forgotten Watchpost | E3 and Rowan (MQ09) |
| S | Forgotten Sanctuary | MQ10–MQ12: forecourt, inner court, open-sky fracture chamber, crisis arena, emergency passage, Nexus departure point |
| Ring | Scenery ring | Non-playable silhouettes and natural boundaries |

**Rules:**
- Each region is a separate collection and is independently exportable. A region may hold several meshes and export subdivisions.
- The whole map is never combined into one runtime mesh.
- Supporting collections: terrain reference, gameplay markers, collision proxies, cinematic reservations, export preparation and archived references.

## 4. Chapter 1 quest-world requirements (revision for the approved direction)

The narrative baseline v1.0 (`index.html` → `section#story`) is preserved, except for the MQ03–MQ05 class progression the director revised on 2026-12-04 (§2p). This section records the *spatial* requirements.

| Quest | Original objective (v1.0) | Approved spatial direction | Pending |
|---|---|---|---|
| MQ03 The Hunter's Oath | Register, confirm existing class, verify Aether signature, receive credentials | **Revised (§2p):** register with Seren at the Hunter Association (registration counter, noticeboard, waiting area; no assessment chamber or machinery). Then a **practical class trial** at the existing practice range under Aldren: the player temporarily tries Swordsman, Ranger and Mage and **chooses** a class. The trial never assigns or restricts the choice | Quest contract and trial loadouts: Main Development; marker assignments proposed, pending director; session-only trial-class state (new, not built) needs director authorization; Ranger and Mage not yet implemented; objective and dialogue wording: director |
| MQ04 A Hunter's First Weapon | Collect and equip the approved class weapon | The forge provides **three active weapon displays** (longsword, bow, staff) and three inactive reservations. Garrick issues the **permanent** starter equipment of the class chosen in the MQ03 trial | Ranger and Mage starter weapons follow their own asset gates |
| MQ05 The Weight of a Weapon | Practice class attacks, defence, movement and recovery | The same training range (melee, ranged and magic stations) also hosts the MQ03 class trial; MQ05 practises the chosen class. Reserved stations stay simple placeholders that need no new equipment | Space dimensions checked against COMBAT-001 Rev 2.1 |
| MQ12 The Unwritten | Navigate Remembrance, Erasure and Displacement; enter the emergency passage; confirm Nexus arrival | Static spaces: crisis arena, echo and hazard reservations, emergency passage, **Nexus departure point**. The arrival point is reserved through a contract with Nexus Development | Mechanics, System manifestation and transfer: documented placeholder dependencies |

All other quests keep the R3 quest-world mapping summarized in the GBX-01 audit.

## 5. Departure and arrival contract (reserved, not implemented)

| Field | Chapter 1 side | Nexus side |
|---|---|---|
| Marker | `C1_S_NexusDeparture` (stable ID, at the emergency passage) | **Provisional** placeholder `NEX_ARR_Chapter1`. No arrival ID is reserved; the only candidate is a NEX-001 Stage A validation marker in the south district (Stage A unmerged). Neither its position nor the orientation correction it needs is an approved implementation value. Final marker, orientation and transfer contract: director and Nexus Development |
| Direction | One-way, per character, no normal return (`design/TUTORIAL_AND_SYSTEM.md`) | Receives the displaced player; the attendant notices the unscheduled transfer |
| Saves | After escape, and after successful Nexus arrival (narrative v1.0) | — |
| Implementation | **Not implemented.** No teleport, no transfer script | No change to the Nexus project |

## 6. Constraints

- No narrative redesign.
- No arbitrary map enlargement. The historical 2–3 minute traversal target alone does not justify enlarging the map.
- Approved world decisions are not reopened.
- Boundary enlargements or significant route changes go to the director before implementation.
- No final textures, vegetation assets, baked lighting or decorative art in GBX-03.
- No Roblox import or export of production geometry.
- No changes to the active Studio world.
- Blender inspection never stands in for Roblox runtime validation of collision, streaming, camera or performance. Those belong to GBX-05.
