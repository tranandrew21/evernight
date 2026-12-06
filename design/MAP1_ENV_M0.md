# Map 1 Chapter 1: ENV-M0 custom-world production foundations (summary)

**Status:** M0 **accepted** 2026-12-04 (`MAP1_WORLD_SPEC.md` §2k). C1 design **Revision 2 submitted** 2026-12-04 for director review (§6 below).
- Work has **stopped before M1 geometry**. No building geometry has been added to the Map 1 master; M1 construction stays on hold until C1 r2 is reviewed.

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

## 2. Budgets (cottage budget and per-mesh ceiling approved 2026-12-04; medium and large remain proposals)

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

## 5. Decisions requested at M0 (decided 2026-12-04; see §6 and world spec §2k)

1. Accept M0: standards, budgets, tests, regression kit, R-LIB audit and review rig.
2. Review the C1 design sheet and floor plan, and decide the six review items.
3. Confirm the interior doorway rule (≥ 5 × 9) and the cottage budget.
4. Authorize M1 construction of C1.

## 6. M0 acceptance and C1 design Revision 2 (2026-12-04)

**Director decisions:**
- ENV-M0 accepted as complete.
- Standards approved: cottage budget 30,000 tris; per-mesh ceiling 12,000; minimum clear interior doorway 5 × 9; swept armoured R15 clearance mandatory; the Map-1-only component library and R-LIB checks preserved.
- C1: P-EAVE and P-PORCH conditionally approved (verify clearances); H-RIDGE approved subject to sightline and camera checks; D-LEAF paired doors, both leaves opening fully; W-ROOM revise; I-PLINTH plaster the interior face, fieldstone outside.

**C1 Revision 2 (concept; only the C1 design package changed):**

| Item | r2 response | Verified |
|---|---|---|
| P-EAVE, P-PORCH | Eave and 2.5-stud porch kept | No overlap with any plot, route, story marker, reservation or encounter area. The nearest lane is about 7.6 studs from the porch (r1 estimate about 7.0). |
| H-RIDGE | Taller roof kept | Village sightlines: none newly blocked (the lines C1 blocks are exactly those the greybox already blocks). Third-person camera occlusion unchanged versus the greybox. |
| D-LEAF | Two 3.0-stud leaves hung at the inner wall face; each opens 180° and folds flat to the front wall | No swing-envelope clashes; folded leaves outside every path and clear of the windows (front windows moved outboard). Both leaves give 6.0 clear (armoured swept 4.99); one leaf passes collision only, so the interaction opens both leaves. |
| W-ROOM | Workroom moved to the rear corner, entered from the ward aisle: 5.9 × 8.0 = 47.2 stud² (r1 27.5) | Clear floor 5.2 × 6.4 holds the armoured turning circle (Ø5.15); about 10.6 stud² of preparation surface; tall shelves and a medicine cupboard |
| I-PLINTH | Plaster lining on the interior face up to the plinth top | Fieldstone visible outside only |

**Plan:** treatment room and entry 99.0 stud², ward 92.8 (two cots, 8.8 × 5.2 armoured aisle), workroom 47.2. All interior doorways are 5 × 9; every circulation, furniture, doorway, hearth and window check passes.

**Package (local):** revised roof-off plan with furniture, circulation and R15 overlays; a new paired-door swing diagram; section; roof-off and exterior study renders showing the porch and roof silhouette.

**Budget:** estimated final building about 29.0k tris (r1 about 27.1k) against 30k; largest mesh group about 7.6k against the 12k ceiling. M1 furniture should be built to per-item caps to keep the margin.

**Regression:** every check passes on the study copy and the master checkpoints (signatures, namespace, markers, reservations, NPCs, encounters, routes, plots with documented eave and porch allowances, transforms, R-LIB).

**Gate:** M1 construction stays on hold until the director reviews C1 r2. No mass production, Studio access, Nexus changes, publishing or merges.

## 7. C1 Revision 2.1: visual corrections and material direction (2026-12-04)

**Authority:** world spec §2l. Concept study only; plan, rooms, openings (except W4), door, porch, ridge height and clearances unchanged.

| Item | r2.1 response |
|---|---|
| Wall–roof gaps | Sarking under the slates, rafters bearing on the wall plates, plaster wall-head closures on all four walls. No light escapes the roof void (0 of 174 test rays). |
| Roof wraps around | Full hip replaces the half-hip: the ends keep the approved 60° pitch and meet the plate like the long slopes; end eaves 0.5 (inside the plot); ridge height unchanged, ridge shorter. Hip caps, end fascias, rafter tails, jack and hip rafters. |
| Porch junction | Porch roof trimmed to the true valley; valley flashings, apron, ridge cap, barge boards; gable carried up to the roof. Near-coplanar faces removed (no z-fighting). |
| Partitions | Bevelled edges, oak head rail and end posts. |
| Timber textures | Grain, boards, slates and glass follow each member or roof plane at the approved scale. |
| Foundation | Continuous plinth runs, dressed quoins, dressed-slab threshold. |
| Workroom rack | Rails bear on the wall, partition and tie beams. |
| Window W4 | Removed (director); the ward keeps its other rear and end-wall windows. |
| Chimney | Fieldstone stack, dressed-slab cap, round pots. |

