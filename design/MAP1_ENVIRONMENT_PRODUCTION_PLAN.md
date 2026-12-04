# Map 1 Chapter 1: environment production plan (summary)

**Status:** r1 submitted 2026-12-04 for director review. **No mass asset production has started.**
**Authority:** director, "Map 1 development priority change" (2026-12-04; `MAP1_WORLD_SPEC.md` §2h).
- The complete Chapter 1 environment is built in Blender before full Roblox Studio integration.
- GBX-04 Stage 4C is paused, including its conditional staging-import authorization. Its tooling, data, checkpoints and validation evidence are preserved.

**Privacy:** the full plan, the asset audit, the overview renders, coordinates, local paths and file hashes are kept local. This page summarizes them.

**Not authorized:** Roblox Studio access, imports, publishing, Nexus changes, PR merges, and mass asset production before review.

## 1. Baseline and preservation

- **Master:** the accepted GBX-04 Stage 4A r3 Blender master. It must grow into the entire visually complete Chapter 1 world.
- **Preserved without change:** world boundaries, quest routes, encounter reservations (E1–E4), the 55 story markers, the 32 construction reservations and coordinate conventions (MAP1-XFORM-1.0).
- **No map enlargement.**
- **Hybrid runtime (LD-2 C):**
  - terrain and water are represented visually in Blender for review;
  - Roblox-native terrain and water may be reconstructed at integration;
  - the Blender terrain is not a mandatory single-mesh export.

## 2. Current state (audit, 2026-12-04)

| Area | State |
|---|---|
| Master | 436 objects, flat greybox materials, no linked library assets |
| Village | 12 structures plus the lantern tower as solid shells with roof slabs; interior planning blocks from the R3 fixture |
| Gothic sites | Old Ward Gate, Forgotten Watchpost, Collapsed Lookout and Forgotten Sanctuary as merged greybox proxies of 184 extracted ARC placements |
| Vegetation | Placeholder canopy masses on a regular grid |
| Terrain and water | Generator heightfield reference with Roblox terrain material classes as flat colours; water reference surface |

**Overview renders:** 15 region and world views plus 10 eye-level walkthrough views of the current master are kept local.

## 3. Asset library audit

- **Gothic architecture ARC-001–009:** approved and Roblox-integrated. They cover walls, pointed arches, pillars, stained glass, grand entrance, floors, stairs, vaulted ceilings and balustrades.
  - ARC-001–005 geometry is locked.
  - Backlog B-01–B-10 is registered but not authorized.
  - **No ruin or damage variants exist.**
- **Domestic Village Batch 001 (DOM-001–020 + DOM-AX):** released and locked. Shells, roofs, openings, stairs, partitions, ceilings, porches and entrances; 8 reference buildings.
  - DOM-009-REV is registered (a single door for the armoured R15 envelope), with DOM-009 preserved.
  - Limits: unsupported junctions D-46/D-47.
  - L3 backlog: D-20 glazing, D-31–D-37 roofs, fabrics, coffered ceilings, lanterns and banners.
- **Environment, vegetation, props, furnishings, water, bridges and story uniques:** **none exist.**

## 4. Proposed production standards (for approval at M0)

1. **Reuse first.** Every structure is assembled from approved DOM and ARC modules. A new asset needs a registered gap.
2. **Linked instances.** The master links locked library modules and never edits approved sources. Revisions get new IDs or revision folders.
3. **Texel density.** 54 px/stud and 1024 atlases (Village Batch 001 standard). Landmarks may use tiling materials and trim sheets.
4. **Materials.** Roblox-compatible PBR (SurfaceAppearance colour, normal, roughness, metallic), under the shared-atlas, bake-isolation and artistic texturing standards.
5. **Geometry budgets.** Calibrated at M0 on an assembled test block against the approved assets. The Roblox mesh limits are checked in current documentation. **No figures are adopted before that.**
6. **Collision.** Collision definitions in the Village Batch 001 convention; visual meshes do not collide.
7. **Vegetation.** Authored clusters and density gradients shaped by routes and combat sightlines. **No grids.** Encounter canopy thinning is preserved.
8. **Review.** A fixed camera set per region, rendered in neutral and in the approved lighting-state previews (morning, afternoon, dusk, night, fracture).
9. **Region completion.** A region is complete only after the director's visual approval.

## 5. Regions

