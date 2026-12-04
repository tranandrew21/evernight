# Map 1 Chapter 1: ENV-M0 custom-world production foundations (summary)

**Status:** submitted 2026-12-04 for director review.
- Work has **stopped before M1 geometry**. No building geometry has been added to the Map 1 master.

**Authority:**
- Director, "Environment production M0 authorization" (2026-12-04; `MAP1_WORLD_SPEC.md` §2j).
- Plan r2 is accepted ([summary](MAP1_ENVIRONMENT_PRODUCTION_PLAN.md)).

**Privacy:** the full report, design sheet, drawings, renders, `.blend` files, coordinates, local paths and hashes are kept local.

**Restrictions observed:**
- GBX-04 Stage 4C stays paused.
- No Roblox Studio access, publishing, Nexus changes or PR merges.
- No DOM or ARC geometry.
- The Map 1 master was not modified; M0 used new files and copies only.
- All Blender and export checkpoints are preserved and verified.

## 1. Delivered

| Area | Result |
|---|---|
| Component library | A separate Map 1 component library built from an empty file: village, Gothic (empty until M2), interior, collision and LOD trees, plus calibration and test fixtures. It is linked into Map 1 files, never appended. |
| Collection hierarchy | New content lives only under `50_Environment`, organised by region, then site, then part (exterior, roof, openings, interior, furnishing, props, collision, LOD), with terrain, vegetation, rocks, water and dressing per region, and an archive for greybox shells. Proven in a linking test on a copy of the master. |
| Materials and UVs | A new original Map 1 PBR set of 8 materials (limewash plaster, oak, weathered oak, fieldstone, slate, oak shingle, wrought iron, leaded glass). Maps are colour, OpenGL normal, roughness and metalness, at 1024² tiling. Texel density is 54 px/stud, measured on calibration geometry at about 52–54 average. |
| Budget calibration | Measured on a full-detail original wall bay: timber wall about 650 tris per 100 studs², roof about 260 per 100 studs², window unit about 850, door about 700, chimney about 230. |
| Modelling and collision conventions | 1 unit = 1 stud. Each building is modelled in its plot frame. Silhouette detail goes in geometry and surface detail in normal maps. Visual meshes do not collide; each building gets a box collision set, and stairs collide as one ramp per flight. One LOD1 hull per building. Door leaves are separate pieces pivoted on the hinge. |
| Clearance tests | Exterior door, stair, headroom and aisle fixtures at R15 armoured scale all pass: door 6 × 9 with swept-armoured margin, stair 32° (riser 0.75), headroom 9.0, aisle 5.0. |
| Regression kit | Automated checks for: accepted-object identity, a new-data namespace, markers, reservations, NPCs, encounter objects and hooks, encounter clearances, route obstruction, plots with documented allowances, the transform contract, no DOM/ARC data (R-LIB), checkpoint and export hashes, and the 4C preserved list. Fault injection was caught. All checks pass on the master, the linking test and the C1 study copy. |
| R-LIB audit | The protected DOM, ARC, Village Batch and library folders are baselined and unchanged. No DOM/ARC data or libraries appear in Map 1 files. |
| Review rig | Fixed, building-relative cameras (front, sides, rear, top, eye, context, plus per-building extras) with neutral and morning preview lighting. These are previews, not Roblox lighting. |

## 2. Proposed budgets (calibrated; confirmed on C1 at M1)

| Class | Total | Per mesh | LOD1 | Collision | Unique textures |
|---|---|---|---|---|---|
| Cottage | 30k | 12k | ≤ 1.5k | ≤ 60 boxes | 1 set |
| Medium building | 45k (proposal) | 12k | ≤ 2.5k | ≤ 90 | 1–2 |
| Large building | 70k (proposal) | 12k | ≤ 4k | ≤ 140 | 2 |

**Basis:** the Roblox limit is 20,000 tris per mesh. Walls, openings, roof, porch, interior shell and furniture are separate meshes.

## 3. C1 infirmary concept and technical design (for review)

**Building:** an original timber-framed healer's house on a fieldstone plinth, with a steep half-hipped slate roof, an internal stone chimney and an open herb porch. It sits inside the approved plot, and the greybox door position and clear opening are kept exactly.

**Rooms:**
- treatment room, with entry, hearth and examination table;
- ward, with two cots, wash stand and screen;
- healer's workroom, overlooking the reserved herb garden.

**Clearance:**
- Interior openings are 5 × 9.
- Armoured paths are 5.0 wide from the porch to the ward and along the ward aisle.
- Headroom is 10.2 under the tie beams.
- Every design check passes.

**Package:**
- front, rear and side elevations;
- roof plan and section;
- ground plan with doors, windows, sightlines, furniture and circulation;
- herb porch and dressing;
- material and colour palette;
- R15 overlays;
- preliminary budget: about 27k estimated for the final building, against a 30k budget;
- neutral and morning study renders, from a concept model built in a separate copy of the master.

**Review items requested:**

| ID | Item | Options |
|---|---|---|
| P-EAVE | The deep eave extends slightly beyond the plot line | Accept, or use an in-plot fallback |
| P-PORCH | The herb porch extends beyond the plot front, with clear lane clearance kept | Accept, or use a door hood |
| H-RIDGE | Taller roof silhouette than the greybox; the footprint is unchanged | Accept, or lower the pitch |
| D-LEAF | Door leaf | Single leaf or a pair of leaves |
| W-ROOM | Workroom size, set by armoured clearance | Keep, or enlarge |
| I-PLINTH | Interior face of the plinth | Plaster the interior face |

## 4. Disclosure

During M0 setup, the 4C preserved-hash check found that the 4C preflight plan had drifted after preservation. The cause was the paused-status note added during the priority change.
- The file was restored to its preserved bytes.
- The note was moved, unchanged, to a separate pause-notes file.
- The check now passes, and no other preserved file was affected.

## 5. Decisions requested

1. Accept M0: standards, budgets, tests, regression kit, R-LIB audit and review rig.
2. Review the C1 design sheet and floor plan, and decide the six review items.
3. Confirm the interior doorway rule (≥ 5 × 9) and the cottage budget.
4. Authorize M1 construction of C1.