**Materials:** every C1 surface is a Map 1 instance of an approved Evernight material (DOM material library: oak, lime plaster, fieldstone, dressed quoin and slab, forged iron; approved slate, ridge and sarking; door boards; window glass; floor deck; chimney pot and soot). Instances change only coordinate plumbing (per-member pattern frames, object-space projection) and, in two cases, an exposed parameter; appearance, texel density and scale are as approved; sources are opened read-only. Not covered by the library: fabric (approved palette colour) and herbs (concept). Seven of the eight M0 materials are superseded; the M0 oak shingle stays in the M0 library because no approved shingle exists.

**R-LIB v2:** fails on geometry linked, appended, named after or traced to DOM/ARC, geometry node trees, untraced environment meshes, instances from unapproved sources, raw protected materials, orphan protected shader groups and prohibited images; permits tagged instances of approved materials and unmodified images from approved texture folders. Self-test: 7 cases, all as expected.

**Measures:** about 16.2k visual tris against 30k (largest object about 3.2k against 12k); roof void light leak 0; ridge height unchanged; plots, routes and all other regression checks pass on the study copy and the master.

**Package (local):** design sheet r2.1, full neutral and morning render set, r2 / r2.1 comparison sheets, inspection-fix renders, regenerated drawings.

**Gate:** M1 construction stays on hold until the director reviews C1 r2.1.

## 8. C1 Revision 2.2: scope reduction (accepted 2026-12-04)

**Authority:** world spec §2m. C1 is non-enterable, with an exterior healing station; accepted on completion.

| Item | r2.2 |
|---|---|
| Exterior | r2.1 architecture and approved-material instances unchanged (full hip roof, porch, chimney, frame, plinth, windows). |
| Entrance | Paired plank doors closed in the opening; decorative, no interaction; collision closes the gap. |
| Interior | Archived locally with the complete r2.1 package (rooms, paired 180° doors, furniture, racks, hearth, renders, drawings, scripts). Excluded from the production model. |
| Windows | Drawn linen curtains behind every window. |
| Porch | Flagstone floor over the existing porch footprint. |
| Healer station | Healer position in front of the doors, facing the approach; counter with remedies, tinctures, mortar, bandages and stoneware; herbs hung from a pole over the counter (clear of the approach); medicine shelf; supply crates and baskets; herb-leaf emblem on the existing signboard. |
| Exterior furnishings | Waiting bench, window planters, rain barrel, supply crate. |

**Dependencies:** no accepted marker, NPC, hook or encounter record lies in plot C1 or needs its interior. Flagged quest references (none needs the interior): MQ06 (infirmary supplies), the Lumen's Rest assault chain ("defend the infirmary") and the recovery chain ("deliver medicine"). The healer station marker is a local proposal; the healer NPC (identity, dialogue, healing service) is not defined in the Game Design Bible, so nothing was invented.

**Measures:** about 14.3k tris against 30k; 17 collision boxes; every regression check passes on the study copy and the master.

**Package (local):** design sheet r2.2, exterior render set (neutral and morning, including the porch station), marker proposal, interior archive.

**Next:** placing C1 in the master and adding the healer NPC to the export data each need a director decision.

## 9. Bellwyn Inn: M1 construction r1 in the master (accepted 2026-12-04)

**Authority:** world spec §2n. Built directly in the master, from the inn concept sheet. A checkpoint of the master was taken first.

| Item | r1 |
|---|---|
| Exterior | Two storeys, half-timbered with braced panels and lime-plaster infill, fieldstone plinth with quoins, slate roof (45°) with closed wall heads, ridge cap and four curtained dormers, fieldstone chimney with two pots, leaded diamond-pane casements with board shutters and window boxes. |
| Entrance | Recessed porch in the lane-end gable: posts on stone piers, flagstone floor, double plank door; lanterns, barrels; iron-bracket sign with a bed emblem (no text). |
| Ground floor | Common room: L-shaped reception and bar counter (innkeeper behind, MQ01c in front), back bar, hearth with mantel and fireside seating, two long tables, chandelier, stores. Stair (15 risers, 32°, 5.1 clear, one ramp collision, at least 9.19 headroom over the flight). Wing hall with the belongings chest (MQ01b), then the player bedroom (bed at the MQ01a wake marker, wardrobe, washstand). |
| Upper floor | Corridor with a gallery railing round the stair well; seven guest rooms (bed, bedside table, rug, chest or table). Ceiling closes the roof void. |
| Openings | Doorways 5 × 9 clear (6 × 9 at the wing and the front door); headroom 10.25 ground, 9.25 upper. |
| Materials | Approved-material instances only, plus flat concept linen, herbs and preview flame. |