| ID | Region | Reuse | Main missing assets | Key dependencies |
|---|---|---|---|---|
| E01 | Lumen's Rest architecture and complete interiors | DOM kit, reference buildings | DOM-009-REV, interior furnishing set, infirmary, inn bedroom, inn ledger (HD02), lanterns, banners, night glazing | U-09 building allocation, D-46/D-47, furnishing concept |
| E02 | Village square, Unfading Flame, lantern tower and props | DOM kit, festival and Flame reservations | Unfading Flame monument (HD01), lantern tower, festival lanterns, square paving, gathering tree, SQ01 memorial | Flame and tower concepts, lighting |
| E03 | Hunter Association and class training grounds | DOM kit, R3 fixture layout, 7 station reservations | Registration desk, Aether instrument, noticeboard, forge yard, weapon displays ×6, dummies, targets, magic focus target | GAP-10, CGA-05 starter weapons |
| E04 | Old Ward Gate | ARC set | Ruin damage, rubble, overgrowth | Ruin family |
| E05 | Whisperwood terrain, paths and vegetation | Terrain reference, route network | Whole natural kit: trees, understorey, ground cover, logs, rocks, cliffs, path edging | Biome key art, budgets |
| E06 | Great Oak and landmarks | Knoll and landmark massing | Great Oak (unique), MQ08 fragments, HD03 carving, HD04 relic | Cinematic framing |
| E07 | Encounter clearings and exploration areas | E1–E4 reservations, Lookout ARC set | Low cover dressing, quest props, Silverleaf nodes, SQ05 evidence | Clearance re-validation |
| E08 | Hidden Stream and ravine crossings | Stream bed, waterfall ledge, pool, crossings | Waterfall and water visuals, bridges, cliffs, bank vegetation, hidden chest | Movement baseline (VR-4A-05) |
| E09 | Forgotten Watchpost and ruins | ARC set | Ruin damage variants, rubble, Watchpost beacon (unique), entrance features | ARC backlog B-02/B-04/B-05 |
| E10 | Forgotten Sanctuary and puzzle chambers | ARC set | Sealed doorway, mural (HD05), twelve-star emblem, Flame/Reflection/Void mechanisms, Mnemonic Seal dais, records, inscriptions | Concept set; puzzle logic is not specified |
| E11 | Fracture chamber and provisional Nexus departure | Static-space reservations | Chamber surfaces, emergency passage, departure point (static only; VFX out of scope) | MQ12 mechanics (U-03/GAP-11), Nexus contract |
| E12 | Background scenery and boundaries | Scenery ring | Far forest silhouettes, mountain materials, natural boundary dressing | Vegetation and atmosphere |
| E13 | Materials, textures, lighting previews and atmosphere | ARC and DOM material libraries | Terrain, vegetation and water materials; five lighting-state preview rigs; atmosphere | Lighting brief (B-10) |

The local plan gives every region all eight required items: existing assets, missing assets and revisions, design requirements, concept art, dependencies, assembly stages, visual acceptance criteria and Roblox optimization.

## 6. Proposed new asset families and revisions

- **Revisions** (registered, not silent edits):
  - DOM-009-REV;
  - DOM L3 backlog items (D-20, D-35, D-37);
  - ARC backlog items (B-01, B-02, B-04, B-05, B-06, B-09);
  - a new ARC ruin/damage family.
- **New families** (proposed IDs, placeholders only):
  - Whisperwood vegetation; hero trees; rocks and cliffs; water visuals; bridges; path edging;
  - village interior furnishing; village exteriors; festival dressing;
  - Association, forge and training props; merchant set; forest quest props;
  - village, ruin and Sanctuary unique assets; fracture chamber; scenery; material sets and lighting preview rigs.

Quantities come only from quests and reservations. **No gameplay values are invented.**

## 7. Proposed milestone sequence

| Milestone | Content | Exit |
|---|---|---|
| M0 Foundations | Library linking, review cameras, preview lighting rigs, terrain materials, budget calibration, concept briefs, revision registrations | Standards and briefs approved |
| M1 Gothic ruins | Gate, Watchpost, Lookout and Sanctuary exteriors re-assembled from linked ARC instances (100% approved reuse) | Ruins match the extracted layout |
| M2 Village shells | DOM shells, roofs and openings; tower massing; DOM-009-REV if authorized | Village silhouette approved |
| M3 Terrain and rock | Terrain material paint, paths, cliffs, rocks and water surfaces | Terrain renders reviewed |
| M4 Vegetation | Vegetation kit and authored Whisperwood dressing; clearance re-validation | Per-region approvals |
| M5 Village interiors and square | Interiors, square, Flame, festival, Association, forge, training, merchant | Village approved |
| M6 Landmarks and optional regions | Great Oak, discoveries, waterfall, bridges, chest, Watchpost beacon and damage | Region approvals |
| M7 Sanctuary | Sanctuary uniques and chambers, fracture chamber, departure point | Sanctuary approved |
| M8 Scenery and atmosphere | Scenery ring, boundaries, lighting-state previews | Lighting review set |
| M9 Whole-world audit | Continuity, readability, budget audit, marker and reservation regression, checkpoint | Whole world approved |

**Parallel work:** concept art starts at M0, and asset kits are produced in parallel with the M1–M3 assembly.

**Every milestone:** a regression of markers, reservations, encounter clearances and routes with the existing validation scripts.

## 8. Roles

- **Map 1 Design session:** master assembly, dressing, renders and regression.
- **Asset production session:** new families and revisions, each under director authorization.
- **Design & VFX:** lighting brief and VFX.
- **Roblox integration:** later, under separate authorization.

## 9. Decisions requested

1. The plan, regions E01–E13 and milestones M0–M9.
2. The production standards (§4).
3. Authorization of M0 and M1, which reuse approved assets only.
4. The concept-art route.
5. Registration of the new families and revisions.
6. The building allocation U-09.
7. The work split between sessions.
