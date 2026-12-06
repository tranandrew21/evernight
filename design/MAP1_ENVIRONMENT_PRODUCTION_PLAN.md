# Map 1 Chapter 1: environment production plan (summary)

**Status:** r2 **accepted** 2026-12-04, and M0 authorized (`MAP1_WORLD_SPEC.md` §2j). It supersedes r1.
- M0 was submitted for review ([summary](MAP1_ENV_M0.md)), and Cottage C1 (infirmary) is selected for M1.
- **No mass production has started, and no Map 1 building geometry has been built.**

**Authority:**
- Director, "Map 1 environment production plan r2: custom Blender-built world" (2026-12-04; `MAP1_WORLD_SPEC.md` §2i).
- The Blender-first priority change (§2h) stands, and GBX-04 Stage 4C stays paused.

**Privacy:** the full plan, renders, coordinates, local paths and hashes are kept local.

**Not authorized:**
- Roblox Studio access;
- publishing;
- Nexus changes;
- PR merges;
- mass production before r2 and the first-building direction are approved.

## 1. What changed from r1

- **Original world.** Every building, ruin, landmark and environmental structure is authored specifically for Chapter 1 in Blender.
- **No DOM or ARC assets.** DOM Village Batch 001 and ARC-001–009 assets are not imported, linked, instanced or used, and their dimensions do not constrain the new buildings. Both libraries are preserved unchanged.
- **Textures and materials may be reused (director, 2026-12-04).** The restriction covers geometry only. Approved Evernight texture and material sets are reused through Map 1 material instances (world spec §2l).
- **Original local components.** New modular components may be built for modelling efficiency, provided they are original to this Map 1 production.
- **Dependencies removed:** DOM-009-REV, the ARC backlog variants and the U-09 allocation.
- **Replacement milestone.** The old "Gothic ruins re-assembly" milestone is replaced by an **original-building proof of quality**.
- **Kept:** the 13 regional work packages E01–E13, the hybrid terrain runtime (LD-2 C) and the director's visual approval per region.

## 2. Preservation

The work continues from the accepted Stage 4A r3 checkpoint. The following are preserved:
- world layout and building plot allocations (centre, footprint, yaw, level);
- main and optional routes;
- the 55 quest markers, NPC reservations and 32 construction reservations;
- encounter areas E1–E4 and their validated clearances;
- MAP1-XFORM-1.0;
- checkpoint history.

Changes to footprints, gameplay clearances or routes need documented review first.

## 3. Revised production standards (summary)

1. **Original authorship.** Buildings are designed to their plots and narrative roles, not to a module grid. Original local components are construction aids only, and no two buildings share a configuration.
2. **Gameplay scale (binding).**
   - EVN-RIG-R15-r1 and its armoured envelope.
   - Player doors keep at least the greybox clear openings and pass a swept armoured-envelope check.
   - Clear armoured interior paths; walkable stairs; ceiling clearance.
3. **Organisation.**
   - Per-region and per-site collections (exterior, roof, openings, interior, furnishing, props, collision, LOD).
   - A separate Map 1 component library, linked into the master.
   - Greybox shells are archived, never deleted.
4. **Geometry budgets.** Calibrated at M0 per asset class and tested on the first building, using limits taken from current Roblox documentation. **No figures are adopted before calibration.**
5. **Materials.**
   - **Approved Evernight texture and material sets first** (timber, stone, plaster, roofing, metal), as Map 1 material instances: original appearance, texel density and scale kept; originals never modified; only coordinate plumbing changes so patterns follow the new geometry. New materials only where the library has a gap. (Director, 2026-12-04; supersedes the earlier "new Map 1 material set".)
   - Roblox-compatible output (colour, normal, roughness, metallic); texel density 54 px/stud, equal to the approved bake density.
   - Shared-atlas and bake-isolation standards apply.
6. **Collision.** Simple box and wedge collision per building; visual meshes do not collide.
7. **Optimisation.** Silhouette detail in geometry, surface detail in normal maps, instancing of repeated elements, separate interior and exterior meshes, LOD for distant buildings and trees.
8. **Review renders.** Front, side, rear, top-down, eye-level and interior views, in neutral and atmospheric (lighting-state preview) versions.
9. **Quality bar.** No placeholder geometry, empty interiors, repetitive grids or generic procedural layouts in completed regions.

## 4. Original building strategy

Lumen's Rest is a festival village "built around that light". It is younger and warmer than the ruins: timber, plaster, fieldstone, slate and shingle. Each plot gets its own design sheet, and a variation card records its plan shape, roof form, entrance, chimney and material mix.

**Interiors (director, 2026-12-04):** accessible interiors are built only for buildings with a meaningful gameplay or narrative purpose. Other buildings are non-enterable: closed doors, windows closed by curtains or shutters, and any service delivered from an exterior station (C1, world spec §2m).