**Clearance:**
- Accepted hook and NPC positions are clear, except two exterior approach volumes that already touched the greybox wall.
- Every room, the corridor, gallery, landing, wing hall and player bedroom pass the armoured flood fill.
- Some furniture fronts (counter, hearth, tables, and two small guest rooms) pass only in the oriented test, not the worst case.

**Measures:**
- About 43.8k visual tris, largest mesh about 2.5k; 90 collision boxes; LOD1 72 tris.
- Every regression check passes. The plot allowances for eaves and the sign need review.

**Greybox:** hidden in place and tagged as superseded (it still carries the plot data and signatures).

**Package (local):** design sheet, measurements, 32 renders (exterior neutral and morning, interior, orthographic, roof-off and floor-off).

**Decisions requested:**
- a budget class for large buildings;
- guest-room and dormer counts;
- the sign;
- the eave and sign allowances;
- the concept adaptations (recessed gable entrance, chimney position, pitch, player bedroom in the wing);
- worst-case furniture-front clearance.
- Gap: the HD02 discovery prop is undefined.

**Acceptance (2026-12-04, world spec §2o):**
- Accepted as submitted. The refinement pass is cancelled.
- Accepted: architecture, furnishings, room and dormer counts, sign, overhang allowances, concept adaptations and clearances.
- Inn budget: 45,000 tris.
- HD02 is left unresolved.
- The accepted master is checkpointed locally.
- Next building: the Hunter Association, awaiting concept art.

## 10. Hunter Association: M1 construction r1 in the master (accepted 2026-12-04)

**Authority:** world spec §2q, built on the accepted inn master. The class trial is at the practice range (§2p), so the Association has no assessment chamber or training equipment.

| Item | r1 |
|---|---|
| Exterior | Fieldstone ground storey with dressed quoins, base course, oak lintels and stone sills. Half-timbered upper storey with braced panels and plaster infill. Leaded casements: open on the ground floor, curtained upstairs. Slate roof at 45° with closed wall heads, a central cross gable over the entrance, two curtained dormers and a fieldstone chimney with pots. |
| Entrance | Front doorway 8 × 10.25 with double plank leaves folded against the facade. Gabled slate hood on braces, lanterns. West doorway 6 × 9.5 at the practice-range lane. |
| Signage | Three Association banners (crossed-sword emblem) on the front; an iron-bracket shield sign with crossed swords; an interior banner behind the counter. No text. |
| Ground floor | Registration counter between the MQ03 stand point and Seren's reservation, with ledger, forms and seal. Behind it: a writing desk, record cabinet and the hall fireplace. Quest noticeboard at the accepted noticeboard point. Three waiting benches, a conversation table, bookcases, and supply crates by the pickup point. Oak hall posts with arch braces, chandeliers and sconces. |
| Upper floor | Decorative and closed: a boarded ceiling on joists, with curtains behind the windows. |
| Materials | Approved-material instances, plus flat concept linen, herbs, preview flame and a concept blue for the banners (gap: no approved blue fabric). |

**Clearance:**
- The MQ03 approach is clear.
- Seren's reservation touches only the floor.
- Two accepted approach volumes, 1.7 from a wall, reach into it as they did into the greybox.
- The armoured flood fill passes every target in the oriented test and the main route (front door, registration, west door) in the worst case.

**Measures:**
- About 32k visual tris, largest mesh about 6.4k; 38 collision boxes; LOD1 48 tris.
- Every regression check passes. The Lantern Tower move is the single allowed signature change.

**Package (local):** design sheet, measurements and 29 renders (exterior neutral and morning, interior, orthographic, roof-off).

**Acceptance (director, 2026-12-04; world spec §2r):**
- accepted as submitted; 35k budget;
- hood and sign overhangs approved;
- west doorway and interior kept;
- clearances accepted;
- the Lantern Tower position is provisional;
- the accepted master is checkpointed locally.

## 11. Garrick's Blacksmith: concept-art brief r1 (2026-12-04)

**Authority:** world spec §2r–§2s. Construction waits for approved concept art.

| Item | Brief |
|---|---|
| Plot | 25 × 21, flat; open-fronted greybox hall 24 × 20 facing its yard; a lane arrives at the yard front |
| Markers | Garrick behind the service counter facing the yard; MQ04 in front of the counter; SQ03b at the anvil; SQ03a in the rear store; SQ02b in the yard; six displays (three active, three covered) in the yard, just beyond the plot line |
| Interior | Accessible ground-floor working hall: service front, anvil, hearth with bellows and quench trough, iron store; doorways at least 5 × 9; swept armoured clearance |
| Identity | Village materials; distinct low, broad silhouette with a massive fieldstone hearth and chimney, a wide open front, a lean-to over the displays and a ridge smoke vent (proposal) |
| Materials | Approved Evernight instances only; hot metal, ember and leather are gaps |
| Open | Lean-to allowance beyond the plot; budget class; U-20 crafting scope; gated Ranger and Mage weapons; decorative loft |

**Package (local):** brief and survey data.

## 12. Garrick's Blacksmith: M1 construction r1 in the master (accepted with corrections 2026-12-04)

**Authority:** world spec §2t. Built from the accepted Hunter Association master with the supplied concept sheet as the visual reference.

| Item | r1 |
|---|---|
| Layout | Closed single-storey building (rear right) with a front porch under its roof; covered open forge pavilion on the left; furnace and chimney at the rear of the forge |
| Interaction | Hook and NPC volumes clear; swept armoured reach to MQ04, SQ03a, SQ03b and SQ02b; the point directly in front of Garrick is minimum width only |
| Budget | About 10.2k visual triangles in 52 objects (target 9–12k); largest mesh about 2.5k; box collision; LOD1 |
| Materials | Reuses the existing Map 1 material instances (no new instance set or texture); leather, hot metal, bronze and furnace brick are gaps |
| Regression | All checks pass |

**Package (local):** design sheet, measurements, 23 review renders (elevations, perspectives, R15-scale forge view).

**Acceptance (director, 2026-12-04; world spec §2u):** accepted with two corrections, applied: platform foundation edges in the fieldstone wall material (paving on top only); forge roof, trim and tie beam cut around the chimney (no overlap). About 10.3k triangles; regression passes; accepted master checkpointed locally.

## 13. Merchant Stall and Watchtower: M1 construction r1 in the master (accepted 2026-12-04)

**Authority:** world spec §2v. Both built together from the accepted Garrick's Blacksmith master, with the supplied concept sheets as production references.

| Item | Merchant Stall r1 | Watchtower r1 |
|---|---|---|
| Layout | Covered wagon at the rear of the plot; open stall bay under a blue canopy in front, with the counter facing the customer | Octagonal stone base, timber-framed section, open lookout platform, octagonal slate roof; lean-to on one side |
| Interaction | Tavin, SQ02c, MQ02b and MQ02c2 volumes clear; swept armoured reach to all three hooks | Inaccessible interior; no markers nearby; ground-level elements more than 3 from the routes |
| Budget | About 6.2k visual triangles in 28 objects; largest mesh under 1k; box collision; LOD1 | About 7.0k visual triangles in 30 objects; largest mesh about 3k; octagonal collision; LOD1 |
| Materials | Existing Map 1 material instances (no new instance set or texture); canvas, rope, leather and brass are gaps | Same |
| Regression | All checks pass | All checks pass |

**Package (local):** design sheet, measurements and review renders (all sides, aerial, orthographic elevations and plans, R15-scale views, close-ups).

**Acceptance (director, 2026-12-04; world spec §2w):** both buildings accepted as submitted; accepted master checkpointed locally.

## 14. COT-001 Hearthwood Cottage: M1 construction r1 in the master (r1.1 accepted 2026-12-04)

**Brief:** world spec §2x. Reusable single-storey residential cottage for Lumen's Rest, built from the concept sheet.

**Form:** rectangular half-timbered body on a fieldstone base; 45° slate gable roof with fascia, barge boards, ridge tiles and verge brackets; fieldstone chimney through the rear slope with two pots; gabled entrance porch on two oak posts with knee braces, meeting the main roof in two valleys, over a raised stone platform with two steps. Arched plank door with iron straps, closed permanently. Leaded windows with shutters on the front and both side walls. Rear wall with X-braced panels. Exterior-only: a closed shell with no interior geometry.

**Reuse:** one master built once; each residential plot has a root pivot at the plot centre and plot yaw whose children share the master meshes. Props are separate groups under their own pivots and can be removed independently. Material variation is limited to the shutters (oak, boards or banner blue) through object-level overrides.

| Measure | Result |
|---|---|
| Master building | About 5.5k triangles |
| Placed with props (C2–C7) | 6.0k–6.9k triangles (proposed 5k–8k) |
| Door clear height | Matches the armoured R15 height |
| Roof connections | No gaps (main roof, porch roof, valleys) |
| Chimney | No clash with the slate or sarking |
| UVs | None missing; frame grain attribute present; shared meshes stay consistent |
| Foundations | Seated on all six plots |
| Props | None floating |
| Hooks, NPC reservations | No intersections |
| Collision | Simplified boxes: closed body, walkable porch and steps, posts, chimney; roof not walk-blocking |
| Regression | All checks pass |

**Materials:** existing approved instances only (oak, plaster, fieldstone, dressed stone, slab, slate, ridge, sarking, boards, leaded glass, iron, clay pot) plus the flat concept materials already used on accepted buildings (linen, banner blue, herbs, candle flame). No new textures.

**Superseded greyboxes:** the C2–C7 residential greyboxes and their collision are hidden in place and tagged, never deleted.