| Plot(s) | Design direction (proposal) |
|---|---|
| Bellwyn Inn and bedroom wing | Common-room hall with a great hearth and gallery; a wing joined by an internal passage; a porch toward the square |
| Association outpost | The most formal building: a stone ground storey and a tall hall for the Aether instrument |
| Forge and yard | Open timber forge hall with a massive hearth and chimney, and a lean-to over the displays |
| Lantern tower | Stone base, timber belfry, lantern crown visible from Whisperwood |
| Cottages C1–C7 | Seven distinct houses: the infirmary (C1), Finn's garden house (C3), three small houses with different roof forms, and two different two-storey houses |
| Merchant | A bespoke caravan wagon, awning and counter |

## 5. Original Gothic architecture strategy

- **Spatial constraints.** The extracted ruin layouts (walkable floors, stairs, landings, heights, openings) and the encounter clearances are preserved. No earlier geometry or module dimension is reused.
- **Style.** An older, colder, monumental limestone architecture with original motifs: the twelve stars, flame, reflection and void.
- **Damage designed per site:**
  - **Old Ward Gate:** a surviving arch between collapsed walls.
  - **Collapsed Lookout:** a fallen tower with a climbable stair stump.
  - **Forgotten Watchpost:** the most intact ruin, with broken vault ends and a beacon platform.
  - **Forgotten Sanctuary:** forecourt, colonnade, sealed facade, damaged east tower, surviving aisle vault and an open-sky inner chamber.
  - **Fracture chamber:** static broken architecture.
- **Weathering.** Geometric damage plus moss, lichen and staining layers. Rubble is placed by hand.

## 6. Revised asset inventory and ownership

- **Map 1 Design session:**
  - Map 1 materials;
  - village and Gothic components;
  - 11 unique buildings plus the tower;
  - five Gothic sites;
  - story uniques: the Unfading Flame, the Watchpost beacon, the Sanctuary door, mural, emblem, mechanisms, seal dais and records, the hidden-discovery items;
  - lighting preview rigs.
- **Shared families: owner to be decided.** Interior furnishing, village, festival, Association, forge and training props, the merchant set, vegetation, rocks, cliffs, water, bridges and paths. They go to either the Map 1 session or the asset production session.
- **Design & VFX:** VFX and the lighting brief.

All IDs are proposed placeholders. Quantities come only from plots, quests and reservations.

## 7. Updated milestone order

| Milestone | Content |
|---|---|
| **M0 Custom-world production foundations** | Construction standards, component library and linking test, budget calibration, material strategy, collision plan, review render kit, regression kit, concept briefs |
| **M1 Original-building proof of quality** | One fully custom Lumen's Rest building that sets the visual standard |
| M2 Gothic proof and component set | Ruin language and components; Old Ward Gate as the proof site |
| M3 Terrain, rock and water | Terrain paint, paths, rocks, cliffs, water visuals |
| M4 Village buildings | Remaining buildings in batches, each from a design sheet |
| M5 Interiors, square and Flame | All interiors and furnishing; square, Unfading Flame and festival; Association, forge, training, merchant |
| M6 Whisperwood vegetation | Authored dressing per region; clearance re-validation |
| M7 Landmarks and optional regions | Great Oak, stream and waterfall, bridges, Watchpost and Lookout |
| M8 Sanctuary and fracture | Custom Sanctuary, uniques, fracture chamber, departure point |
| M9 Scenery, atmosphere and audit | Scenery ring, lighting previews, whole-world regression and checkpoint |

## 8. M1 first building (proposal)

**Recommended building:** Cottage C1, the infirmary (D-05).
- It represents the most common building type (seven of the twelve structures are cottages).
- Its story role gives the interior a purpose.
- It is small enough to finish to full quality quickly.

**Alternative:** the Bellwyn Inn. It has the highest profile but is the largest building, so it fits better in the first M4 batch.

**Proposed direction:**
- **Exterior and roof.** A fieldstone plinth, a timber frame with limewash, and a steep half-hipped roof with deep eaves, rafter tails, ridge and verge detail. A stone chimney and a covered herb porch.
- **Doors and windows.** A planked door with strap hinges, at least the approved clear opening, passing the armoured check. Shuttered windows.
- **Interior.** A treatment room, a ward room and a healer's room, with armoured clear paths.
- **Renders.** Neutral and morning-atmosphere views: front, sides, rear, top-down and eye level, plus interiors and a view from the square.
- **Report.** Measured geometry, materials and validation.

## 9. Preservation and regression

Checks run at every milestone and before and after each building or site:
- checkpoint hashes;
- markers, reservations and NPC reservations identical;
- encounter clearances re-checked;
- routes, including the hidden-chest route, still walkable;
- buildings inside their plots, with doors on the approved faces;
- armoured swept checks;
- transform round trips;
- export data reproducing from the accepted snapshot;
- the 4C preserved hash list still verifying.
- **New check R-LIB (v2, 2026-12-04):** no DOM or ARC geometry in the Map 1 master or library (linked, appended, named or traced), and the library files unchanged. Tagged instances of approved materials and unmodified approved texture images are permitted.

## 10. Decisions requested

1. Approve plan r2.
2. Choose the first building (C1 infirmary recommended, or the Bellwyn Inn) and approve its direction, including the concept route.
3. Authorize M0, then M1 once the direction is approved.
4. Decide who owns the shared families.
5. Confirm the ruin layouts as spatial constraints, with all geometry new.