**r1.1 z-fighting correction (director review, 2026-12-04):** a coplanar-face audit found visible surfaces sharing one plane: slab ends flush with the barge boards on the main and porch roofs, porch side plates and tie beam, porch rafters against the sarking, crossing sarking at the apexes, window leading against the glass, crossing frame timbers, and the planting. All separated by at least 0.04 or buried. The only remaining coplanar overlaps are hidden faces. Triangles unchanged; all checks pass.

**Not built in r1:** the concept's awning and vines variants. **Open:** visual approval, window emissive style, variation set, required props, final budget.

**Package (local):** design sheet, measurements and 31 review renders (all sides, aerial, orthographic elevations and plan, R15-scale views, close-ups of door, window, eaves, chimney, porch valley and foundation, and every placement).

**Acceptance (director, 2026-12-04; world spec §2y):** COT-001 r1.1 accepted; accepted master checkpointed locally.

**Finn's house (director, 2026-12-04; world spec §2ab):** the C3 cottage is Finn's house; metadata tag only, no geometry change; Finn's reservation and the SQ04 approach clear; regression passes.

## 15. Old Ward Gate: M2 construction r1 in the master (accepted 2026-12-04)

**Brief:** world spec §2z. The gate between Lumen's Rest and Whisperwood, built from the concept sheet.

**Form:** rubble gatehouse with a round arch, dressed voussoirs and keystone, long-and-short jambs, impost bands and a cornice. Timber-framed gallery bridge across the top with a gabled slate roof. Two towers on battered plinths with quoined rubble shafts, string courses and jettied timber lookout stages (open front and back, closed sides) under pyramidal slate roofs with hip caps and iron finials. Curtain walls with coping and merlons next to the towers, breaking down in jagged steps toward the outer ends, propped by raking timber shores. Two plank gate leaves cut to the arch, with iron straps, hinges, battens and Z braces. Hunter-blue tower banners and four wall lanterns. Exterior-only: closed shells, no stairs or interiors.

**Reuse:** tower and wall modules built once and placed twice (the second rotated 180°, sharing mesh data); banners shared; lanterns reuse the accepted COT-001 lantern meshes. Each module has its own pivot under one root at the plot centre.

**Gate leaves:** separate objects under hinge pivots on the pintle axis; open at 115° toward the village by default, closed state stored on the pivot; per-leaf collision follows the pivot; no animation.

| Measure | Result |
|---|---|
| Placed triangles | About 14.7k (proposed 18k–25k; below range, see open decisions) |
| Arch | 13.4 clear (13.1 at the impost course), springing 10.0, crown 16.7 |
| Passage | Clear volume over the road width empty; minimum headroom 12.6 |
| Roof connections | No gaps; the bridge roof runs under the tower eaves into the closed tower sides |
| Foundations | Seated; footings buried |
| Floating parts | None |
| Z-fighting | No visible coplanar overlaps (audit) |
| UVs | None missing; frame grain attribute present; consistent density across modules |
| Markers, NPC reservations, neighbours | No intersections; Whisperwood trail untouched |
| Collision | Simplified boxes: piers, tower shells, stepped wall runs, shore feet; overhead blocks not walk-blocking; one box per leaf |
| Regression | All checks pass |

**Condition:** archway, bridge and towers intact; the outer walls carry the deterioration (about a fifth of their elevation lost, shored breaches). Rubble, moss and ivy are left for the dressing pass.

**Materials:** existing approved instances only (rubble, dressed stone, oak, plaster, deck, slate, sarking, ridge, iron, boards, glass) plus the flat concept materials already used on accepted buildings (banner blue, linen, candle flame). The ARC library palette was not used because it clashes with the concept's warm stone and the village.

**Review fixes before submission:** leaves opened to 115° so they stay off the widened village road; banners lowered clear of the jetty brackets; tower-roof plot allowance set to the measured overhang.

**Superseded greyboxes:** the gate greybox, the inherited ARC proxy and their collision are hidden in place and tagged, never deleted.

**Open:** visual approval, budget, dimensions and arch clearance, gate angle and strap face, wall extent and ruin percentage, dressing and signage, placement, tower-roof plot allowance.

**Package (local):** design sheet, measurements and 30 review renders (perspectives from both sides, aerial, village context, R15-scale views, orthographic elevations and plan, close-ups of the arch, gate leaves and hinges, tower jetty, roof junctions, ruined wall and shore, banner and lantern, passage impost).

**Acceptance (director, 2026-12-04; world spec §2aa):** Old Ward Gate r1 accepted as submitted; accepted master checkpointed locally.

## 16. C1 infirmary: integrated in the master (2026-12-04)

**Brief:** world spec §2ac. Integrate the accepted C1 r2.2 (§8) into the master, as accepted.

**Method:** the 38 production objects (exterior, roof, openings, wall-head closure, porch and healer-station props, collision, LOD1) are appended from the accepted study copy and parented to one root pivot at the plot centre. No geometry, material or design change; world-space geometry matches the accepted study. The preview light, scale figures and the proposed healer-station marker are not integrated.

| Measure | Result |
|---|---|
| Visual triangles | About 14.3k (budget 30k); largest object 2.2k |
| Geometry vs accepted study | Identical (vertex deviation below 0.00001) |
| Neighbours, hooks, NPC reservations | No intersections |
| Z-fighting | Only buried or resting coplanar faces; none visible in close-ups |
| Regression | All checks pass, including R-LIB (the leftover study-library reference from the append was removed) |

**Superseded greybox:** the C1 shell, roof and collision are hidden in place and tagged, never deleted.

**Open:** the healer NPC and its station marker (director decision; no healer is defined in the design data).

**Package (local):** integration notes in the C1 r2.2 sheet, measurements and 18 renders from the master; integrated master checkpointed locally.

## 17. Unfading Flame monument: r1 submitted (2026-12-04)

**Brief:** world spec §2ad. Build the monument from the concept sheet in the existing square reservation.

**Method:**
- Built in the master by one script from the C1-integrated checkpoint.
- Props are built once and instanced through shared meshes. Each prop has its own pivot and slot tag.
- A flame attachment Empty is tagged for later Studio VFX.

| Measure | Result |
|---|---|
| Visual triangles | About 6.4k as placed: structure about 2.8k, props about 3.6k (target 6k–10k) |
| Proportions | Pillar 45% and brazier 17% of the overall height (concept: 40–50% and 15–25%) |
| Footprint | Inside the reservation; raised parts clear of the MQ02a approach envelope; flush apron to the reservation edge margin |
| Hooks, NPC reservations, neighbours | No intersections; MQ02 and HD01 markers unchanged |
| Z-fighting and normals | No visible coplanar pairs; no inverted faces |
| Collision | 22 simplified boxes (the brazier box is overhead and not walk-blocking); LOD1 hidden |
| Regression | All checks pass |

**Materials:** approved stone (rubble, quoin, slab), iron, boards and glass instances, plus the existing banner, linen and herb concept materials. One new flat charcoal concept material is used for the ember lumps. Bronze and gold are not approved, so the metal is iron.

**Open:**
- visual approval;
- budget use and dimensions;
- bronze/gold finish;
- banner emblem;
- planter style;
- plaza tile pattern and radius;
- ornamentation;
- plaque text.

**Package (local):**
- design sheet, measurements and audits;
- 27 review renders:
  - perspectives, aerial, square and road context, R15 scale;
  - orthographic elevations and plan;
  - close-ups of the brazier, emblem, supports, stair and plaque, banner, lantern, planter and platform;
  - four dusk views with a render-only flame preview.

**Revision r2 (director, 2026-12-04; world spec §2ae):**
- r1 was approved, then revised to stairs on all four sides with two lanterns at each.
- The four stairs are cut into the platform, with the tiers lowered and notched.
- Eight newel lantern posts carry eight banners.
- About 8.5k triangles as placed.
- No clashes; no visible z-fighting or inverted faces; all regression checks pass.
- 27 new review renders.
- Submitted for visual approval.

**Acceptance (director, 2026-12-04; world spec §2af):** Unfading Flame monument r2 accepted as submitted; accepted master checkpointed locally.

## 18. Lumen's Rest environment dressing: r1 submitted (2026-12-04)

**Brief (director; world spec §2ag):** the final village dressing pass in the master, reusing approved assets and instancing repeated geometry, with every accepted building, marker, NPC, plot and route preserved.

**Method:**
- Ground surfacing is generated in one pass on a fine grid aligned with the terrain grid: the road and lanes follow the route ribbons as rounded shapes, and the plaza and dirt yards follow the existing terrain paint with smoothed edges. Each layer sits just above the terrain and follows its drawn triangulation.
- Raised items are placed by a deterministic rule set: clear of routes, walkable surfacing, building plots, gameplay volumes (hook envelopes, NPC, festival-lantern and training reservations), the range keep-outs and the monument apron; a clash test against existing buildings; each item seated on the lowest terrain sample of its footprint.
- Walk-blocking collision is a set of oriented boxes per category; grass, flowers, bushes and target faces do not collide.

**Result:** about 35.3k triangles as placed; all repeated items instanced; no new materials. Full regression passes; hook, reservation, line-of-fire, door and route clearances measured clear; no floating; no z-fighting in the new kit; normals and UVs clean.

**Open:** D1–D7 (world spec §2ag).

**Package (local):** design sheet, measurements, audits and 23 review renders (aerial, plaza, streets, building surroundings, practice range). Submitted for visual approval.

**Acceptance (director, 2026-12-04; world spec §2ah):** Lumen's Rest environment dressing r1 accepted as submitted; accepted master checkpointed locally.

## 19. Lumen's Rest complete texturing pass: r1.1 accepted (2026-12-04)

**Brief (director; world spec §2ai):** complete the texturing of Lumen's Rest in the master, reusing the approved materials and creating new textures only where none were approved.

**Method:**
- The approved procedural instances stay on buildings and interiors.
- A new 19-set environment texture library (1024², Color/Normal/Roughness, OpenGL normals) is generated reproducibly.
- One shared terrain blend shader is driven by per-vertex weights from the painted terrain faces, plus noise. Face assignments are unchanged.
- Soft edge fades on the lane and road surfacing.
- Per-mesh remapping of the concept placeholders.
- Approved stone and boards on the visible range and display greybox.
- Identical duplicate material copies merged.

**Result:** visible materials 72 to 45; no placeholder left in the village; full regression passes; geometry unchanged.

**Open:** D1–D7 (world spec §2ai).

**Package (local):** design sheet, texture library and contact sheet, measurements, and 27 review renders with a before set and an infirmary before/after check. Submitted for visual approval.

**r1.1 (2026-12-04):** infirmary z-fighting corrected. The 24 C1 plaster-infill faces flush with timber faces (end walls and upper window reveals) are recessed 0.08 studs. The re-audit is clear for that pair and the regression passes. Checkpointed locally (world spec §2ai.1).

**Accepted:** r1.1 accepted by the director 2026-12-04 (world spec §2aj); accepted master checkpointed locally. D1–D7 remain open.

## 20. Whisperwood Forest WF-01: vegetation and natural-asset library r1 submitted (2026-12-04; superseded by r2, §21)

**Brief (director; world spec §2ak):** a reusable Whisperwood vegetation and natural-asset library in the master, before any large-scale forest placement.

**Method:**
- Original procedural geometry, scripted and reproducible. There are no geometry nodes and no external or DOM/ARC assets.
- Trunks are generalized cylinders with taper, bark lumps and root flare.
- Broadleaf crowns use bent leaf-cluster cards with crown-shaped normals. Conifers use tiered crossed sprig cards.
- Rocks are noise-deformed and plane-cut, with moss on the upward faces.
- One collection per asset is the instancing unit. Trees have LOD1 cards and LOD2 trunk-and-hull versions; rocks and bushes have LOD1.

**Materials:** three atlases (leaf cards with alpha, banded bark, banded rock), one material per mesh, mapping to one Roblox SurfaceAppearance per MeshPart.

**Result:**
- 37 assets, about 35.7k LOD0 triangles; the largest is about 4.4k.
- A separate test scene of about 1,265 instances, placed by rules that avoid routes, encounter discs, markers and water.
- The full regression passes on the master.

**Open:** D1–D7 (world spec §2ak). Vegetation budgets are proposals.

**Package (local):** design sheet with the material and performance report, texture sheet, data, orthographic and close-up family sheets, LOD comparisons, and player-height and aerial test-scene renders. Submitted for visual approval.


## 21. Whisperwood Forest WF-01 r2: Lumen's Rest assets reused (2026-12-04; accepted 2026-12-05, world spec §2am)

**Direction (director; world spec §2al):** reuse the Lumen's Rest assets.

**Method:**
- The library links the accepted Lumen's Rest kit mesh data (oak, pine, young tree, bush, COT-001 shrub, grass tuft, flower clumps), so every forest instance shares the village meshes and M1E materials.
- The 18 r1 entries the kit covers are hidden and tagged superseded, not deleted.
- The r1 deadwood uses the Lumen's Rest bark material and the r1 rocks a material instance of the TX-approved rock set, with UVs re-projected at the M1E texel scale.
- Ferns and debris keep the WF-01 atlases.

**Result:**
- 27 active entries, about 7.0k LOD0 triangles.
- A separate test scene of about 1,140 instances, about 72k triangles if all drew at LOD0.
- The full regression passes.

**Package (local):** r2 design sheet, data, and family and test-scene renders. **Accepted** by the director 2026-12-05 as submitted; accepted checkpoint saved locally.

## 22. Whisperwood forest placement WF-02: Lower Whisperwood (W-A) r1 submitted (2026-12-05; accepted, world spec §2ao)

**Direction (director; world spec §2an):** place the forest region by region, starting with W-A.

**Method:**
- A scripted, idempotent region placer. It instances the WF-01 r2 library (collection instances only) into a per-region forest collection.
- The region's placeholder canopy is the density mask, and is then hidden in place.
- Footprint-based clearances keep items off routes, out of encounter discs and the combat clearing, and away from markers and water, with a slope limit for large items.
- Colliding assets get collision-box instances for later Studio delivery.

**Result:** about 5,640 instances (about 480 trees), about 394k LOD0 triangles if nothing used LOD. The full regression passes.

**Package (local):** placement sheet, data, and player-height and aerial renders. Submitted for visual approval.

## 23. Whisperwood forest placement WF-02: W-B to W-F r1 submitted (2026-12-05; accepted, world spec §2ap)

**Direction (director; world spec §2ao):** W-A accepted; place the rest of the forest.

**Method:**
- The same region placer, now also keeping footprints clear of each region's ruins and bridges (2-stud margin) and landmarks (6-stud glade).
- Each region's placeholder canopy is hidden in place.

**Result:** with W-A, about 16,000 instances and about 1,300 trees, about 1.08M LOD0 triangles if nothing used LOD. The ravine and the V-G strip are not placed.

**Package (local):** placement sheet, per-region data, and player-height and aerial renders. **Accepted** by the director 2026-12-05 as submitted; accepted checkpoint saved locally.

## 24. Whisperwood WF-03 r1: Great Oak landmark submitted (2026-12-05)

**Brief (director; world spec §2aq):** the Great Oak landmark in W-C, replacing only its placeholder trunk and crown.

**Method:**
- A scripted, idempotent build in the style of the accepted Lumen's Rest tree design.
- A unique faceted trunk with buttress ribs and twist; one shared root mesh (seven roots); one shared forked-limb mesh (eight limbs); 32 reused Lumen's Rest oak crown masses; moss pads from the WF-01 bark atlas moss cell.
- LOD1 and LOD2 share the position; a simplified box collision set.
- A dedicated MQ08 clearance check over all LODs and collision.

**Result:** about 7.5k / 3.0k / 0.5k triangles (LOD0 / LOD1 / LOD2), five unique LOD0 meshes and no new materials. The full regression passes.

**Package (local):** design sheet, data, and elevation, aerial, player-height and close-up renders. Submitted for visual approval.

**r1.1:** the limbs are connected to the trunk geometrically. Each base is buried at the trunk axis and flares into a branch collar, and the trunk top tapers into the limbs. Every LOD0/LOD1 limb base ring lies inside the trunk. Regression passes; limb-joint close-ups added. **Accepted** by the director 2026-12-05 as submitted (world spec §2ar); accepted checkpoint saved locally.

## 25. Whisperwood WF-04 r1: environmental dressing submitted (2026-12-05)

**Brief (director; world spec §2as):** dress the Great Oak clearing, the ravine and its crossing approaches, the Old Ward Gate transition and the canopy edges, and texture the remaining unfinished natural surfaces, reusing approved assets.

**Method:**
- One scripted, idempotent pass that uses the WF-02 placement rules and keeps spacing against the accepted forest.
- Area samplers:
  - an annulus round the oak with the MQ08 exclusions;
  - ravine rim, slope and floor classes, plus the crossing ends;
  - a gate-to-forest density gradient with a gate glade;
  - a noise-width band outside the canopy edges, from a distance field.
- Terrain-paint repaint at the oak's foot, with the weights recomputed by the TX r1 formula.
- A slope-based rock blend on the scenery ring, and approved bark on the placeholder log bridge.

**Result:** about 4,100 instances and about 0.28M LOD0 triangles; no new geometry or materials. The full regression passes.

**Package (local):** design sheet, data, and player-height, aerial and before/after renders of each area. Submitted for visual approval.

**r1.1:** the placeholder log bridge is replaced by three rim-to-rim procedural logs in approved bark, tagged as the crossing that carries the main route. The gate's slate terrain pad is repainted to the surrounding ground by neighbour majority, and the weights are recomputed. Regression passes.

**r1.2:** the Lumen's Rest cobble road takes over the adjoining dirt-lane faces on the trail side (within 4.5 studs of the main road, square to gate threshold). Vertices are welded, planar UVs kept, single-cell gaps filled and TX edge-fade attributes recomputed. Regression passes. **Accepted** by the director 2026-12-05 as submitted (world spec §2at); accepted checkpoint saved locally.

## 26. Whisperwood WF-05 r1: Collapsed Lookout submitted (2026-12-05)

**Brief (director; world spec §2au):** build the Collapsed Lookout in W-D as a partly collapsed, forest-reclaimed stone-and-timber lookout. Keep the extracted ruin layout and the HD04 quest space, and give player access only where the quest needs it.

**Method:**
- One scripted, idempotent builder of original procedural geometry:
  - wall slabs with shallow niches and jagged broken tops;
  - quoins, voussoirs, a plank deck with a diagonal collapse line, and a hip roof with half-fallen facets and exposed rafters;
  - a timber gallery, rubble piles from hand-placed specs, and ivy and moss cards.
- Approved, shared materials only.
- LOD0, LOD1 and LOD2 are built from the same specification. Simplified box collision.
- WF-01 library dressing uses the WF-02 rules plus HD04, approach, arch and pile exclusions.
- Terrain-paint repaint under the ruin, with the TX r1 weights recomputed.

**Result:**
- **Triangles:** about 15.5k for the ruin plus about 36k for library dressing at LOD0; about 2.1k at LOD1 and 0.6k at LOD2.
- **Collision:** 26 boxes.
- **Validation:** HD04, approach, route, encounter and forest checks pass, and the full regression passes.

**Package (local):** design sheet, data, and front, rear, side, aerial, player-height and close-up renders. Submitted for visual approval.

