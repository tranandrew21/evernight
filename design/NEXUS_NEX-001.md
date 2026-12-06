# NEX-001: Nexus environment development record

**The Last Crossroads (Void Edition).** The Nexus is the permanent multiplayer hub (`design/TUTORIAL_AND_SYSTEM.md`).

| Field | Value |
|---|---|
| Workstream | Environment and Assets (Blender) |
| Assignment | NEX-001, director assignment of 2026-12-03 |
| Current stage | **Stage B01: Central Plaza and Aetherian Axis architecture. Revision 2 accepted as the baseline (2026-12-03); Revision 3 submitted for director review (sections 8.8 and 8.9); not accepted. Stage B02 Portal Sanctuary r1 rejected by the director (2026-12-04, section 9.7); Revision 2 simplified massing (section 9.8) superseded the same day by the director's full-footprint revision directive; the Revision 2 full-footprint massing (section 9.9) received conditional massing approval (D1–D9, PR #108); the g1 refinement (ribbed vault, Gate aedicule, D1 transition, D6 audit; section 9.10) was accepted by the director with three corrections; correction pass g2 is submitted (section 9.11); not accepted.** Stage A Revision 4 is the director-approved greybox baseline (camera validation deferred to Roblox integration) |
| Next stage | Director review of B01 Revision 3 and of the B02 g2 corrections (wing clearance, cross-gable roofs, symmetrical rear parapet) (D6-B and the 133.2 width confirmed 2026-12-04; separate packages); B02 detailing waits for D9. The Arrival and Class sanctuaries are not authorized |
| Design gates | NEX-D01 to NEX-D10 approved; narrative elements remain subject to lore reconciliation. See [`NEXUS_DESIGN_GATES.md`](NEXUS_DESIGN_GATES.md) |
| Source | Editable `.blend`, procedural generator, renders and validation data. They stay in the local project folder (`Assets/NEX-001_Nexus/StageA/`, `Assets/NEX-001_Nexus/StageB01/`, `Assets/NEX-001_Nexus/StageB02_Portal/`), as other asset sources do. Evidence is not copied into this public repository without director approval |
| Visual references | NEX-C01 Aetherian Axis replacement concept, director-approved: [`docs/concept-art/NEX-C01_Aetherian_Axis.png`](../docs/concept-art/NEX-C01_Aetherian_Axis.png). NEX-C02 Central Plaza, director-approved (PR #108). NEX-C03 Portal Sanctuary concept, director-approved: [`docs/concept-art/NEX-C03_Portal_Sanctuary.png`](../docs/concept-art/NEX-C03_Portal_Sanctuary.png). NEX-G01 Portal District Gate concept, director-approved: [`docs/concept-art/NEX-G01_Portal_District_Gate.webp`](../docs/concept-art/NEX-G01_Portal_District_Gate.webp). Written dimensions override artwork |

## 1. Director decisions recorded with this assignment

1. **Environment-first production.**
   - The Nexus is developed as one complete, cohesive environment.
   - Approval gates sit at environment and production-stage level, not on individual architectural components.
   - Procedural modelling, reusable geometry and shared materials are encouraged.
   - The environment is never combined into a single mesh.
2. **ARC production hold.**
   - Individual ARC architectural asset production is not resumed.
   - Reusing existing ARC assets is not required.
   - Nexus architecture is purpose-built inside the environment.
   - Existing ARC assets and records are preserved unchanged.
3. **Footprint.** 800 × 800 studs. This supersedes the preliminary 1,200-stud figure in earlier concept art.
4. **Scope of the GOV-04 exception.**
   - GOV-04 pauses permanent map production until Alpha acceptance.
   - This assignment authorizes Nexus Stage A in Blender only.
   - It does not authorize any of the following: Roblox export, Studio edits, gameplay systems, final texturing, or the other parts of the WORLD item.

### Stage A Revision 2 director review (2026-12-03)

The director accepted the layout and validation as a working foundation and withheld approval pending composition changes. Decisions confirmed:

5. **Height.** The 324-stud structural height is accepted.
6. **Landmark placements retained:**
   - the Founders' Statues at the Arrival road mouth;
   - the Orrery in the Class Sanctuary;
   - the Lower Seal in the commons belt;
   - the Convergence Gate at the northern Portal avenue terminus.
7. **Portal forecourt.** Improve the gate forecourt and make the bypass lanes visible.
8. **Ramps.** Add accessible ramps beside important stair routes.
9. **Arrival rear connection.** Connect the Arrival Sanctuary rear to the outer promenade.
10. **Evidence stays local.** Full-resolution renders and the Blender source stay in the local project folder, not in this public repository.

### Stage A Revision 3 design review (2026-12-04)

Rev 2 is **conditionally accepted** as the architectural and navigation foundation. Final Stage A approval is withheld. The narrowly scoped Revision 3 covers:

1. **Axis foundation.** Reconcile the Aetherian Axis with NEX-C01:
   - a substantial tiered base, about 70 across and 12 tall;
   - inside a ceremonial platform about 100 across;
   - a crystal that is visibly suspended, with no support pole;
   - unchanged: Axis height 180, crystal 60, three rings, outer ring 200.
   - The NEX-C01 dimensions are proposed working targets.
2. **Arrival–Forge bridge.** Bring it to the 22° guideline, or designate it not accessible and validate a separate route. Do not claim an accessible loop until it is verified.
3. **Camera obstructions.** Reduce the 19 boom obstructions where possible at greybox level. Log the rest for Roblox camera validation.
4. **Step-free paths.** Keep step-free paths from the plaza to every district. Document the reachable routes; do not imply that every rear entrance is accessible.
5. **Preserve and revalidate.** Keep the map, the districts and all checkpoints. Re-run the tests and submit actual Blender renders.

### Stage A Revision 4 director feedback (2026-12-04)

The Rev 3 pedestal still read too small for the rings and crystal. Removing the energy column was a misunderstanding: the requirement was **no physical support pole**, not **no magical energy beam**.

Revision 4 covers the Axis only:
- **Proposed proportions (for review, not final):** platform about 110 (was 100); pedestal about 85 across (was 70) and about 20 tall (was 12).
- **Massing:** monumental Aetherian architecture at blockout fidelity: thick tiers, commanding stairs, corner and support masses, and a defined energy well.
- **Beam:** restore a visible violet beam from the well to the floating crystal. It is visual FX only, not a support, and must be separable for Roblox VFX.
- **Unchanged:** Axis 180, crystal 60, three rings, outer ring 200. The pedestal must stay inside the plaza.
- **Kept:** the 21° Arrival–Forge bridge and the five logged gate occlusions.

Instructions (Rev 2):
- **Keep:** the 800-stud radial map, district allocation, plaza, pathways, Axis and source checkpoints.
- **Revise:** massing and silhouettes only:
  - a more open plaza and a dominant Axis;
  - varied Gothic silhouettes;
  - monumental arches, cathedral forms, terraces and bridges;
  - clearer separation between Aetherian and hunter architecture;
  - better layering without growing the footprint.
- **Not authorized:** detailed geometry, texturing, Stage B or Studio changes.

## 2. Conventions

| Convention | Value |
|---|---|
| Scale | 1 Blender unit = 1 Roblox stud (the existing asset convention, ARC-001 and AN-SWD-001) |
| Axes | Z up in Blender. A later FBX export writes Y up |
| Origin | Centre of the Central Plaza = world origin. Plaza walking surface z = 0 |
| North | **Blender +Y = north**, which is **Roblox −Z** after the standard Y-up conversion. East = +X in both |
| Angles | Degrees counter-clockwise from east: N 90, NE 45, E 0, SE −45, S −90, SW −135, W 180, NW 135 |
| Character | Approved `EVN-RIG-R15-r2`: 5.64 studs standing, collision 2.02 × 1.04 |
| Clearance | The rig's `EVN_Clearance` set: main-route doorway at least 6 × 7 |

## 3. Master layout (Stage A greybox)

| Ring | Radius (studs) | Level | Content |
|---|---|---|---|
| Central Plaza | 0–100 (200 diameter) | 0 | Aetherian Axis dais, inlays, 50-player gathering space |
| Inner circulation ring | 100–120 (20 wide) | 0 | Continuous secondary route around the plaza |
| Commons belt | 120–180 | 0 | District stairs with ramps beside them. **Rev 2:** the r1 crown buildings are removed. Open Aetherian arcades (pointed arches, 24–31 tall) sit at r = 158 between the road mouths; obelisks frame every road mouth at r = 93. The SSW gap stays the Lower Seal court |
| Districts | 180–340 | +8 to +24, −8 | Eight district platforms, about 150 × 160 each. Void chasms (54 studs wide at mid-radius) separate them |
| Outer belt | 340–376 | 0 | Aetherian rim towers, district rear stairs (Rev 2: gatehouses removed). Arrival rear stairs and ramp |
| Outer promenade | 376–400 (24 wide) | 0 | Continuous outer circulation; parapet and safety volume at r = 400 |
| Void | to 2,000 (4,000 × 4,000 extent) | — | 30 floating Aetherian remnants |

| District | Direction | Elevation | Avenue | Notes |
|---|---|---|---|---|
| Portal Sanctuary | N (90°) | +16 | Primary 36 | Convergence Gate ends the avenue, with 15–18-stud bypass lanes; two dormant regional portals; two sanctuary towers (tallest structures) |
| Class Sanctuary | NE (45°) | +24 | Secondary 20 | Three class shrines (Swordsman, Ranger, Mage; functions deferred); the Orrery terrace |
| Merchant District | E (0°) | +8 | Primary 36 | Market bays either side of the avenue; trade hall with interior |
| Forge District | SE (−45°) | +16 | Secondary 20 | Forge hall and chimneys (crafting deferred) |
| Arrival Sanctuary | S (−90°) | −8 | Primary 36 | Arrival hall with interior and arrival dais; open approach terraces facing the Axis |
| Training Grounds | SW (−135°) | +8 | Secondary 20 | Sparring yards, dummies (functions deferred) |
| Party Hall | W (180°) | +16 | Primary 36 | Party hall with interior |
| Adventurers' Guild | NW (135°) | +24 | Secondary 20 | Guild hall with interior and guild tower |

- **Primary paths:** the four cardinal avenues are 36 wide.
- **Secondary paths:** the diagonal avenues, the inner ring and the district cross streets are 20 wide.
- **Stairs:**
  - risers are 1 stud and treads 1.5;
  - the riser stays below Roblox's 2-stud automatic step;
  - stairs are as wide as their avenue.
- **District access:**
  - Every district has inner stairs to the commons.
  - Every district has rear stairs to the outer belt. Arrival gained its rear stairs in Rev 2.
- **Ramps (Rev 2):**
  - Slope 22° or less, 8 wide, with a parapet, on the local clockwise side of each stair flight.
  - **Ramped:** all eight inner stair routes; the rear stairs of Merchant, Training and Arrival.
  - **Not ramped:** the 16- and 24-stud rear stairs. A 22° run (40–59 studs) does not fit the 36-stud belt. Their districts still have a step-free route through the plaza ramps or the bridges.
- **Bridges (Rev 2):**
  - Eight Aetherian bridges, 20 wide, at r = 262, link neighbouring district cross streets into a mid-level circuit.
  - They have parapets, arched undersides and safety volumes.
  - Slopes are 8.3–16.3°, except Arrival–Forge: 23.7° over its 24-stud rise.

### Composition changes in Revision 2

| Area | Change |
|---|---|
| Plaza | Crown buildings removed; see-through arcades and road-mouth obelisks. The 200 diameter is unchanged and the Axis reads from everywhere in the plaza |
| Axis | Crystal radius 11 → 13; ring sections 2.2/1.8/1.5 → 3.0/2.6/2.2; energy column thickened. Heights unchanged (180, crystal 60, rings 200) |
| District entries | A monumental Aetherian pointed arch over every avenue at r = 186 (clear 30–34 high, 44–60 wide) |
| Silhouettes | Each slot gets one of several massing types instead of one repeated box: gabled row houses (gable ends to the street), halls with flèches, tower houses with round turrets, and stepped wings with tall spired rear blocks. Heights rise in four bands toward the rim (14–24, 20–32, 28–44, 36–56; sanctuaries higher) |
| Identity split | **Aetherian:** dark stone, gold trim, violet glyph windows (Portal, Class, Arrival, plaza, rim). **Hunter:** carved slate, ivory trim, amber lantern windows (Merchant, Forge, Training, Party, Guild) |
| Terraces | Seven raised Aetherian terraces (6 high) with stairs, balustrades and pavilions, in the Portal, Class, Party, Guild and Arrival districts |
| Portal Sanctuary | Chapels removed. Open paved forecourt; bypass lanes 18 wide, marked by gold inlays and lamps; sanctuary towers moved to x ±60, r 322. A cathedral screen arch (78 × 56 clear, rose window) spans the avenue behind the gate, so the route continues to the rear stairs |
| Arrival Sanctuary | Hall pulled forward to r 298, with a 40 × 26 front arch and a 36 × 24 rear opening. Rear court, stairs and ramp reach the belt and promenade. Approach pylons moved clear of the ramp |
| Density | Fewer, more varied blocks with open rear yards; the footprint is unchanged |

### Revision 3 changes

**NEX-C01 is not in the repository.** The dimensions below follow the targets written in the Rev 3 review and were reconciled against the existing plaza.

| Area | Change |
|---|---|
| Ceremonial platform | 100 across (r 50), raised 1 stud (one riser all round, within the 1-stud riser standard). Gold edge, lavender ring at r 44, glyph inlays. Replaces the r1/r2 dais (52 across, 2 tall) |
| Tiered base | 70 across, 12 tall: three 4-stud tiers at r 35, 28 and 21, top at z 13, with gold copings and violet glyph bands. Four cardinal stairs, one 4-riser flight per tier (riser 1, tread 1.5, 12 wide). The basin, violet well and eight braziers sit on top |
| Suspended crystal | The energy column (the physical pole) is removed. The crystal runs z 102.2–162.2, **89.2 studs clear above the base**, with nothing touching it. The finial floats above it |
| Axis invariants | Top z 180; crystal 60; three rings; outer ring now exactly **200** (R 97 + section 3; r2 was 202) |
| Plaza floor | Inlays reworked around the platform; the plaza is still 200 across. Gathering area excluding the base is about 27,600 sq studs: 551 per player at 50 |
| Arrival–Forge bridge | The 21° bridge target can't fit across the 54.8-stud chasm, so the slope carries on 7.7 studs onto the lower Arrival platform as a solid, parapeted ramp. Slope **23.7° → 21.0°** |
| Camera obstructions | Road-mouth obelisks moved off the plaza to r 126. Merchant trade hall moved to x 54, clear of its rear ramp. Arrival hall depth 32 → 28 (centre r 295; spawn moved with it) |
| Cross-street fixes (found by new samples) | Dormant regional portals moved from the cross-street ends, where the Portal bridges land, to the forecourt sides (x ±54, r 288). Lamps removed from avenue and cross-street crossings. Class shrines moved 6 studs out of the cross street. Arrival pylons moved to r 204, 224 and 244 so their braziers stay off the cross street |

### Revision 4 changes (Axis only)

| Area | Rev 4 | Rev 3 |
|---|---|---|
| Ceremonial platform | **110** across (r 55), raised 1 stud (one riser all round) | 100 |
| Pedestal | **85 across, 20 tall** (top z 21). Four 5-stud tiers at r 42.5 / 35 / 27.5 / 20; each tier steps 7.5, matching the stair pitch, with gold copings and violet glyph panels | 70 × 12, three tiers |
| Stairs | Four **16-wide** monumental flights recessed into the tiers: 20 risers of 1, tread 1.5, from the platform (r 50) to the top (r 20). 2.5-thick stepped cheek walls run 3.5 above the flight, and newel pylons stand at the feet | 12-wide, 4-step flights per tier |
| Support massing | Diagonal buttress masses on the two lower tiers, with brazier caps | None |
| Energy well | 18 across, sunk 2 below the top, with a gold-lined curb 2.5 high and eight braziers | Basin on the base top |
| Energy beam | **Restored as visual-only FX:** a separate object, `NEX_VFX_Axis_EnergyBeam` (own collection `NEX_LMK_Axis_VFX`), from the well (z 20) into the crystal (z 106). Tagged non-structural and non-collidable, and **excluded from every collision, navigation and sightline test**. Roblox target: Beam/ParticleEmitter with CanCollide and CanQuery off | Removed |
| Crystal | Still suspended, with no physical support. It runs z 102.2–162.2, 81.2 above the pedestal top | 89.2 above the base |
| Axis invariants | Top 180, crystal 60, three rings, outer ring exactly 200 | Same |
| Plaza fit | Pedestal r 42.5; stair feet r 50; platform r 55 inside the 100-radius plaza. At least 45 studs of plaza ring remain all round | — |
| Scale | Eight R15 references on the south flight, at its foot and on the top. Plaza crowd re-placed at r ≥ 56 | — |

**NEX-C01 is still not in the repository.** The comparison is against the supplied plaza and Axis concept art (D05 board) and Rev 3.

### Landmarks (greybox stand-ins)

| Landmark | Placement | Specification |
|---|---|---|
| Aetherian Axis | Plaza centre | Total height 180; crystal 60 (z 102–162), suspended with no support (Rev 3); three rings, the outer exactly 200 in diameter, on independent tilted pivots, each spinning at its own rate (Stage A driver placeholders). Rev 4 foundation (proposed): ceremonial platform 110 × 1 and four-tier pedestal 85 × 20 with four 16-wide stairs and an energy well. Visual-only energy beam from the well to the crystal (separate VFX object) |
| Convergence Gate | Portal Sanctuary, r = 318 | Ring portal about 57 studs across, facing the plaza. Rev 2: open forecourt, marked bypass lanes, cathedral screen behind |
| Founders' Statues | Arrival road mouth, r = 150, 29 studs either side | About 37 tall including the 10-stud plinth, facing the arrival route |
| Orrery | Class Sanctuary terrace (+24, raised 8) | Armillary rings and a central globe |
| Lower Seal | Commons belt, SSW (−112.5°, r = 150) | Sealed hatch; future Lower Nexus access |
| Void remnants | r 560–1,850, z −160 to +240 | Towers, arches, cathedral shells and crystal clusters |

These placements are proposals. Their canonical meaning remains subject to lore reconciliation, and no characters, history or revelations were added.

### Future expansion access points

- **EXP-01:** the Lower Seal.
- **EXP-02 to EXP-05:** sealed strata gateways at the four promenade diagonals. They have bridge stubs into the void, outside the safety line.
- **Fast-travel markers:** one internal fast-travel node marker per district square, for travel unlocked later.

## 4. Stage A validation (Blender geometry ray tests, Revision 4)

| Check | Rev 4 | Rev 3 |
|---|---|---|
| Walkable path samples | 4,642. New: two 360° circulation rings around the foundation (platform r 54.2, plaza r 60); pedestal stairs at three lanes (ascending and descending); pedestal top | 4,230 |
| Overhead clearance on paths | No sample under 7 studs | Same |
| Obstructions on routes | Only the Convergence Gate footprint. Both circulation rings, all four pedestal flights and the top are clear | Same |
| Third-person camera boom (12 back, 4 up) | **49 blocked: 5 behind the Convergence Gate** (unchanged), plus 44 caused by the new 20-stud pedestal. Of those, **24 are descending the pedestal stairs** (the probe hits the upper steps) and **20 are plaza points within 12 studs of the pedestal with the player facing away** (the probe hits the pedestal). **Clear:** ascending the stairs, facing the Axis from the same plaza points, both circulation rings, and every plaza point beyond 12 studs | 5 |
| Pedestal stairs | Riser 1, tread 1.5, 16 wide, four flights. Stairs only; the top is ceremonial, not a service | 12 wide |
| Step-free network | Unchanged: plaza → every district; complete 8-bridge loop; promenade through the Merchant, Training and Arrival rear exits. Five rear exits are stairs only | Same |
| Void-edge protection | 1,065 of 1,065 by parapet; 1,065 of 1,065 by safety volume | Same |
| Sightlines to the Axis crystal | 31 of 38. All 8 new platform-edge points around the pedestal are clear, and the beam is excluded. The same 7 promenade points behind districts are blocked | 23 of 30 |
| Travel time to essential services | All 15 under 30 s jogging; longest 25.8 s | Same |
| Gathering space | About 25,100 sq studs outside the pedestal and stair feet: **502 per player at 50** (R15 footprint 2.1) | 551 |
| R15 scale | 5.638 rig. On the pedestal flight the 20-step rise is about 3.5 R15 heights | — |
| Height envelope | Unchanged: 324 structural; Axis top z 180 | Same |
| Geometry (greybox) | 593 objects, 473 meshes, about 132,600 triangles, 14 materials | About 128,900 |

"Step-free" and "accessible" mean slope ≤ 22°, risers ≤ 1 and an unobstructed path in Blender ray tests. That is not an accessibility certification. Landings, rest areas and real Roblox `Humanoid` behaviour are not tested.

**These are Blender geometry checks only.** They do not prove Roblox collision, streaming, frame rate or multiplayer performance.

## 5. Open items for the director

Resolved in Rev 3: the Arrival–Forge slope; the bridge loop (now verified step-free); camera obstructions from the plaza obelisks, rear-ramp hall corners and cross-street lamps.

Still open:
1. **Axis pedestal camera occlusion** (new in Rev 4). 44 probe blocks: descending the pedestal stairs, and standing within 12 studs of the pedestal facing away. This is inherent to a 20-stud solid landmark, so log it for Roblox camera validation (the default camera zooms in on occlusion). Possible later fixes, if needed:
   - let the cheek walls and tiers pass the camera through;
   - reduce the pedestal height.
2. **Pedestal proportions** (110 / 85 / 20) are Director-approved final greybox dimensions.
3. **Camera behind the Convergence Gate.** The 5 boom samples behind the gate need validation against the real Roblox camera (occlusion zoom or transparency). Options for later stages:
   - make the gate ring non-occluding for the camera;
   - push the gate to r ≥ 330 so the strip behind it is shorter than the boom.
4. **Rear entrances that are stairs only:** Portal, Class, Forge, Party and Guild (rises of 16 and 24; a 22° run doesn't fit the 36-stud belt). Step-free alternatives:
   - promenade ↔ Merchant, Training or Arrival rear ramps ↔ bridges, or
   - the plaza ramps.
5. **Elevators** listed in NEX-D04 are not modelled.
6. **Axis pedestal top** is stairs only (ceremonial). Decide whether it needs a ramp.
7. **NEX-C01 source.** It is not in the repository; the Rev 3 targets are taken from the director's review text.
8. **NEX-D06–D09 approved; D10 in review.** See [`NEXUS_DESIGN_GATES.md`](NEXUS_DESIGN_GATES.md).

## 6. Preliminary optimization concerns (for Stage B and integration)

- **Object scale.** Greybox objects carry no non-uniform scale; dimensions are in the geometry. Remnants and parts are single meshes per element.
- **N-gons and parts.**
  - About 765 n-gons remain (695 in r1), mostly sector caps.
  - Final modular meshes must be triangulated and split for Roblox, which has a MeshPart limit of 20,000 triangles each.
- **Unique materials.** 14 now. Stage B should keep a small shared material library (NEX-D06) with trim sheets.
- **Lights.** Lantern windows and lamps are emissive. The greybox uses 13 lights. Roblox needs a light budget per area (asset standards: about 8–12 shadow-free local lights within a 60-stud radius).
- **Distant silhouettes.** The 30 remnants and the rim towers are candidates for low-detail meshes and StreamingEnabled tuning.
- **Axis rings.** The animated rings (about 11,400 triangles in the Axis; Rev 4 pedestal and platform add about 6,700) should become lightweight rotating meshes in Roblox.
- **Chasm energy falls.** 250-stud emissive planes. They become particle or beam effects in Stage B or VFX.
- **Kill plane.** Marked at z −300 for integration (Roblox `FallenPartsDestroyHeight`).

## 7. Change log

| Date | Change |
|---|---|
| 2026-12-03 | Stage A master greybox submitted for director review (this record). Not approved; Stage B not started |
| 2026-12-03 | Stage A Revision 2 resubmitted after director review: composition and silhouettes revised, ramps, bridges, Portal forecourt and Arrival rear connection added, revalidated. Design gate register added. Not approved; Stage B not started |
| 2026-12-04 | Stage A Revision 3 submitted. Rev 2 conditionally accepted as the foundation. Axis foundation reconciled with NEX-C01 targets (platform 100, tiered base 70 × 12, column removed, outer ring exactly 200); Arrival–Forge bridge 21.0°; camera-boom blocks 19 → 5; step-free network verified. Not approved; Stage B not started |
| 2026-12-04 | Stage B01 submitted (Central Plaza and Aetherian Axis architecture, section 8). NEX-C01 replacement registered. Not accepted; B02 not started |
| 2026-12-03 | Stage B01 Revision 2 accepted by the director as submitted (section 8.7). B02 not started and not authorized |
| 2026-12-03 | Stage B01 critical geometry distortion correction (Revision 3 in progress, section 8.8): root cause stacked solids with hidden faces 0.02–0.3 behind visible ones; layers integrated by exact boolean union; buried-surface scan B01 hits about 193,000 → 0; audit clean. Submitted for review; not accepted; B02 not started |
| 2026-12-03 | Stage B01 Revision 3 radial alignment correction added (section 8.9): entrance-mouth ticks replaced by centreline-parallel frame lines at all eight entrances, octagram strips clipped at the runners, overlapping runner-axis stars removed; placements exact; 248,621 triangles. Not accepted |
| 2026-12-03 | Stage B02 Portal Sanctuary r1 submitted (Workstream B, section 9) under the extended GOV-04 exception: director layout decision "forecourt sanctuary"; Stage A pathways preserved; buried-surface scan B02 = 0; 22 / 22 route targets; 37,572 triangles; four concept vs Stage A conflicts for director decision. NEX-C03 PNG registered. Not accepted |
| 2026-12-04 | Stage B02 r1 rejected by the director (section 9.7): NEX-C03 now governs the sanctuary's architecture, Stage A its placement and circulation. Revision 2 simplified massing submitted (section 9.8): concept front proportions within 2 %; proposed Gate resize, dormant portal relocation, rear towers removed; 26 / 26 route targets. Not accepted; no detailing |
| 2026-12-04 | Stage B02 Revision 2 full-footprint revision submitted (section 9.9): sanctuary extended into the available district depth (facade y 226, depth 110.4, depth/width 0.80 vs concept about 0.8); wings rebuilt as enclosed step-free walkways carrying the GLD–CLS route; dormant portals kept at Stage A positions; rear stairs removed under director chat authorisation, parapet closes the opening; 36 / 36 route targets; 7,274 triangles. Not accepted; no detailing |
| 2026-12-04 | Stage B02 Revision 2 refinement g1 submitted (section 9.10) under the director's conditional massing approval (D1–D9) and interior corrections directive: Gothic quadripartite ribbed vault replaces the rejected double-lobed ceiling; purpose-built Gate aedicule (clasped monuments, mounting screen, ambulatory) replaces the capped blocks; coped rear gable for the D1 transition; fast travel (0, 214) validated; D6 audit: no connection or step-free connection lost, no reserved access dependent, +836-stud detour to the promenade behind the Portal, options D6-A/B; 42 / 42 route targets; 41,022 triangles. Not accepted; D6 gate open; no detailing |
| 2026-12-04 | Stage B02 g1 accepted by the director with three corrections; correction pass g2 submitted (section 9.11): wings shortened 2.0 per side to clear the platform parapet (width 137.2 → 133.2), wing roofs as cross gables fused with the nave roof, symmetrical rear parapet (15 mirrored bays) replacing the g1 infill, L-junction eaves and cornice at the aisle/wing corner; 42 / 42 route targets; 41,190 triangles; D6 unchanged, gate open pending D6-B confirmation. Not accepted; no detailing |
| 2026-12-04 | Director confirmed D6-B (rear stairs stay removed, rear closed, detour accepted; **D6 gate closed**) and the revised D8 width 133.2 (section 9.11). The g2 corrections remain under review; no detailing until D9 permission |
| 2026-12-04 | Director accepted the g2 correction pass (section 9.11) as the B02 massing baseline and granted D9 permission: detailed architectural construction of the Portal Sanctuary begins (detail pass d1). No materials/PBR stage, export, Studio or merge |
| 2026-12-04 | B02 detail pass d1 submitted (section 9.12): NEX-C03 detail set (gold arch rims and archivolts, lancet tower windows, string courses, rear-window tracery, buttresses, plinth, ridge caps, interior glow strips, floor lines, nosings). Corrections: turret 1.0 proud of the wing end wall with the roof stopping at the turret (director feedback); visible coplanar overlaps removed. 42/42 targets; 53,338 triangles. Not accepted |
| 2026-12-04 | B02 detail revision d1r2 submitted (section 9.12.1), after director feedback: facade and rear gables raised into parapets standing 0.45 above the roof; roof and facade gold joined into one connected network (ridge caps into copings, wing-gable ridges and barges, pier caps, tower bands). 42/42 targets; 53,868 triangles. Not accepted |
| 2026-12-04 | Director accepted detail revision d1r2 "for now" (provisional detail baseline; gable pitch and opening-rim bands left open; no further stage authorised) |
| 2026-12-04 | NEX-G01 Portal District Gate r3 submitted (section 10) from the director-approved NEX-G01 concept (registered at `docs/concept-art/NEX-G01_Portal_District_Gate.webp`): two slender towers, layered two-centred pointed arch, apex crest, banners; clear width 60 (Stage A maximum, keeps the step-free ramp landing open), axis y 189.5; clipping, mesh, symmetry, circulation and coplanar checks clean; 2,710 triangles. Sanctuary banner stars and gold spire tips added at the director's request (section 9.12.2; 54,420 sanctuary triangles). Not accepted |
| 2026-12-04 | NEX-G01 r3b submitted (section 10.1): gold arch rolls continue down the jambs to the ground (director feedback); 2,802 triangles. B02 detail batch d2 submitted (section 9.12.3): buttress pinnacles, rear corner piers, blind lancet arcading on the rear elevation, turret crown bands; 42/42 targets, no new coplanar or stacked pairs; 57,094 triangles. Not accepted |
| 2026-12-04 | B02 d2b submitted (section 9.12.3): interior glow strips on every nave shaft, connected from the gold base to the capital (director feedback); 57,214 triangles. Not accepted |
| 2026-12-04 | B02 d2c submitted (section 9.12.3): Portal ring rebuilt to the NEX-C03 portal-ring detail (stone body, gold rims, mid-face glow line, seven faceted gold clasps, static vortex surface); D5 dimensions kept; 62,098 triangles. Not accepted |
| 2026-12-04 | Director accepted the d2c Portal ring as submitted ("Accept"): full ring kept (about 5.5k triangles), static vortex with animation left to Roblox VFX. The rest of d2/d2b and NEX-G01 r3b are still awaiting a decision |
| 2026-12-04 | Director accepted B02 detail batch d2 and revision d2b, and NEX-G01 r3b, as submitted ("Accept all three"). Built as accepted: corbelled buttress pinnacles; portal-ring studs and the broad front stair out of scope; gate clear width 60, springing 27, axis y 189.5. The stand-in `NEX_POR_EntryArch` stays hidden, not deleted. No Stage C, export or Studio authorised |
| 2026-12-03 | Stage B01 Revision 3 submitted (Workstream A, section 8.9): radial placement, merged inlays, layered arcades, unified obelisks, staircase classification, craftsmanship audit clean; triangles 264,609 → 248,937 by chord reductions; about 69,000 over the provisional 180,000 (director decision). Not accepted |
| 2026-12-03 | Stage B01 Revision 2 submitted after director review (section 8.6): integrated buttresses replace pavilions, 8 stair-head lanterns, well braziers removed, continuous facades and stairs, blind arcades, profiled gold, well mechanism, profiled rings, elongated crystal; continuity audit clean. Not accepted; B02 not started |
| 2026-12-04 | Stage A Revision 4 submitted (Axis only): platform 110, pedestal 85 × 20 with monumental stairs, buttresses and an energy well; visual-only energy beam restored as a separate VFX object; Axis 180 / crystal 60 / rings 200 kept. Not approved; Stage B not started |

## Director acceptance and D10 reconciliation

Stage A r4 approved; 49 camera probe blocks deferred to Roblox integration (24 descending pedestal stairs, 20 nearby facing away, five behind Gate). Historical submission entries above remain historical. No Stage B, export, Studio or merge authorization. See [consolidated Nexus Bible](NEXUS_DESIGN_BIBLE.md) for release and narrative boundaries.

## Director authorization — B01 scoped GOV-04 exception

NEX-C02 Central Plaza visual reference approved (PR #108 comment 7399871292). Sequential area-by-area concept and implementation review replaces advance approval of all district concepts. Director grants conditional GOV-04 exception solely for NEX-001 Stage B01 Central Plaza and Axis Blender architecture. Before geometry edits, recover and verify original NEX-C01 or obtain explicit Director approval of a replacement; if unavailable stop at reference recovery and report. Preserve Stage A r4 checkpoint, approved dimensions, step-free network, deferred elevators, 49 runtime camera checks, provisional budgets, unresolved lore and all other dependencies. No other districts, Stage C, export, Studio, merge or publication. Submit B01 evidence and stop for Director acceptance. All earlier blanket Stage B holds remain in effect outside this exception.

## Director approval — NEX-C01 replacement
Director approves the latest replacement Aetherian Axis concept as a visual reference. The original reference is unavailable; the replacement satisfies the B01 reference dependency. Written approved dimensions, lore and rig standards override illustrative labels and unapproved narrative in the artwork. B01-only Blender architectural production may proceed under the scoped GOV-04 exception. PNG pending local placement and repository upload by Claude; proposed filename NEX-C01_Aetherian_Axis.png. No other districts, later stages, export, Studio, merge or publication authorized.

## 8. Stage B01 — Central Plaza and Aetherian Axis architecture (Revision 2 accepted)

**Status:** r1 reviewed by the director (revision required); Revision 2 (section 8.6) **accepted by the director on 2026-12-03** as the B01 architecture baseline. B02 is not authorized. Scope is the director's B01-only GOV-04 exception. No other district, no B02–B04, no Stage C materials, no export, no Studio change, no merge.

**References:**
- **NEX-C01:** the original could not be recovered from local project folders, the vault, archived concepts or earlier session records. The director approved a replacement; it is stored at [`docs/concept-art/NEX-C01_Aetherian_Axis.png`](../docs/concept-art/NEX-C01_Aetherian_Axis.png). Its status label and specification table are illustrative; the approved dimensions, lore and rig standards override them.
- **NEX-C02:** Central Plaza, director-approved.

**Baseline:** a separate B01 working file was created from the Stage A r4 checkpoint. The r4 checkpoint and every earlier checkpoint, script and validation record are unchanged.

### 8.1 What B01 builds

The 33 r4 greybox objects for the plaza and Axis are replaced by 217 B01 objects. Everything else in the master scene is unchanged.

| Element | B01 |
|---|---|
| Plaza paving | Concentric stone courses with jointed flagstones; flush gold courses, an eight-point star inlay and radial ticks; four 15.6-wide processional runners to the stair feet. Every inlay is flush (≤ 0.085) |
| Ceremonial platform | 110, one 1-stud riser; gold coping and riser band; paved ring |
| Pedestal | r4 tier massing kept exactly (85 × 20, four 5-stud tiers). Added plinth courses, gold copings, blind Gothic arcading with violet lancet glyphs, paved top, and a balustrade with lantern posts between the stair heads |
| Stairs | Four 16-wide flights, riser 1, tread 1.5 (r4 positions). Gold nosings, cheek posts, foot newels with lanterns (r4 footprint), head posts |
| Buttresses | Four diagonal Gothic buttress pavilions inside the r4 envelope, with niches, banners, pinnacles and braziers |
| Energy well | 18; ribbed gold curb, stepped bowl; eight braziers |
| Crystal | Faceted, 60 tall (z 102.2–162.2), suspended, origin at its centre |
| Finial | Floating crown star, z 166–180 (Axis top 180), not attached |
| Orbital rings | Three gold bands (outer diameters 200 / 165 / 128) with engraved channels, scrollwork, wrapping bands and star ornaments that stay inside the band radius. Each ring is a separate object on its tilted pivot |
| Energy beam | Visual-only translucent core and halo; not structural, not collidable |
| Arcades | The seven r 158 arcades on their r4 piers: Gothic pointed arches, colonnettes, balustrade, pinnacles, hanging lanterns. See-through, not a continuous wall |
| Obelisks | Sixteen at the r4 positions (r 126), instanced |
| Plaza lanterns | Sixteen at the r4 positions (r 98.5), instanced |
| Entrance framing | A pair of gate pylons at every plaza road mouth, outside the avenue width, and flush gold thresholds. District layouts unchanged |

**Prepared for Roblox, not implemented:**
- the crystal, each ring, the finial, the energy well, the well surface, the beam proxy and the brazier flames are separate objects;
- emissive inscriptions are separate objects with one material;
- 102 VFX attachment points;
- hidden simplified collision proxies, one smooth ramp per stair flight;
- export-group and detail-tier tags on every object.

No Roblox effects, animation or gameplay are implemented. The Axis has no assigned narrative identity and is not identified as a Celestial Anchor.

### 8.2 Validation (Blender geometry only; not runtime validation)

**Locked dimensions:** all 11 hold, measured from the geometry: plaza 200, platform 110, pedestal 85 × 20, Axis 180, crystal 60, outer ring 200, well 18, stairs 16 × 4, rings 3.

| Check | Stage A r4 | B01 |
|---|---|---|
| Path samples / obstructed | 4,642 / 18 (Convergence Gate) | 4,642 / 18 (same) |
| Overhead clearance under 7 | 0 | 0 |
| Camera-probe blocks | 49 | 25 (5 gate, 20 near the pedestal facing away) |
| Void edges protected | 1,065 / 1,065 | 1,065 / 1,065 |
| Axis sightlines | 31 / 38 | 31 / 38 |
| Step-free network, travel, stairs | Verified | Unchanged |

- The r4 validator was re-run on the r4 checkpoint and reproduces 49. The 24 descending-stair blocks came from the r4 brazier blocks; the slimmer B01 braziers no longer block the Blender probe.
- **All 49 r4 camera samples remain mandatory Roblox integration tests.** Blender results are not runtime validation.

### 8.3 Performance (NEX-D07 provisional budget)

| | Triangles |
|---|---|
| B01 render geometry (111 mesh objects) | 125,878 |
| Plaza and Axis including the unchanged inner ring | 128,182 of about 180,000 |
| Collision proxies (hidden) | 3,656 |

- **Largest share:** the three rings, about 48,600 (39%), mostly ring scrollwork and runes. They are the first LOD or trim-sheet candidate.
- **Materials:** temporary previews only, D06 palette values; 7 preview materials were added. No UVs, textures or bakes.
- **Instancing:** obelisks, lanterns and pylons are instanced.

### 8.4 Evidence (local, not in this repository)

`Assets/NEX-001_Nexus/StageB01/` holds:
- **renders:** full Nexus aerial; plaza aerial; player approach from Arrival and from Portal; pedestal close-up; crystal and ring close-up; stair and buttress detail; arcade and obelisk detail; top-down circulation; R15 scale;
- **comparison sheets:** Stage A r4 vs B01, and NEX-C01 vs B01;
- validation JSON, scripts, working file and the B01 review checkpoint.

### 8.5 Outstanding items and director decisions

1. Accept or revise B01.
2. Accept the ring triangle density, or request a lighter treatment now.
3. Carried forward:
   - 49 runtime camera samples;
   - stairs-only pedestal top (ceremonial), with elevators deferred;
   - Convergence Gate obstruction and seven promenade sightlines (outside B01);
   - VFX and material placeholders;
   - unresolved lore;
   - provisional performance budgets;
   - GOV-04 outside this exception.
4. Authorize the next area (B02) after acceptance.

### 8.6 Revision 2 (2026-12-03)

The director reviewed B01 r1 and required revision (B01-R2-01 to R2-11). The plaza composition, approved dimensions, floor patterns, circulation and arcades are preserved. The r1 review file was kept unchanged as a checkpoint; R2 was built on a copy.

| ID | Change |
|---|---|
| R2-01 | The four diagonal pavilions (roofs, gables, niches, banners, braziers) are removed. Each is replaced by one integrated stepped Gothic buttress that follows the tiers, with weathering caps, recessed lancet panels and a slender pinnacle pier on the upper parapet |
| R2-02 | Exactly 8 upper-pedestal lanterns, on head piers framing the 4 stair entrances (r1: 24). Foot newels end in stone finials; intermediate cheek posts removed |
| R2-03 | The 8 well braziers are removed with no replacement |
| R2-04 | Each tier facade is one continuous profile (plinth, frieze, cornice, layered gold coping) ending exactly on the cheek-wall planes; upper parapet flush with the tier wall; cheek walls are full-height solids with one continuous coping; arcade parapets and copings are continuous mitred sweeps |
| R2-05 | Each flight is one stepped solid (riser 1, tread 1.5, width 16) with a closed landing slab under the upper platform (r1 had a gap of up to 1.7 between the curved platform edge and the top tread) and a tiled apron at the foot |
| R2-06 | Lancet "windows" replaced by recessed blind Gothic arcades with roll mouldings, ribs and capitals |
| R2-07 | Flat gold bands replaced by bevelled copings, half-round astragals, flush chamfered nosings and inlays |
| R2-08 | Energy well rebuilt as a mechanism: housing ring, profiled curb (diameter 18, height unchanged), three concentric stepped rings and a recessed chamber; the beam rises from the chamber floor |
| R2-09 | Rings have a profiled section (chamfered rims, sunken channel), curved clamps and channel ornament; radii, pivots, tilts and diameter unchanged; no animation |
| R2-10 | Crystal elongated and sharply faceted per NEX-C01 at 60 studs; beam remains a separate visual-only proxy |
| R2-11 | New geometry continuity audit (below) |

**Continuity audit (Blender geometry only):** floating parts 0 (r1 16), z-fighting faces 0 (r1 608, a coincident face inherited from the r4 massing, now fixed), stair holes and profile deviations 0, wall gaps 0, flipped normals and zero-area faces 0. Intentional embedded joints (mouldings into walls, stair solids under the platform, copings into piers, nested well rings) are documented separately and are not defects. Independent components (rings, crystal, finial, beam, inscriptions, gold-trim objects) stay separate.

**Validation:** all 11 locked dimensions unchanged; 4,642 path samples with the same 18 Convergence Gate obstructions; no overhead clearance under 7; 1,065 of 1,065 void edges protected; 31 of 38 sightlines; Blender camera-probe blocks 17 (r1 25, r4 49). The 49 r4 camera samples remain mandatory Roblox integration tests.

**Performance:** plaza and Axis about 148,800 triangles against the provisional 180,000 allocation (r1 about 128,200). The increase is the pedestal facade and well; the rings are about 17,000 lighter.

**Evidence (local, not in this repository):** r1 vs R2 comparison at identical cameras, plaza aerial, pedestal, upper platform and well, stair upper and lower connections, parapet and pillar junctions, rings and crystal, player-level approaches, neutral-lighting geometry renders, audit and validation records, and the R2 review checkpoint.

**Director decisions:** accept or revise B01 R2; confirm lantern-free foot newels; authorize B02 after acceptance. Items carried from 8.5 are unchanged.

### 8.7 Director acceptance (2026-12-03)

The director accepted B01 Revision 2 as submitted. It is the Central Plaza and Aetherian Axis architecture baseline for later stages.

- **Accepted as submitted:** exactly 8 upper-pedestal lanterns at the stair heads, with lantern-free foot newels ending in stone finials.
- **Preserved:** the B01 r1 checkpoint, the Stage A r4 baseline and all earlier checkpoints, unchanged.
- **Not authorized by this acceptance:** B02 or any other district, Stage C materials, final lighting, VFX production, export, Roblox Studio integration, or merging the review PR.
- **Carried forward:**
  - the 49 Stage A camera samples, as mandatory Roblox integration tests;
  - the stairs-only pedestal top;
  - the Convergence Gate obstruction and promenade sightlines;
  - ring density, to review again at Stage E;
  - temporary materials and VFX;
  - the provisional Map 1 arrival contract.

### 8.8 Revision 3 in progress: critical geometry distortion correction (2026-12-03)

**Status: corrected and submitted for director review; not accepted.** Revision 3 (targeted architectural quality pass B01-R3-01 to R3-06) is in progress on a separate working file. The Revision 2 checkpoint and all earlier checkpoints are preserved unchanged.

The director reported widespread visual distortion consistent with severe z-fighting across the plaza paving, gold floor inlays, pedestal tier mouldings, stair nosings and circular perimeter geometry.

**Root-cause investigation:**
- **No duplicate objects.** No stale earlier-revision geometry and no duplicating modifiers; normals consistent.
- **Root cause: stacked solids.** Since r1, decorative and structural layers were built as separate closed solids stacked on, or sunk into, their supports. Examples: paving tiles on a joint bed, runner slabs and gold inlays on tiles, mouldings and gold trim on tier walls, nosings on treads. Each overlap left a hidden face 0.02–0.3 studs behind a visible face.
- **Amplifier: viewport depth range.** The default Blender viewport clip range (0.01–1000) resolves only about 0.06 studs at 100 studs and 0.24 at 200, so those hidden faces showed through as blotches. This amplifies the defect; it is not the cause.
- **Why earlier audits passed.** They flagged only near-coplanar pairs within 0.012 studs, so these stacks went undetected.
- **Measured.** A new buried-surface scan (1.07 million vertical rays over the plaza and Axis) found about 18 % of the B01 area affected in the accepted R2 baseline. It is not an R3 regression.

**Correction (geometry, not lighting, materials or camera settings):**
- **Exact boolean union.** Overlapping solids are merged into one manifold surface per group: plaza floor; Axis platform; pedestal with mouldings, stairs, buttresses, well and inscriptions; rings; arcades; and the obelisk, pylon and lantern meshes. No face survives inside another solid. Inlays and mouldings become true flush or raised features of the surface that carries them; nothing was raised as a workaround. Object names, materials and dimensions are unchanged.
- **Touching parts embedded.** Parts that only touched their support (pylon and obelisk panels, die sills, floor runes, runner lozenges) are now embedded, with their visible faces unchanged.
- **Lantern plinths.** Where a lantern plinth stands on the gold ring, the inlay now stops at the plinth.
- **Stage A overlaps near the plaza.** The Stage A inner ring, Lower Seal and district-approach placeholders seen from the plaza had their self-overlaps merged in place, with no shape change.
- **Viewport clip range unchanged.** The after-evidence uses the same views as the before-evidence.

**Validation (Blender only):**
- **Buried-surface scan:** B01 hits fell from about 193,000 to 0 vertical. The only horizontal residuals are 0.0-gap edge ties.
- **Continuity audit:** 0 floating parts, 0 z-fighting, 0 unseated bases, 0 stair holes, 0 wall gaps, 0 flipped normals, 0 zero-area faces; all 34 arcade lantern mounts.
- **Circulation, sightline and void validation:** unchanged from R2.
- **Layout and dimensions:** radial layout and locked dimensions unchanged.
- **Visual check:** ten identical viewpoints (aerial, mid, close, orbit, zoomed-out and player level) in solid, material preview and rendered modes show the distortion removed.

**Director decisions:**
- **Triangle budget.** B01 render triangles are now about 265,000, against the provisional 180,000 (R2 about 149,000), because the boolean splits faces along every former overlap. Optimization is possible.
- **Viewport clip start (recommended, not applied).** A clip start of 0.1–0.5 suits this 1-stud scale.
- **Out of scope.** Faint far-distance viewport striping on Stage A district geometry, outside B01, was not modified.

**Superseded:** the Revision 3 package is complete and submitted (section 8.9).

### 8.9 Revision 3 submitted (Workstream A, 2026-12-03)

**Status: submitted for director review; not accepted.** This package completes the targeted quality pass B01-R3-01 to R3-06 on the accepted Revision 2. It keeps the distortion correction (section 8.8); the corrected checkpoint is preserved unchanged, and this submission is a new checkpoint.

| Item | Result |
|---|---|
| R3-01 radial placement | Gate pylons on r 101, obelisks on r 130, plaza lanterns on r 98.5. In each district segment the sequence pylon, lantern, lantern, pylon is evenly spaced at 8.535°. Mirror-symmetry error 0. 16 of each type. Lantern plinths seated in cut-outs in the gold ring |
| R3-02 floor and inlays | One gold inlay network set into the paving; runner slabs as their own solid; edge kerb closes the seam to the Stage A inner ring; no stacked strips |
| Z-fighting audit | Section 8.8. Re-verified on this build: buried-surface scan B01 = 0 |
| R3-03 arcades | Layered Gothic arcades on the unchanged footprint and height envelope (piers with capitals and abaci, ribs, colonnettes, two-order pointed arches, recessed spandrels, continuous entablature and parapet, pinnacles). Hanging lanterns on integrated mounts (34 / 34). Gold reduced to hood mouldings, fillets, cornice band and finials (D06) |
| R3-04 obelisks | Unified obelisks with panels following the taper; heights and the 6 × 6 envelope kept |
| R3-05 district staircases | Classified as Stage A placeholders: the approach stairs beyond the plaza edge belong to the district packages. Only self-overlaps were merged; shapes unchanged |
| R3-06 craftsmanship audit | 0 floating, 0 z-fighting, 0 unseated, 0 stair holes or deviations, 0 wall gaps, 0 flipped normals, 0 zero-area faces |

**Topology reduction.**
- **Applied:** chord counts reduced where the change is not visible:
  - tier mouldings 1.5° → 2.5° (sag at most 0.01 studs);
  - ring profiles 192 → 144;
  - floor gold rings 192 → 144;
  - platform 160 → 128.
- **Result:** B01 render triangles 264,609 → **248,937**, instances counted (226,295 unique mesh data).
- **Not applied:** a coplanar convex face-merge pass, evaluated at about 3 % saving. Limited dissolve stays excluded.
- **Triangulation check:** triangulated area matches polygon area within 1.9 % on every face. The 1.9 % occurs on cylindrically wrapped arch faces and is caused by curvature; no triangle spans a hole.
- **Remaining overage, for director decision:** about 69,000 (38 %) over the provisional 180,000. The exact boolean integration added about 78,000. Further cuts need visible simplification or a dedicated retopology pass.
- **Options for the director:**
  - (a) accept about 249,000 within the 800,000 district and 1.5 million totals;
  - (b) authorize a retopology pass;
  - (c) name the ornament to simplify.

**Validation (Blender only; Roblox runtime validation pending):**
- Same results as section 8.8:
  - 4,642 path samples; the 18 obstructions are by the Stage A Convergence Gate on the Portal avenue;
  - no overhead clearance under 7;
  - 31 / 38 sightlines;
  - longest jog 25.8 s;
  - 17 stairs pass;
  - 48 doors pass;
  - void edges 1,065 / 1,065;
  - step-free to every district.
- Locked dimensions unchanged.

**Evidence (local, not in this public repository):**
- 31 EEVEE and 16 neutral renders. Every Revision 2 camera is repeated with identical placement, plus new views:
  - radial spacing (top-down);
  - inlay and lantern seat;
  - arcade front, rear and side;
  - lantern mount;
  - obelisk;
  - the four staircase-classification views.
- Comparison sheets: Revision 2 vs Revision 3 (two rendered sheets and one neutral sheet) and a detail sheet.
- The distortion before/after set.
- Report: `Assets/NEX-001_Nexus/StageB01R3/NEX001_STAGE_B01R3_REPORT.md`.


**Radial alignment correction (director directive, added to Revision 3, 2026-12-03).**
- **Audit.** The whole Central Plaza was audited against a common origin, the plaza centre, and the eight district axes. All eight entrances were compared top-down in their own district frames.
- **Systematic findings, identical at every entrance, corrected in the generator:**
  - **Splayed radial gold ticks inside each entrance mouth** (16 instances). They were replaced by entrance frame lines parallel to the avenue centreline, on the gate-pylon lines.
  - **Octagram strips crossing the processional runners diagonally.** They are now clipped at the runner side faces.
  - **Octagram stars overlapping the runner stars** (4 instances). They were removed on the runner axes.
- **Unchanged.** The threshold bars, centred threshold stars and gate pylons were already perpendicular, centred and mirror-exact.
- **Results:**
  - **Placement.** Pylon, obelisk and lantern radius spread is 0. Rotation error is 0°: pylons and obelisks are aligned to the avenue, and lanterns are radial. Left/right offset error is 0. The gold rings lie on circles about the origin, within 0.023 studs (the chord sag).
  - **Symmetry.** Same-class entrances match at raster-noise level. The mirror residue halves with each doubling of render resolution, so it is rasterisation noise.
  - **Integrity.** The audit is clean and the buried-surface scan shows B01 = 0.
  - **Triangles:** 248,621.
- **Evidence (local):**
  - a true top-down orthographic plate with radial construction guides covering all eight entrances;
  - an entrance before/after sheet;
  - all R3 renders regenerated.
- **Submission checkpoint.** A new checkpoint becomes the submission. The earlier checkpoints are preserved.

## Director approval — NEX-C03 Portal Sanctuary
Director accepts latest single-level production concept sheet. Open Gothic entrance, unobstructed central hall, rear interior Convergence Gate, no upper floor or balcony, sparse lanterns. Dark front elevation must not be interpreted as a wall. Illustrative floor plan and exploded view are not validated geometry; approved Stage A dimensions, accessibility and D06 palette govern. Concept approval only; B01 R3 acceptance and separate scoped B02 Portal Sanctuary authorization remain required. PNG placement/upload pending. No merge, export or Studio changes.

Repository placement (recorded 2026-12-03, not part of the director's text above): [`docs/concept-art/NEX-C03_Portal_Sanctuary.png`](../docs/concept-art/NEX-C03_Portal_Sanctuary.png).

## 9. Stage B02 — Portal Sanctuary architecture (r1 rejected; Revision 2 conditionally approved as massing; g1 accepted with corrections; g2 accepted; detail revision d1r2 accepted for now; banner stars and spire tips submitted)

**Status: r1 rejected by the director on 2026-12-04 (section 9.7). Revision 2 simplified massing (section 9.8) was followed the same day by the director's full-footprint revision directive. The Revision 2 full-footprint massing (section 9.9) received conditional massing approval (D1–D9); the g1 refinement (section 9.10) was accepted with corrections; g2 (section 9.11) is accepted as the massing baseline and D9 detailing is authorised; detail pass d1 in progress.** PR #108 is not merged. Sections 9.1 to 9.6 record r1.

**Authorization:** director directive "Nexus Parallel Architectural Production" (2026-12-03). It extends the GOV-04 exception to the Portal Sanctuary architecture only, in parallel with completing B01 Revision 3 (Workstream A). The two are separate submissions.

**Not authorized:** the Arrival and Class sanctuaries, the other districts, Stage C, lighting and VFX, gameplay, export, Studio and publication.

**Reference:** NEX-C03, approved as a concept; written Stage A dimensions, accessibility and D06 govern (see the director approval above).

**Isolation:** B02 is built in its own Blender working file. The B01 Revision 3 files are untouched. The Stage A objects it replaces are hidden in the B02 file only and are not deleted. Nothing is integrated into the Nexus master file.

### 9.1 Director layout decision (2026-12-03): forecourt sanctuary

- **Footprint.** The sanctuary occupies the Stage A forecourt and screen zone: x ±45, y 277–339.5 in the Portal district frame. Platform level z 16; sanctuary floor 17.
- **Convergence Gate.** Stays at the Stage A position r 318, inside the rear portal chamber on a raised ceremonial platform.
- **Rear exit.** A rear ambulatory leads to a central rear door under the violet window, onto the existing Stage A rear stairs.
- **Preserved and unmodified** (pathway requirement of 2026-12-03):
  - the cross street (y 252–272)
  - the CLS and GLD bridges
  - the avenue and approach
  - the terraces
  - the district buildings
  - the parapets
  - both dormant regional portals at (±54, 288)
- **Clearances.**
  - The sanctuary front stands 5 studs behind the cross street.
  - Each regional portal keeps a 7.7 clear gap.
  - Final detailing of the shared bridges and pathways stays with B04.
- **Superseded in the B02 preview file only** (hidden, not deleted):
  - the Stage A Convergence Gate stand-in
  - the cathedral screen and forecourt
  - the two round sanctuary towers, rebuilt on their own footprint and height
  - 12 forecourt and avenue-end lamps inside the new footprint

### 9.2 What r1 builds

| Element | Result |
|---|---|
| Entrance | Stairs (2 risers of 0.45, treads 2.5) flanked by step-free ramps (10.2°); landing; open facade with a three-order nested pointed arch and gold rolls; 21.6 clear; no door |
| Nave | Single level. Five stations per side (two responds, three free columns) with violet column panels; arched clerestory with violet lancets; pointed barrel vault (springing 88, apex 122.8) with gold transverse and ridge ribs; pitched roof with gold ridge (142.5) |
| Aisles and side walls | 7.5 clear; arch bays with violet panels; lean-to roofs |
| Gables | Pointed-arch front and rear gables (apex 146) with gold double outline |
| Towers | Front flanking towers 11 × 11 (top 184): tall violet crystal panels, spires, spirelets, finials, banners. Rear octagonal towers on the Stage A footprint and height (tip 224) |
| Interior fittings | Central gold compass inlay merged into the floor; 6 banners; 10 wall-mounted lanterns; no braziers |
| Portal chamber | Ceremonial platform (+1; central steps 2 × 0.5, treads 2; side ramps 14°); ambulatory 6.5 deep; rear door 10 wide; large violet rear window (22 × 60) with gold tracery |
| Convergence Gate | Separate components: architectural base, structural ring (r 22–26.5, violet channels), layered gold decorative ring (r 25.9–28.8) with symmetric ornaments, crest gems, energy-surface proxy (no VFX, no behaviour, no collision), integrated rear-chamber frame. VFX attachment empties. Placeholder interaction markers (Gate, entrance, rear exit, dormant regional portals) with no behaviour or values |
| Modular kit | Arch bay, pillar and capital, wall section, roof section, gable, tower segment, vault frame, portal ring, foundation and stairs. Logical collections; separate simplified collision proxies |

**Craftsmanship (B01 lessons):**
- Components are independent objects; there is no whole-building union.
- Overlapping parts inside a component are merged by exact boolean union.
- Contacts between components are embedded at least 0.4 deep, with no coplanar faces.
- Post-boolean micro-edges are collapsed.

### 9.3 Validation (Blender only; Roblox runtime validation pending)

- **Buried-surface scan** of the B02 region (about 850,000 rays): **B02 hits 0**.
  - Pre-existing Stage A stacking was found in the same region: the avenue overlay on the platform. It is not caused by B02 and is reported for B04.
- **Mesh checks:** 0 non-manifold edges, loose vertices, zero-area faces, duplicate vertices, inverted shells or tessellation mismatches in all 29 B02 meshes.
- **Mirror symmetry:** within 0.002.
- **Walkability** (0.5 grid; headroom 7, the EVN-RIG-R15 criterion; agent radius 1): 22 of 22 targets pass.
  - **Step-free** from the cross street to: the sanctuary, both aisles, the Gate platform, the ambulatory, both dormant regional portals, and the CLS and GLD bridge sides.
  - **Stairs only, by Stage A design:** the rear exit to the rear stairs, and the terraces.
- **Headroom:** entrance 42.6; rear door 15.2.
- **Not validated here:** Roblox runtime navigation, collision fidelity, streaming, camera and lighting.

### 9.4 Performance (NEX-D07, about 100,000 per district)

- B02 render triangles: **37,572** (26 objects).
- Collision proxies: 492.
- The kit modules are excluded.

### 9.5 Decisions requested from the director (conflicts between the concept and Stage A; r1 follows Stage A)

1. **Overall proportion.** NEX-C03 shows a broad, low building. Stage A's Gate (70 tall), screen (to 183) and towers (to 224) within the ±45 footprint make r1 about three times taller relative to its width. Keep the Stage A massing, or adopt the concept proportion? Adopting it would lower the Portal skyline.
2. **Gate size.** The Stage A Gate (Ø 57.6) fills about 93 % of the nave width; in the concept it is about half. A render-only option view at about 0.6 scale is provided; it is not built.
3. **Rear Stage A towers.** They are not in the concept. Keep, lower, or remove?
4. **Side wings.** The concept's lateral wings and cross plan would collide with the dormant regional portals. In r1 the aisles act as the side wings.

**Simplifications in r1:**
- The vault uses transverse and ridge ribs; the concept's diagonal ribs are not modelled.
- Materials are provisional.

### 9.6 Evidence (local, not in this public repository)

- **Renders:** 15 EEVEE and 14 neutral, all actual Blender renders. They cover:
  - hero;
  - front, rear, left and right elevations;
  - roof top-down;
  - floor plan with the roof hidden;
  - interior both ways;
  - player-level approach;
  - portal close-up;
  - arch, pillar and molding close-ups;
  - stair and foundation close-ups;
  - exploded assembly;
  - Nexus context;
  - a top-down contextual render of the sanctuary, the Central Plaza approach and the adjacent district connections;
  - the Gate option view.
- **Comparison and summary sheets:** NEX-C03 vs Blender, and a contact sheet.
- **Data:** validation and buried-surface scan data.
- **Report:** `Assets/NEX-001_Nexus/StageB02_Portal/NEX001_STAGE_B02_PORTAL_REPORT.md`.

### 9.7 Director review of r1: rejected (2026-12-04)

The director rejected the r1 architectural design: it did not sufficiently resemble the approved NEX-C03 production concept, and this was not a minor proportional correction. The earlier R2 refinement instructions are superseded.

**Revised design authority (director, 2026-12-04):**
- **NEX-C03 governs** the building's architectural appearance, silhouette, proportions and structural composition.
- **Stage A governs** district placement, circulation, pathway connections and functional spatial requirements.
- Stage A placeholder building heights are no longer mandatory for this sanctuary.
- This supersedes, for B02, the NEX-C03 approval note that Stage A dimensions govern.

**Required:**
- a broad symmetrical sanctuary;
- a monumental open entrance with multiple recessed Gothic arches and no blank facade above it;
- two integrated primary towers at the concept's proportions, with the rear towers removed;
- lower symmetrical side wings with repeated arcade bays;
- layered pitched roofs;
- a single-level interior with the portal at the rear.

**Constraints:**
- Preserve the cross street, inter-district connections, rear exit and accessibility network.
- Gate dimension or dormant portal position changes go to the director as proposals.
- Do not distort the building to fit greybox placeholders.
- A simplified massing model must be approved before architectural detailing.
- r1 is preserved as a rejected development checkpoint.

### 9.8 Revision 2: simplified massing model (superseded by section 9.9)

**Status: submitted for director review; not accepted; followed by the full-footprint revision directive (section 9.9). Kept as a preserved checkpoint. No detailing has started.** It is built in its own working file from the pre-r1 baseline and reuses no r1 geometry. The Stage A objects it would replace are hidden in that file only. Nothing is integrated.

**Proportions measured from the NEX-C03 front elevation** (W = 149, wing turret to wing turret). Built against concept:

| Feature | Built | Concept |
|---|---|---|
| Gable apex | 0.456 W | 0.452 |
| Tower spire tip | 0.463 W | 0.461 |
| Tower crown | 0.340 W | 0.338 |
| Wing cornice | 0.211 W | 0.210 |
| Outer entrance arch | 0.322 W | 0.320 |
| Clear opening | 0.138 W (20.6 studs) | 0.137 |
| Tower width | 0.101 W | 0.100 |

The front and rear silhouettes match within 2 %.

**Massing (studs above the platform at z 16; floor +1):**
- **Footprint:** x ±74.9, y 274–340.2.
- **Front:** straight 47.5° gable, apex 68, over three nested pointed orders (apex 48 / 42.5 / 36.3; clear opening 20.6 wide).
- **Primary towers:** 15 × 15, spire tip 69.
- **Hall:** a 3-bay nave (42 clear) with a pointed vault (apex 59) and a pitched roof (ridge 66); lean-to aisles (16 clear).
- **Wings:** lower wings x ±(41.6–74.5) with three open arcade bays, turrets to 46 and pitched roofs.
- **Rear:** chamber with a great window; rear door 10 wide onto the Stage A rear stairs.

**Proposed Stage A changes (director approval required):**
- **P1 Convergence Gate:** resized to the NEX-C03 interior proportion. Ring Ø 24 (Stage A about 57), overall 35, at r 318 unchanged.
- **P2 Dormant regional portals:** moved from (±54, 288) to (±67, 295) into the wing halls. Same size and orientation; step-free from the cross street and from the aisles.
- **P3 Rear sanctuary towers:** removed (directive). The new primary towers (tip z 85) stay the tallest in the Portal district.
- **P4 Footprint:** widened to ±74.9, at least 7.45 from the platform edges and 2.0 behind the cross street.

**Validation (Blender only):**
- 26 / 26 route targets pass: step-free to the entrance, nave, aisles, wing halls, proposed portals, Gate dais and ambulatory, and to both bridges.
- Clear widths: entrance 20.6, aisle 16.0, wing arcade 6.0, dais passage 7.5, ambulatory 8.0, rear door 10.0.
- Mesh checks clean; mirror-exact.
- The stacked-surface scan is deferred to detailing.

**Decisions requested:**
1. **Depth.** NEX-C03 implies about twice the 66–68 studs available between the cross street and the platform's rear edge. Options:
   - **A (built):** keep the compressed depth, with 3 bays and a short side elevation.
   - **B:** a lower nave roof behind the front gable.
   - **C:** a Stage A circulation change (not proposed).
2. **P1 Gate size.**
3. **P2 Dormant portals:** wing halls, or the rear-corner alternative.
4. **Plinth height:** the concept shows about 3.4; R2 keeps +1 for step-free access.
5. **Silhouette approval** before detailing.

**Evidence (local, not in this public repository):**
- Front, three-quarter, side and rear elevations, interior and floor plan, each beside the matching NEX-C03 panel.
- A top-down contextual floor plan (annotated) and a building-scale plan.
- Interior blockout views (entrance to portal, portal to entrance, wing hall).
- Stage A conflict plan, player-level, roof-plan and context aerial views.
- An R1 vs R2 front sheet.
- Report: `Assets/NEX-001_Nexus/StageB02_Portal/R2_Massing/NEX001_STAGE_B02_R2_MASSING_REPORT.md`.


### 9.9 Revision 2: full-footprint architectural and circulation revision (conditional massing approval D1–D9; see section 9.10)

**Status: submitted for director review; not accepted. No detailing has started.** This is a massing revision in its own working file. The Stage A objects it would replace are hidden in that file only. Nothing is integrated, and nothing is exported.

**Authority:**
- Director directive "NEX-001 B02 Portal Sanctuary R2 — Full-Footprint Architectural & Circulation Revision" (2026-12-04).
- Director chat authorisation (2026-12-04) to remove the stairs behind the building. The director also asked to look at the concept art again and apply it.
- NEX-C03 governs appearance, proportions and silhouette. Stage A governs placement, circulation and accessibility.

**What changed from section 9.8:**

| | 9.8 massing | 9.9 full footprint |
|---|---|---|
| Facade | y 279 | **y 226** (uses the district space in front) |
| Depth, facade to rear wall | 57.4 | **110.4** (126.4 including entrance ramps) |
| Depth/width | 0.39 | **0.80** (NEX-C03 about 0.8, visual estimate) |
| Wings | Halls holding the relocated dormant portals | **Enclosed pedestrian walkways only**, aligned with the GLD and CLS bridge landings |
| GLD–CLS route | Outdoor cross street | **Enclosed through-route:** bridge → west wing → narthex → east wing → bridge. Straight, 168 studs, step-free, independent of progression |
| Dormant portals | Moved into the wings | **Kept at Stage A positions (±54, 288)** in open portal courts, reached through a door in each wing's rear wall |
| Profile | Ridge 82 along the whole length | Full-height front block (gable 84, tower spires 85), then a long arcaded body (eave 52, ridge 64, vault apex 56). Read from the NEX-C03 side elevations. **D1 below** |
| Rear | Rear door onto the Stage A rear stairs | Closed rear gable with the great window. Rear stairs removed (authorised); a parapet closes the opening |

**Massing (studs; platform z 16, floor +1):**
- **Overall width:** 137.2, which is 92 % of the concept's about 149. The limit is the platform wedge at the bridge-landing line; the turret margin to the edge is 0.61.
- **Narthex:** cross route, 20 deep.
- **Nave:** 3 bays, 42 clear between the piers, with a wide chancel arch.
- **Aisles:** 16 clear, with a blind arcade of 5 tall bays.
- **Wing walkways:** 22.0 clear. Each has an internal 1:12.6 ramp up from the bridge deck (z 16.05 → 17.0), and its bridge door is 18 wide.
- **Rear corner turrets:** close the side arcade.
- **Interior:** single level, dark floor, compass inlay, banners on the piers.

**Convergence Gate (working reference):**
- Ring Ø 24 (inner 19.2), centre z 30.5.
- Moved from y 318 to **y 313**. The platform (35 × 14, +1) runs from y 306 to y 320 and has ramps.
- **Bypass:** 22.5 wide through the aisles. The ambulatory behind the Gate is 14 deep.
- No VFX or scripting.

**Validation (Blender only):**
- **Routes:** 36 / 36 targets pass, all step-free.
  - Targets cover the plaza approach, entrance, narthex, both walkways, both bridge decks, the nave, the aisles, the Gate platform and bypass, the ambulatory, the portal courts and both sides of each portal.
  - No reachable cell lies beyond the platform edge.
  - A 1–2.5-stud enclosed dead-end strip remains behind the rear gable.
- **Headroom, at least 7 everywhere:**

  | Location | Headroom |
  |---|---|
  | Nave | 38.9 |
  | Walkway | 30.15 |
  | Bridge door | 21.7 |
  | Aisle | 26.95 |
  | Portal-court door | 13.95 |

- **Mesh:** checks clean; mirror-exact across 90 pairs.
- **Triangles:** 5,242 massing + 2,032 trim = 7,274.

**Stage A effects (proposed; director approval required):**
- Terraces L1 and R1 removed.
- Gate, sanctuary towers, screen and forecourt superseded (as in section 9.8).
- Lamps 017–022 and 027–034 superseded.
- Rear part of the Portal approach (the rear stairs) removed, with a parapet infill along the rear arc.
- The fast-travel node (0, 262) now falls inside the narthex/nave threshold.
- The POR_Warm light now falls inside the nave.
- Bridges, parapets, avenue, entry arch and buildings 01 and 02 are unchanged.
- **Dependency:** with the rear stairs removed, this district no longer links to the outer promenade behind it. Please confirm that no route or NEX-D08 expansion access point relies on that link.

**Decisions requested:**

| | Decision |
|---|---|
| D1 | Profile: a low body (ridge 64) behind a full-height front block, or ridge 82 throughout |
| D2 | Narthex as the public GLD–CLS cross route, or an open-air crossing in front of the facade |
| D3 | Remove terraces L1 and R1 |
| D4 | Dormant portals stay at their Stage A positions |
| D5 | Gate ring 24 at y 313 |
| D6 | Record the rear-stair removal and the parapet infill; confirm the promenade dependency |
| D7 | Fast-travel node: indoors (0, 262) or forecourt (0, 214) |
| D8 | Accept the 137.2 width |
| D9 | Silhouette and footprint approval before detailing |

**Evidence (local, not in this public repository):**
- 18 renders, one for each item in the directive: elevations, three-quarter, dimensioned district plan, interior plan, interior views, walkways, bridge connections, longitudinal section, portal locations, aerial and player approach.
- 4 views of the section 9.8 massing from the same cameras.
- 11 comparison sheets: NEX-C03 vs revised, and the 9.8 massing vs revised.
- Validation JSON.
- Report: `Assets/NEX-001_Nexus/StageB02_Portal/R2_Massing/FullFootprint/NEX001_STAGE_B02_R2_FULLFOOTPRINT_REPORT.md`.

**Preserved:**
- Stage A Revision 4.
- The B01 checkpoints.
- r1.
- The section 9.8 massing checkpoint.

### 9.10 Revision 2 refinement g1: conditional-approval items and interior corrections (accepted with corrections; see section 9.11)

**Status: submitted for director review; not accepted.**
- No detailed architectural construction has started.
- No other district has been touched.
- Nothing is exported or integrated, and Studio is unchanged.
- **The D6 gate is not closed.**

**Authority:**
- Director conditional massing approval of section 9.9 on PR #108 (2026-12-04, decisions D1–D9). This is not final approval.
- Director directive "NEX-001 B02 — Interior Architectural Corrections" (2026-12-04). It rejected the f1 rounded double-lobed ceiling and the capped rectangular Gate monuments.

**Director conditional decisions (PR #108):**

| | Decision |
|---|---|
| D1 | Keep body ridge 64; refine the roof/gable transition; show matched comparisons |
| D2 | GLD–CLS route through the wings and narthex approved; keep the 22-stud wing clearance |
| D3 | Terraces L1/R1 removed only where directly displaced |
| D4 | Portals stay at (±54, 288) |
| D5 | Ring 24 at y 313 is the architectural baseline (no VFX or gameplay) |
| D6 | Rear-stair removal accepted in principle only. Requires an impact matrix and proof that it is neither the sole route nor a reserved NEX-D08 access; requires an alternate step-free connection if a dependency exists |
| D7 | Fast travel at (0, 214) preferred if it fits; provisional |
| D8 | Width 137.2 approved |
| D9 | Conditional silhouette approval; no detail until the transition, the rear composition and D6 are submitted |

**What g1 changes (the envelope is unchanged):**

| | f1 (section 9.9) | g1 |
|---|---|---|
| Nave ceiling | Rounded pointed profile; double-lobed (rejected) | **Quadripartite ribbed vault:** continuous two-centred pointed transverse arches (springing 33, apex 60.5) at every pier line; six repeated bays; pointed lateral cells (wall-rib apex 52); diagonal ribs on the true groins to gold bosses; ridge rib. Every transverse rib lands on an engaged shaft with a gold capital and base. Porch lancet vault apex 75. Clear height in the nave 41.65 |
| Gate monuments | Rectangular blocks with caps (rejected) | **Purpose-built aedicule** fused with a mounting screen. Each monument has: a three-tier stepped foundation; lower and upper shafts with recessed lancet panels and inset violet crystals; a set-back; a gold capital band; a tapered spire with corner pinnacles; and a crystal finial. Gold clasps hold the ring at its centre height |
| Rear composition | Ring in front of the rear window | Ring → clasped monuments → mounting screen with a pointed niche (it backs the ring and screens the window from the nave axis) → 16.8 ambulatory → rear wall with the great violet window. Ambulatory flank walls with blind arches |
| D1 transition | Raw drop from the 82 ridge to the 64 body | The front block ends in a **coped rear gable** standing on the body roof, with a blind rose |
| Narthex crossing | 19.2 | 17.2, to clear the diaphragm shaft; arcade openings spring at 31.6 |

**Validation (Blender only):**
- 42 / 42 route targets, all step-free where required.
- GLD–CLS route 168 studs, step-free.
- No reachable cell beyond the platform edge.
- Headroom at least 7 (nave 41.65).
- Mesh checks clean; mirror-exact across 98 pairs.
- 41,022 triangles: 26,370 massing + 14,652 trim. The vault intrados and ribs account for the increase; this is massing stage.

**D7, fast travel at (0, 214):**
- On the avenue centreline; standable and step-free.
- Minimum radial clearance 20.6; ±23.4 sideways.
- 12.65 from the entrance ramps; 18.86 from lamps 025/026.
- Clear sightlines to the entrance and, through it, to the Gate ring (98 studs).
- **Fits. Provisional pending director confirmation.**

**D6, rear-stair impact audit:**
- **Method:** Nexus-wide multi-layer grid, comparing Stage A as approved with g1.
- **Targets:** 16 outer-promenade samples, the promenade behind the Portal, strata gateways EXP-02…05, the Lower Seal EXP-01, all fast-travel nodes and all district rear exits.

| Finding | Result |
|---|---|
| Connections lost | **None.** Every target stays reachable on any route |
| Step-free connections lost | **None.** The Portal rear stairs were stairs only; step-free distances are unchanged |
| Reserved expansion access (NEX-D08) | Not dependent. EXP-02…05 stay reachable from the promenade; EXP-01 is unaffected |
| Convenience impact | Shortest route from the Portal forecourt to the promenade behind the Portal 201.6 → 1037.8 studs (+836, about 60 s at jog 14 studs/s). To strata gateway 1 (EXP-02): +586 (about 42 s). Promenade sectors 45°–135° are affected; the other ten samples are unchanged |

**D6 options for the director** (not built):
- **D6-A:** paired public descents from the open rear corner courts to the promenade, off axis, with the rear gable kept closed.
- **D6-B:** accept the detour.

**Decisions requested:**

| | Decision |
|---|---|
| G1 | Vault as the interior baseline |
| G2 | Gate aedicule and rear composition |
| G3 | D1 coped rear gable |
| G4 | D6-A or D6-B, and closure of the D6 gate |
| G5 | Fast travel at (0, 214) |

Then permission for detailed construction (D9).

**Evidence (local, not in this public repository):**
- 21 renders. Interiors use neutral Workbench lighting.
- Required views: entrance, nave centre, upward ceiling, isolated vault, both monuments, Gate front elevation, longitudinal section, dimensioned plan, D1 transition and aerial views, player-level views.
- 15 comparison sheets, including concept vs g1 for all seven NEX-C03 panels, and concept / f1 / g1 matched D1 views.
- Validation JSON and D6 audit JSON.
- Report: `Assets/NEX-001_Nexus/StageB02_Portal/R2_Massing/Refinement_g1/NEX001_STAGE_B02_R2_REFINEMENT_G1_REPORT.md`.

**Preserved:**
- Stage A Revision 4.
- The B01 checkpoints, including B01 R3 status.
- r1.
- The section 9.8 and section 9.9 checkpoints.

### 9.11 Director acceptance of g1, with corrections; correction pass g2 (accepted; D9 detailing authorised)

**Director (2026-12-04, chat):** g1 (section 9.10) is **accepted**, with three corrections:
1. The wing edges clip into the wall. Shorten them slightly for clearance, or propose another attractive fix.
2. The wing roofs should combine geometrically with the main roof.
3. The rear wall should be symmetrical.

**g2 corrections** (no other change; still massing level). Correction 4 was raised by the director during the pass:

| | Correction | g2 |
|---|---|---|
| 1 | Wing edge clip | Measured: both outer wing turrets intersected the Stage A platform parapet. Wings shortened by 2.0 per side (outer face 68.6 → 66.6; **overall width 137.2 → 133.2**). The turrets keep their width, the front windows are re-spaced, and the bridge ramp stays 1:12.6. Floor-slab rear corners follow the platform arc. Result: 0 parapet overlaps; turret clearance 1.68; wing clear width 22.0 and bridge door 18.0 unchanged (D2) |
| 2 | Wing roofs combine with the main roof | Each wing roof continues as a **cross gable** (ridge 55) whose ridge dies into the nave roof slope with true valleys. The nave roof, aisle lean-tos and cross gables are one solid. The front aisle lean-to and the wing inner gables are removed |
| 3 | Symmetrical rear wall | The Stage A rear parapet was split around the old off-centre stair opening, and g1 closed the gap with a plain infill. The rear arc between the corner posts is now a **mirrored run**: 15 equal bays, no post on the axis, the Stage A section (wall, gold coping, posts). It is a proposal copy; the Stage A original is hidden in the working file only |
| 4 | Clipping roof intersection at the aisle/wing corner (raised during the pass; director suggested an L intersection) | **L junction:** the aisle lean-to and the wing cross gable now share one eave detail (fascia 46.4–47.2 at 0.6 overhang) and meet at a mitred re-entrant corner. One L-shaped cornice wraps both walls at the same level; the aisle wall is raised to the shared eave. The lean-to runs under the cross gable into a valley instead of ending in an exposed face. The cross gable has a barge overhang at the wing ends |

**Validation (Blender only):**
- 42 / 42 route targets, step-free where required. GLD–CLS route 168, step-free.
- No reachable cell beyond the platform edge.
- Mesh clean; mirror-exact.
- 41,190 triangles.
- Fast travel (0, 214) unchanged.
- **D6 re-run unchanged:** no connection or step-free connection lost; +836-stud detour to the promenade behind the Portal.

**D6: closed (director confirmation, 2026-12-04).** The director confirmed **D6-B**. The rear stairs stay removed and the rear is kept closed behind the symmetrical parapet. The detour to the promenade behind the Portal (+836 studs) is accepted. No alternate connection is required.

**D8 revised (director confirmation, 2026-12-04):** the approved overall width is now **133.2**, replacing 137.2, as a result of correction 1.

**Evidence (local, not in this public repository):**
- Checkpoint g2 (the g1 checkpoint is preserved).
- Renders and comparison sheets regenerated from g2.
- Validation and D6 JSON.
- Correction section appended to the g1 report.

**Director decision (2026-12-04): g2 accepted; D9 granted.** g2 (checkpoint g2) is the accepted B02 massing baseline. Detailed architectural construction is authorised for the Portal Sanctuary only. Still not authorised: Stage C materials/PBR, other districts, export, Studio and merge.

### 9.12 Detail pass d1 (NEX-D09 Stage B detailing; submitted, not accepted)

**Scope:** architectural geometry detail on the Portal Sanctuary only, built on the accepted g2 massing. The detail is held in separate objects. The palette is still the provisional D06 visualisation palette. No Stage C materials, PBR, UVs or textures; no export, Studio or merge.

**Massing corrections made during d1:**
1. **Wing corner turret (director feedback, 2026-12-04):** the roof must not collide with the pillar, and the pillar must not be flush with that side.
   - The wing end wall is set 1.0 inboard (x 63.6–65.6), so each corner turret stands 1.0 proud.
   - The cross-gable roof stops at the turret faces; the barge keeps its 0.6 overhang.
   - Overall width at the turrets is still 133.2 (D8).
   - The aisle rear turrets had the same flush condition and now also stand 1.0 proud.
2. **Visible coplanar z-fighting:** a new scan for same-plane, same-facing overlaps found these cases, now removed:
   - the lean-to inner step against the aisle wall face;
   - the cornices against the eave fascia;
   - the wing end-wall/rear-wall corner;
   - the rear window sill top;
   - the wing ramp end.

**Detail set (NEX-C03):**

| Element | Detail |
|---|---|
| Gold arch rims | On every arched opening and blind arch: aisle arcade, wing windows, wing bridge doors, portal-court doors, chamber blind arches, rear great window. Rims overlap each opening by 0.45 and run down to the sill |
| Facade archivolt | A gold rim on each of the three stepped orders |
| Towers | Window heads closed to pointed lancets, with gold window rims; two gold string courses per tower |
| Rear great window | Stone diamond-lattice tracery |
| Aisle buttresses | Three per side, with a set-off and weathered heads |
| Plinth course | Dark plinth course at the exposed wall feet |
| Roofs | Gold ridge caps on the nave body and front block |
| Interior | Violet glow strips on the vault shafts that carry no banner; processional gold floor lines; gold dais and step nosings (none on the ramps) |

**Validation (Blender only):**
- **Routes:** 42 / 42 route targets, step-free where required. GLD–CLS route 168, step-free. No reachable cell beyond the platform edge.
- **Clearances:** 0 overlaps with the parapet proposal. Fast travel (0, 214) unchanged.
- **Mesh:** 0 defects; mirror-exact (123 pairs); no tessellation spill.
- **Coplanar scan:** 0 overlaps involving the detail. The remaining pairs are hidden contacts (bottom faces below ground; faces inside solids).
- **Stacked-surface scan (whole sanctuary):** no visible stacking from the detail. The only detail hits are contact ties where the g2 tower glass sits in the lancet plates.
- **Triangles:** 53,338 in total (massing 26,542 + trim 14,668 + detail 12,128), against the provisional district guide of about 100,000.

**Evidence (local, not in this public repository):**
- Checkpoint d1 (the g2 checkpoint is preserved).
- 27 renders: the E01–E21 cameras plus six detail close-ups.
- 11 comparison sheets (concept vs g2 vs d1).
- Validation, coplanar and stacked-surface JSON.
- The d1 report.

**Remaining differences from NEX-C03 (a possible d2 batch, not started):**
- rear-gable piers and blind arcading;
- buttress pinnacles (blocked by the eave line);
- gold rake and eave trims on the cross gables and turret crowns;
- banner emblems and portal-ring studs (better handled in Stage C);
- the concept's broad central stair (the accepted circulation keeps the step and side ramps).

**Director decisions requested:**
1. Accept d1, or list corrections.
2. Accept the turret and wing-roof correction.
3. Choose between a d2 detail batch and moving toward Stage C when it is authorised.

#### 9.12.1 Revision d1r2: parapet gables and connected gold (accepted for now by the director, 2026-12-04)

**Director decision (2026-12-04): "accept for now".** d1r2 is the provisional detail baseline, and it may be revisited. Open questions 2 (gable pitch) and 3 (opening-rim bands) are not decided, so the built state stays: gable at the roof pitch, rims as separate frames. Nothing further is authorised: no d2 batch, Stage C, export, Studio or merge.

The director's chat feedback (2026-12-04) asked for a facade standing on the top of the roof, and for the gold ornament on the roofs and all sides to be connected geometrically. In d1 the front-block roof rose above the facade gable rakes and piers, and the nave roof overhung the rear gable.

**Parapet gables:**
- **Facade gable:** raised to eave 64.03 and apex 83.65, so its rake runs 0.45 above the front-block roof at the same pitch and screens the roof end across its width.
- **Facade piers:** raised to 64.6, with the pinnacles lifted on top.
- **Facade copings:** a gold coping on the front and on the back edge of the gable top, with stone between them.
- **Rear gable:** raised 0.45 above the body roof (eave 53.65, ridge 65.65). The nave roof now ends inside it (y 335.4).

**Connected gold:**
- **Ridges:** every roof ridge cap runs into a gable coping.
- **Front-block rear gable:** a gold frame (foot flashing and edge strips) links its coping to the nave ridge.
- **Wing cross gables:** gold ridge caps and barge copings. A gold band over the nave roof carries both wing ridges into the nave ridge.
- **Facade:** the tower string courses are fused with gold pier caps that run into the facade copings.
- **Tower window rims:** these join the lower and upper courses.
- **Result:** the roof and facade gold is one connected network of 12 objects. Opening rims stay as separate frames, as in NEX-C03.

**Validation:**
- 42/42 targets; mesh clean; symmetry exact.
- No new coplanar overlaps. One new stacked-surface tie, which is hidden.
- 53,868 triangles.

**Evidence (local only):**
- checkpoint d1r2, with d1 preserved;
- close-ups D07–D09;
- a d1 vs d1r2 comparison sheet;
- the report's section 8.

**Director decisions requested:**
1. Accept d1r2, or list corrections.
2. Accept the facade gable at the roof pitch (apex 83.65), or keep a steeper gable at the original 84 apex.
3. Keep opening rims as separate frames, or tie them into continuous bands.


#### 9.12.2 Sanctuary additions with NEX-G01 (director chat request, 2026-12-04; submitted, not accepted)

The director asked for the banner star emblem on the sanctuary's banners, inside and outside, and for gold tips on the sanctuary spire tips, as on the gate.

- **Banner stars:** an eight-point gold star on both exterior tower banners (x ±34.5, z 38) and on every interior nave banner (both faces of the four interior banners, z 26.4). Each star is keyed into its banner (no floating parts).
- **Gold spire tips:** the top 28 % of every sanctuary spire is now a gold cap that sits over the stone spire. This covers the facade pinnacles, the main and corner tower spires, the aisle rear turret spires and the wing turret spires (10 gold objects, kind trim).
- **Validation:** the d1 validator re-run gives 42/42 targets, mesh clean and symmetry exact. The coplanar scan shows no new pairs against d1r2. The stacked-surface scan shows no new pairs either; the existing lancet-head and window recesses are by design. Every new star and tip touches its support. The sanctuary now has 54,420 triangles (massing 26,634, trim 14,788, detail 12,998).

#### 9.12.3 Detail batch d2: rear elevation, buttress pinnacles, turret crowns (director chat instruction, 2026-12-04; d2, d2b and d2c ACCEPTED by the director 2026-12-04)

The director instructed "after this is completed continue with the second detail batch" (after NEX-G01). The scope is the remaining NEX-C03 differences listed for d1. d1r2 stays the baseline; the only massing-adjacent change is that the plinth course ends inside the new rear corner piers.

- **Aisle buttress pinnacles (6):**
  - Each buttress head is corbelled out past the aisle eave (cornice face x 43.0), so the roof is untouched.
  - A shaft rises to z 48.6, then a stone pinnacle from z 48.5 to 54.0 with a gold tip.
- **Rear corner piers (2):**
  - Stand at the chamber and rear-gable corners (x ±25.6–28.45, y 333.3–337.1).
  - Each rises above the gable eave to a pinnacle at z 64.5, with two gold collars and a gold tip.
  - Rear parapet clearance is kept.
- **Blind lancet arcading (6):**
  - Each is a violet glow panel inside a gold rim.
  - Two flank the rear great window on the rear gable; four sit on the exposed rear faces of the aisle end walls.
  - All stand on the plinth course.
- **Turret crown bands (4):** gold rings on the aisle rear turret crowns and the wing turret crowns.
- **Not done:**
  - Portal-ring studs: the ring is already gold, and studs at this scale suit Stage C decals.
  - The broad central front stair: the step and side ramps are accepted circulation.
- **Validation (Blender only):**
  - Circulation: 42/42 targets; the through route is step-free; parapet 0 overlaps (minimum gap 0.34).
  - Mesh: clean, symmetry exact.
  - Surfaces: no new coplanar or stacked-surface pairs against d1r2. Five near-stacks found during the batch were fixed.
  - Every d2 part bears on its support.
- **Triangles:** massing 26,634, trim 14,788, detail 15,672; total **57,094** (+2,674; the d2 objects are 2,288).
- **Evidence (local only):**
  - d2 checkpoint; it also contains the NEX-G01 gate r3b.
  - All 35 renders re-made, plus close-ups D10–D14.
  - Concept / d1r2 / d2 comparison sheets for the rear, left, right and three-quarter views, and a close-up sheet.
- **Director decisions requested:**
  1. Accept d2, or list corrections.
  2. Pinnacle form: corbelled past the eave (as built) or through a notched eave (a massing change).
  3. Confirm that the studs and the front stair stay out of scope.

**Revision d2b (director chat feedback, 2026-12-04: "there are glow strips missing as well as they need to connect top and bottom"; ACCEPTED 2026-12-04).**
- **Change:** every interior nave shaft now has a violet glow strip that stands on its gold base and runs into its gold capital.
  - This includes the one shaft that had none.
  - On the banner shafts, the strip meets the banner foot and continues above the banner bar into the capital.
- **Validation:** 42/42 targets; mesh clean; no new coplanar or stacked pairs.
- **Triangles:** 57,214.

**Revision d2c: Portal ring rebuilt to NEX-C03 (director chat, 2026-12-04: "i want the portal to match the concept image"; ACCEPTED by the director 2026-12-04 as submitted: full ring, about 5.5k triangles, static vortex with animation at Roblox VFX).**
- **Reference:** the NEX-C03 "Portal Ring (Interior)" detail and the interior view.
- **Ring:** keeps D5 (outer diameter 24, centre z 30.5, y 313) and is now layered:
  - a dark stone body;
  - gold outer rims on both faces;
  - a glowing lavender line around the middle of each face;
  - seven faceted, pointed gold clasps: top (this replaces the old spike crest), ±45°, ±90° (wrapping the monument holding bars) and two feet at ±145°.
- **Vortex:** the portal surface is a static three-arm vortex (deep violet field, lavender spiral bands, bright core). The animated vortex is left to Roblox VFX. Its chirality is the only deviation from mirror symmetry (0.3).
- **Validation:** 42/42 targets; mesh clean; no new coplanar or stacked pairs.
- **Triangles:** 62,098; the ring and vortex together are about 5.5k.
- **Open decisions:** accept the ring; the triangle cost (a lighter 48-segment ring is about 3.5k); a static vortex now, with animation at Roblox VFX.

## 10. NEX-G01 Portal District Gate (submitted for director review, 2026-12-04; not accepted)

**Brief (director, 2026-12-04):**
- Reconstruct the approved NEX-G01 concept in Blender to Nexus production standards: slender Gothic towers, a layered pointed arch, violet accents and restrained gold.
- No windows, lanterns, doors or teleport effects.
- Align the gate with the Portal avenue so it frames the Portal Sanctuary.
- Preserve circulation, accessibility and accepted geometry.
- Not authorised: other districts, export, Studio changes or merges.

**Concept:** [`docs/concept-art/NEX-G01_Portal_District_Gate.webp`](../docs/concept-art/NEX-G01_Portal_District_Gate.webp). The director approved it as the production concept. Its passage width is marked "TBD".

**Construction:**
- **Collections:** the gate is in `NEX_G01_PortalDistrictGate`, as 10 fused objects in four modules that follow the concept's exploded diagram: towers, arch set, crest and banners.
- **Exact boolean unions:** every module is built from them. Trims stand proud and are embedded. No coplanar faces.
- **Towers:** chamfered octagonal plan with a plinth, a shaft with recessed panels, a crown and a spire with four corner pinnacles. Gold base, cap and crown bands; a gold spire tip; panel frame strips.
- **Arch:**
  - Layered pointed arch: an outer order with a straight-raked top (concept rake 0.55) and a recessed inner order.
  - Gold intrados rolls on both faces and a gold coping along both rakes.
  - The head is a concentric two-centred pointed arch: radius 33.15, centres 3.15 beyond the axis, convex everywhere.
  - The r1 head dipped at the crown, and a rounder Bezier trial produced an ogee. The director rejected both shapes ("upside-down" bulge).
- **Crest:** a gold diamond frame holding a violet aether crystal.
- **Banners:** violet, on the approach faces, in gold frames with a star emblem and a gold hanging rod.
- **Excluded, as the brief asks:** no windows, lanterns, doors or effects.

**Dimensions (Blender studs):**

| Item | Value |
|---|---|
| Axis | y 189.5 (Stage A r = 186 moved back 3.5, so the plinths clear the platform's front parapet) |
| Clear width | 60.0 at every height to the springing. This is the Stage A maximum: the Stage A step-free ramp lands at x 20–28 and its side wall reaches x 29.4 |
| Springing / opening apex | 27.0 / 60.0 above the avenue (rise 33 = 1.1 × half-width) |
| Band top at towers / at crest | 52.2 / 71.2 above the avenue |
| Spire tips | 84.9 above the avenue |
| Tower centres / shaft / plinth | x ±40.8 / 12.4 / 18.2 |
| Overall width / arch depth | 99.8 / 5.0 |
| Triangles | 2,710 (10 objects) |

**Validation (Blender geometry only; Roblox runtime not validated):**
- **Clipping:** no unexpected contacts with Nexus geometry. The plinths stand on the Portal platform at every footprint sample, and the bottoms embed 0.2.
- **Mesh:** 0 non-manifold edges, 0 loose vertices, 0 zero-area faces. Tessellation error is 0.
- **Symmetry:** exact; worst mirror distance 0.0.
- **Circulation:**
  - Clear width is 60.0 up to z 40, and 59.0 at z 48.5 inside the head.
  - Headroom over the avenue width (x ±18) is 52.4.
  - An R15-sized agent (radius 1, height 7) has a free span of 58–61 at every station across the gate line, with the centre free.
  - The Stage A approach (stairs and the right-hand step-free ramp and landing) is untouched and unobstructed.
- **Lamps:** clearance to lamps 023/024 is 10.0; to lamps 025/026 it is 22.8.
- **Structure:** every component is connected to the towers. All gate gold forms one connected network.
- **Coplanar overlaps:** none in the gate region.
- **Stage A stand-in:** the stand-in `NEX_POR_EntryArch` is superseded. It is hidden in the working file, not deleted.

**Evidence (local only):**
- **Checkpoint:** `NEX001_Nexus_G01_Gate_SubmissionCheckpoint_r3.blend`.
- **Renders:**
  - isolated front, rear and side elevations, and an isolated three-quarter view;
  - a three-quarter view and a front elevation framing the sanctuary;
  - a plan, and a player-level approach that frames the sanctuary through the arch;
  - close-ups of the crest, spire, banner and plinth, the arch head and the tower base at the ramp landing;
  - sanctuary star and spire-tip views.
- **Comparison sheets:** concept against Blender for the front, rear, side, three-quarter, plan and detail views; the context sheet; the contact sheet.
- **Records:** the validation JSON and the scripts.

**Director decisions requested:**
1. Accept G01 r3, or list corrections.
2. **Width:** 60 clear (the Stage A maximum) keeps the step-free ramp landing open, but it makes the gate wider than the concept proportion. The alternative is 44 clear at concept proportions, which needs the ramp landing rerouted inward (an accessibility geometry change).
3. **Height:** the springing at 27 is below the Stage A placeholder range of 30–34. It keeps the concept's pointed head at a 60-wide span without the gate overtopping the sanctuary. Alternatively, raise the whole gate.
4. **Position:** the axis moves from y 186 to 189.5 to clear the front parapet.
5. Retire the hidden Stage A stand-in arch (`NEX_POR_EntryArch`).

### 10.1 Revision r3b: gold continues down (director chat feedback, 2026-12-04; ACCEPTED by the director 2026-12-04 as submitted)

The director's feedback was "the gold should continue down": the arch gold rolls stopped at the springing, where the plinths hid them.
- **Change:**
  - The gold rolls on both faces now run down the jambs to the ground, with gold jamb strips on the inner plinth faces.
  - The arch legs were narrowed so the gold reads all the way down.
- **Checks:** 0 defects; symmetry exact; no unexpected clipping or coplanar faces.
- **Clearances unchanged:** clear width 60, headroom 52.4, agent span 58–61, lamp clearance ≥ 10.29.
- **Gold:** one network.
- **Triangles:** **2,802**.
- **Checkpoint:** `NEX001_Nexus_G01_Gate_SubmissionCheckpoint_r3b.blend` (local only).

### 10.2 Revision r3c: banners on both faces (director chat instruction, 2026-12-04; ACCEPTED by the director 2026-12-04; the G01 baseline is now r3c)
The director asked that "the gates going into the districts should display banners on both sides". Each tower now carries its banner on both faces, and the gold panel strips also run on both faces. The geometry is otherwise r3b. The rear banners touch the tower gold exactly as the front ones do (by design). **Triangles: 3,170.** The Arrival gate reuse (12.9) uses r3c.

## 11. Portal District finalization (submitted for director review, 2026-12-04; not accepted)

**Director instruction (2026-12-04):** remove all dormant regional portals and unnecessary placeholder buildings from the Portal District; preserve the completed sanctuary, entrance gate and connecting routes; reserve vacant areas for Stage C landscaping; finalize pathways, stairs, ramps and perimeter protection; audit geometry and accessibility. **Stage C is not started.**

### 11.1 Removed (deleted from the working model, not hidden)
- **Dormant regional portals:** `NEX_POR_RegionalPortal_1`, `NEX_POR_RegionalPortal_2` (the two side-court portal frames and their court routes).
- **Stage A placeholder buildings:** `NEX_POR_Bldg_01`, `NEX_POR_Bldg_02` and their turrets; `NEX_POR_SanctuaryTower_1`/`_2`; `NEX_POR_CathedralScreen`; `NEX_POR_Forecourt`; the side terraces `NEX_POR_Terrace_L1`/`R1`.
- **Superseded stand-ins:** `NEX_POR_EntryArch` (replaced by NEX-G01 r3b) and `NEX_LMK_ConvergenceGate` (the placeholder behind the gate).
- **Placeholder lamps** inside the district: `NEX_PROP_Lamp_017`–`022` and `027`–`034`. Lamps 023–026 (the gate approach) stay.
- **Generator sources** `NEX_CIR_POR_Approach` and `NEX_POR_Parapets` stay hidden; the B02 proposal copies are the live geometry.
- The audit finds no placeholder object left in the district (x ±100, y 170–345).

### 11.2 Preserved
- The sanctuary at the accepted d2c baseline (section 9.12.3) and NEX-G01 r3b (section 10.1), unchanged.
- **Routes:**
  - the avenue (|x| < 18);
  - the cross street (y 252–272);
  - the GLD and CLS bridges to the wing doors;
  - the front approach (stairs and the step-free ramp);
  - the symmetric rear parapet;
  - the platform.
- **Annotations:** the portal-court routes are replaced by the court-door routes (aisle door to side court, x ±47–60, y 272); the portal, court and terrace labels are replaced by "Court door" labels.
- **Status tags:** the six district objects carry the tag "final – Portal District finalization": the approach, the parapets, the avenue, both bridges and the platform.

### 11.3 Stage C landscaping reserves (empty, annotation outlines only; z 16.4, never rendered)

| Reserve | Area (sq studs) | Outline (W side; E mirrored) |
|---|---|---|
| FrontGarden W / E | 706 each | between the avenue and the front towers, y 203–234 |
| SideCourt W / E | 1,997 each | the former portal courts, x 46–89, y 272–332 |
| RearCorner W / E | 75 each | the base apron behind the aisles, x 30–41.5, y 326.5–333.5 |

- **Empty check:** no geometry was found at any of 4 sample heights (G + 0.7, 3, 8 and 20), at 1-stud spacing inside every reserve.

### 11.4 Pathways, stairs, ramps and perimeter
- **Ramp head fix:**
  - **Problem:** the Stage A ramp top (x 20–28) ran 1.1–2.1 under the curved platform edge (r 180), leaving a **0.4–0.7 lip** at the ramp head.
  - **Fix:** the two top vertices move onto r 180.05, so the ramp now meets the platform flush. The slope is 0.416–0.427 per stud (about 23°); it was 0.404.
  - **Scope:** the change is in the B02 proposal copy of the approach only; the Stage A source is untouched.
- **Perimeter:**
  - 469 walkable edge cells were checked. Each was protected if a wall or parapet stood within 2.5 at knee height; otherwise the drop beyond the edge was measured.
  - **0 unprotected drops** greater than 1.6.
  - Ramp sides and the 1-stud base apron edges are steps, not falls.
- **Remaining step:** the RearCorner reserves sit on the sanctuary base apron (z 17), one stud above the side-court platform (z 16). They are reachable, but not step-free.

### 11.5 Accessibility audit (Blender ray grid at 1 stud, x ±100, y 140–345)
- **Method:**
  - Floor test: ceiling clearance 5.64 (R15), and a 0.6 body radius at heights 2.2, 3.5 and 5.0.
  - Flood fill from the commons at the foot of the approach (y 145).
  - Step-free means a rise of no more than 0.45 per stud; the approach ramp at 0.42 passes, and stair risers do not. Any route means a rise of no more than 1.05.
- **Cells:** 29,096 walkable; 23,834 reachable by any route; 22,642 step-free.
- **16 named destinations, all reachable:**
  - Step-free: the gate centre, the fast-travel marker (0, 214), the entrance landing, the narthex, the gate dais front, the ambulatory, both bridge exits, both front gardens, both court doors and both side-court centres.
  - Reachable by a 1-stud step: the rear corners (11.4).
- **Sanctuary validator:**
  - 42/42 targets; 0 geometry defects; symmetry worst 0.3 (unchanged).
  - Coplanar pairs: 42, identical to d2c, none new.
  - The stacked-surface scan is identical to d2c.
  - Clear widths are unchanged except the former forecourt and portal-court measures, which now read the open district (forecourt 120; court door 8.0; aisle wall to parapet 41.35).

### 11.6 Triangles and files
- **District total:** **67,226** triangles:
  - B02 massing and trim: 47,218;
  - d2c detail: 15,792;
  - G01 gate: 2,802;
  - Stage A platform, avenue, bridges and lamps: 1,414.
- **Checkpoint:** `NEX001_Nexus_PortalDistrict_Final_SubmissionCheckpoint_r1.blend` (local only).
- **Renders (local, actual Blender renders):**
  - F01: aerial, front-left;
  - F02: plan with the reserves;
  - F03: player-level approach through the gate;
  - F04, F05: the side courts;
  - F06: rear aerial;
  - F07: front garden at player level;
  - F08: the ramp head.
- **Before/after sheets:** F01–F06 against the accepted d2c checkpoint, with the same cameras.

### 11.7 Director decisions requested
1. Accept the Portal District finalization, or list corrections.
2. Accept the Stage C reserve outlines (six areas, 11.3).
3. **Rear corners:** keep the 1-stud base-apron step (landscaping only), or have Stage C add a short ramp.

## 12. NEX-C04 Arrival Sanctuary (r1 returned; r2 superseded by concept v2; r3b ACCEPTED by the director 2026-12-04)

**Director instruction (2026-12-04):** begin the Arrival Sanctuary architecture in Blender from the NEX-C04 concept and the existing Nexus production standards: Gothic silhouette, central spire, open archways, curved colonnades and suspended crystal; one accessible arrival level with clear circulation toward the Central Plaza; approved district dimensions and routes preserved; no excess lanterns, filler buildings or portals. Vegetation, final materials, lighting and VFX are deferred. Concept dimensions and gameplay labels are illustrative; this Bible governs. **Director feedback during the build (implemented):** gold arch ornaments on both faces of the curved colonnade walls, and the NEX-G01 gate reused as the Arrival gate to the Central Axis.

**Concept:** [`docs/concept-art/NEX-C04_Arrival_Sanctuary.webp`](../docs/concept-art/NEX-C04_Arrival_Sanctuary.webp) (registered as the brief's reference; written dimensions override artwork).

### 12.1 Layout (Arrival platform z −8; the district is the Stage A rotation of the Portal district)
- **Hall** (Stage A footprint kept): x ±22.5, y −281 to −309, centre r 295; eave 30, ridge 62. Gothic rib vault (half-width 21, springing 22, apex 46).
- **Front portal:** two-centred pointed arch, **40 clear** with a gold roll (Stage A envelope 40 × 26 kept as the minimum; the arch rises to a 45.85 headroom on the axis).
- **Rear opening:** pointed, **36 clear** (Stage A 36 × 24 kept), headroom 39.85, toward the rear court, stairs and ramp.
- **Side archways:** one per side, 15 clear, headroom 29.95.
- **Front towers:** x 22–33, y −277 to −287, top 72 with gold crowns, lancets and banners.
- **Central spire:** lantern stage with lancets from 54, spire to 81, crystal finial to 88.2, gold halo ring (r about 18) on struts.
- **Interior:** wall shafts, gold capitals and ribs, the arrival dais (top z −7.1, r 7, foot r 10, rim slope 0.367) and the **suspended crystal** on a gold hanger, underside 11.1 above the dais top. The spawn marker (0, −295, −7.1) is unchanged.
- **Arrival plaza and curved colonnades:** an elliptical plaza (centre y −222, semi-axes 46 × 30) between the cross street and the gate. Each side has a curved open arcade (5 pointed bays, clear widths 4.63–9.13, height 19) with a mid tower (top 50) and banner. Gold arch rolls and copings on **both faces** of each arcade. The arcade ends stop at x ±32 so the step-free ramp landing stays open.
- **Gate to the Central Axis: NEX-G01 r3b reused** (copied mesh, rotated 180° and lowered 24 to the Arrival level), axis y −189.5, 60 clear. It replaces `NEX_ARR_EntryArch`.

### 12.2 Stage A objects superseded (hidden, not deleted)
`NEX_ARR_SanctuaryHall`, `NEX_ARR_ArrivalDais`, `NEX_ARR_ApproachPylons`, `NEX_ARR_EntryArch`, `NEX_CIR_ARR_Approach` (replaced by a proposal copy, 12.3) and lamps `NEX_PROP_Lamp_071`–`080`. The terraces L2/R2, platform, avenue, parapets, cross street and bridges are unchanged.

### 12.3 Ramp head (Stage A defect, proposal copy; fix ACCEPTED by the director 2026-12-04)
The Arrival approach ramp top (x −28 to −20, y −180) left a **1.6-stud gap** against the platform arc (r 180), the same defect fixed for the Portal (section 11.4). In the proposal copy `NEX_ARRS_PROPOSED_Approach_RampHeadFlush` the two top vertices move onto r 179.97, so the ramp meets the platform flush. The Stage A source is untouched. The copy keeps the original's 8 non-manifold edges and 2 coplanar contacts (inherited, not new).

### 12.4 Validation (Blender, working model)
- **Mesh:** 0 defects in the sanctuary, colonnades and gate.
- **Symmetry:** worst 0.03 (mirrored vertices against the partner surface).
- **Clipping:** bases embed only into the Arrival platform and avenue (intended). No unexpected contacts.
- **Coplanar same-facing overlaps:** no new pairs from NEX-C04 geometry (8 in the region, all Stage A or inherited).
- **Accessibility** (R15 ray grid at 1 stud; ceiling 5.64; body radius 0.6): 29,509 walkable cells, 26,637 step-free (rise ≤ 0.45 per stud). All 18 destinations are reachable. Step-free: spawn dais, hall front, both side archways, rear court, fast-travel node (0, −262), plaza centre and sides, behind both colonnades, the north opening, both bridge landings, the ramp landing, the ramp head and the Central Plaza commons. The gate centre stands on the Stage A stairs (reachable by stairs; the ramp is the step-free route).
- **Clearances:** portal 40.0; rear 36.0; side archways 15.0; interior width 42.0; vault headroom 53.9.

### 12.5 Triangles
**17,028** in total (scale reference and proposal copy excluded): colonnades 9,420; gate (G01 reuse) 2,802; hall 1,852; spire 1,470; interior 908; towers 576.

### 12.6 Evidence (local only)
Checkpoint `NEX001_Nexus_ArrivalC04_SubmissionCheckpoint_r1.blend`. Renders A01–A17: exterior (front three-quarter, front and side elevations, rear, towers), aerial, plan, player level (plaza, through the G01 gate, ramp landing), interior (from the portal, crystal vault), spire and halo, colonnade outer face. Concept comparison sheets: hero, front, side, plan, approach, interior, aerial.

### 12.7 Director decisions requested
1. Accept r1, or list corrections.
2. Arrival plaza and colonnades between the cross street and the gate (not in Stage A).
3. Hiding the Stage A pylons and lamps 071–080.
4. The front portal as a 40-clear pointed arch inside the Stage A envelope.
5. Terraces L2/R2 kept as they are.
6. NEX-G01 reuse as the Arrival gate.
7. The ramp-head fix (proposal copy).
8. Floor star inlay and final materials deferred to Stage C.

### 12.8 Revision r2 (superseded by concept v2 before review, 2026-12-04)
**Director review of r1:** "it does not match the concept". r1 was a broad, low hall with boxy flat-crowned towers, a small spire and two short C-shaped colonnades standing apart in the approach. r2 rebuilds the composition from the NEX-C04 hero, orthographic, plan and exploded views. Sections 12.1–12.7 describe r1; where they differ, this section governs.

**Composition (heights above the Arrival ground, z −8):**
- **Hall:** the Stage A footprint is unchanged (x ±22.5, y −281 to −309). Steeper gable roof: eave 32, ridge 68. Rear gable coping, rear corner pinnacles.
- **Frontispiece:** a steep gabled portal screen (39 wide, apex 66) projecting in front of the hall, with **three receding pointed orders** and gold rolls (door 24 clear, outer order 33; the concept marks the entrance at about 24) and the violet diamond crystal on a gold plate in the gable.
- **Banner piers** flank the portal; **main towers** are slender (8 × 8) with banners, gold crowns, a lantern stage with violet lancets, corner pinnacles and a spire to 54.
- **Crossing spire:** a steep pyramid with gold hips rising from the ridge to 82, crystal finial to 96.5 (the concept's main height is about 96); four needle pinnacles to 71 round its base; the **gold halo ring r 35 at 62** on four slim struts (the concept's ring spans the whole central block).
- **Interior:** pointed vault (springing 22, apex 48) on wall shafts with gold capitals and ribs; banners on the front wall; the arrival dais (spawn unchanged); the large suspended crystal (underside 11.6 above the dais) with a small gold halo above it.
- **Arrival court (concept plan):** an oval court between the NEX-G01 gate and the cross street (centre y −228, colonnade semi-axes 56 × 41.8). Deep curved colonnades (5 thick) with tall pointed arches (clear 7.4–7.5), gold rolls on both faces and a gold cornice; banner towers at each end and midway. The colonnades meet the gate towers at the front and stop at the cross street, which stays open.
- **Wings (concept exploded view):** straight two-arch arcades with gold rolls on both faces run from each main tower to an end tower at x ±56.5.
- **Superseded (hidden, not deleted), in addition to 12.2:** terraces `NEX_ARR_Terrace_L2` and `NEX_ARR_Terrace_R2` (their pavilions are filler and their area is taken by the wings).

**Validation:**
- 0 defects in own geometry; symmetry worst 0.05 (halo struts).
- No unexpected clipping; the colonnade end towers clear the gate towers.
- Coplanar scan: no real same-facing overlaps. One small pair per colonnade (1.35 sq) is a scan artifact: the nearest gold roll is 1.2–1.9 from the flagged wall face.
- Accessibility (floor probe now cast from z 1.9 so overhead geometry such as the interior halo is not read as floor): 30,389 walkable cells, 28,497 step-free. All 20 destinations are reachable, step-free except the gate centre on the Stage A stairs (ramp alternative). The new destinations behind the wings and the colonnades are step-free.
- Clearances: door 24.0 (headroom 49.3); rear 36.0; side archways 15.0; interior width 42.0.
- **Triangles: 21,248** (colonnades and wings 10,420; gate 2,802; hall and frontispiece 2,834; spire and halo 2,428; interior 1,932; towers and piers 832).

**As finally built (corrects the text above):** during the r2 build the director asked that "the walls should be behind the entrance area wrapping around". The final r2 replaced the court near the gate and the straight wings with curved colonnades wrapping round an oval court centred on the cross street (centre y −258, semi-axes 55 × 28), crossing the cross street under a wide pointed gateway arch (21.7 clear). Measured door headroom was **41.3** (not 49.3); 18,980 triangles; 28,747 step-free cells. Checkpoint `…_SubmissionCheckpoint_r2.blend` (local).

**Deviations from the concept, kept on purpose:** the concept raises the sanctuary on a stepped podium; r2 keeps one accessible level as instructed. Vegetation, the floor star inlay, lighting and the glow are deferred.

**Director decisions requested (replacing 12.7):**
1. Accept r2, or list corrections.
2. Front entrance: 24 clear inside three orders (concept) instead of the Stage A 40 × 26 arch.
3. Hide terraces L2/R2 for the wings.
4. The oval court and colonnades between the gate and the cross street.
5. The steeper hall roof and crossing spire (crystal tip at h 96.5; the Portal district stays the tallest).
6. The ramp-head fix (12.3) and the deferrals above.


### 12.9 Revision r3 from concept v2 (submitted 2026-12-04; not accepted)
**Director instruction (2026-12-04):** a new concept sheet replaces the first one: "new concept follow this instead using the same methods we discussed". **Concept v2:** [`docs/concept-art/NEX-C04_Arrival_Sanctuary_v2.webp`](../docs/concept-art/NEX-C04_Arrival_Sanctuary_v2.webp). Its key-dimension note (footprint about 72 × 60, height about 42, entrance about 18, platform about 4) is illustrative; r3 scales it about 1.4 so the pavilion keeps the Stage A hall footprint. Earlier director feedback still applies and is kept: gold rolls on both wall faces, walls wrapping round the entrance area, NEX-G01 reused as the gate (now r3c, banners on both faces, 10.2). This section governs r3; 12.1–12.8 are history.

**Composition (heights h above the Arrival ground, z −8):**
- **Open pavilion** on the Stage A footprint (x ±22.5, y −281 to −309; spawn (0, −295, −7.1) unchanged): steep gable roof (eave 20, ridge 48), pointed vault inside (springing 12, apex 34) on wall shafts with gold capitals and ribs; **two open pointed side arches per side** (6 clear, 5 between the gold rolls, headroom 15); **three rear arches** (9 clear; centre open, outer two with balustrades). Gold rolls on both faces of every arch.
- **A-frame portal:** a steep gabled screen (35 wide, apex 52) with three receding pointed orders and gold rolls (door **24 clear**, headroom 32.3), the gold diamond plate and violet diamond above the arch. The **suspended crystal** (underside 8.6 above the dais, small gold halo above it) hangs in view through the portal.
- **Banner towers** flank the portal (top 22, spire tip 33.5) with banners and stars.
- **Crossing spire:** square drum with violet lancets, steep pyramid with gold hips to 58, violet **crystal finial** to 68.3; four needle pinnacles; the large **gold halo ring** (r 29 at h 44) on four slim struts.
- **Oval court** (centre (0, −262) on the cross street; rim 96 × 56): **curved wing arcades** leave the pavilion sides and wrap forward round the court to the cross-street gateways, each with **two pointed arches** (6.8 clear, apex 15), a mid pier pinnacle, gold rolls on both faces and a gold cornice (top 18). **End towers** (top 21, spire 30) with banners on both faces flank each gateway. The cross street passes out between them (**20.2 clear, no arch overhead**) onto side landings with corner posts (concept plan). The front half of the rim is a **low balustrade** (h 3) with posts, open **36 wide** on the avenue axis between two cheek pedestals.
- **Single level:** every route stays at the platform level.

**Validation (Blender, working model):**
- 0 defects in own geometry; symmetry worst 0.047 (halo struts); clipping only the intended embeds into the platform and avenue.
- Coplanar scan: no pairs from r3 geometry; 8 in the region, all Stage A or inherited by the ramp-head proposal copy.
- Accessibility: 30,546 walkable cells, 28,690 step-free. All 23 destinations are reachable and step-free except the gate centre on the Stage A stairs (ramp alternative). These include the spawn dais, the side arches, the rear court, the fast-travel node, the court, outside the rim, behind both wings, the gateways and the bridges.
- Clearances: door 24.0; interior width 42.0; vault headroom 33.9; front rim opening 36.1; cross-street gateway 20.2.
- **Triangles: 19,120:**
  - hall and portal 5,002;
  - wings and gateway towers 3,992;
  - gate (G01 r3c reuse) 3,170;
  - spire and halo 2,652;
  - interior 2,256;
  - rim 1,792;
  - banner towers 256.
- **Evidence (local only):**
  - checkpoint `NEX001_Nexus_ArrivalC04_SubmissionCheckpoint_r3.blend`;
  - renders A01–A21 and P01;
  - concept v2 comparison sheets: hero, front, side, plan, approach, interior and exploded/aerial.

**Deviations from concept v2, kept on purpose:**
- The 4-stud raised platform and front stair are not built: the brief requires one accessible level and the spawn height is fixed.
- The wings curve round the court instead of standing in one straight line (director feedback).
- The concept's straight front reads correctly only from the hero view.
- The vegetation, floor star inlay, lanterns, lighting and glow are deferred to later stages.

**Director decisions requested (replacing 12.7 and the r2 list):**
1. Accept r3, or list corrections.
2. **Raised platform:** keep everything flush (as built), or a 4-stud podium with a front stair, which would need ramps of about 48 at 1:12 and would raise the spawn by 4.
3. **Entrance:** 24 clear (concept about 18 × 1.4) instead of the Stage A 40 × 26 envelope.
4. **Rear:** three 9-clear arches (centre open) instead of the Stage A 36 × 24 rear opening. Side arches stay open, so the rear court remains step-free.
5. **Height:** crystal tip at h 68.3 (concept about 42 × 1.4 = 59; r2 96.5).
6. Terraces L2/R2 stay hidden (the wings occupy part of their area).
7. The G01 r3c change (banners on both faces) to the accepted r3b baseline, applied to the Portal gate and its Arrival reuse.
8. The ramp-head fix (12.3) and the deferrals above.

### 12.10 Revision r3b (director feedback on r3; ACCEPTED by the director 2026-12-04 as submitted)
**Director feedback (2026-12-04):** "remove the front pillar and walls and angle the rear pillar to geometrically align with the wall".
- **Removed:**
  - the front half of the oval rim: the low balustrade, its posts and both cheek pedestals;
  - the north gateway towers;
  - the north side-landing rails and their corner posts.

  The court is now open at the front and to the north of the cross street. The gateways have no tower on that side.
- **Rear (wing end) towers:** each is squared to the chord of its wing's last arch bay, so the wall runs straight into the tower's side face. This is a rotation of 11.7° from the ellipse tangent. The towers keep their banners on both faces.
- **Kept:** the south side-landing rail and its corner post on each side.

**Validation:**
- 0 own defects; symmetry worst 0.047.
- No unexpected clipping; no coplanar pairs from r3b geometry.
- Accessibility: 30,732 walkable cells, 29,030 step-free. All 23 destinations are reachable and step-free, except the gate centre on the Stage A stairs (ramp alternative).
- Clearances are unchanged from 12.9, except that the front-rim and gateway probes were dropped because those elements are gone.

**Triangles: 17,024:**
- hall and portal 5,002;
- wings and end towers 3,560;
- gate 3,170;
- spire 2,652;
- interior 2,256;
- banner towers 256;
- landing rails 128.

**Evidence (local only):** checkpoint `NEX001_Nexus_ArrivalC04_SubmissionCheckpoint_r3b.blend`; renders A01–A20 and P01; concept v2 comparison sheets. The r3 evidence is archived.

**Decisions:** as 12.9. Item 1 becomes "accept r3b, or list corrections".

**Director decision (2026-12-04): "Accept r3b".** r3b is the NEX-C04 Arrival Sanctuary architecture baseline, as built. This covers the single level with no raised podium, the 24-clear entrance, the three 9-clear rear arches, the crystal tip at h 68.3 and terraces L2/R2 hidden.

**Director decision (2026-12-04): "Accept both".** NEX-G01 r3c is the G01 baseline for the Portal gate and its Arrival reuse (10.2). The ramp-head fix is accepted (12.3): `NEX_ARRS_PROPOSED_Approach_RampHeadFlush` replaces the hidden Stage A approach. The Stage A original is kept and not deleted, and the copy inherits its 8 non-manifold edges. Previously open (now closed):
- NEX-G01 r3c as the Portal gate baseline (10.2; r3b uses the r3c copy);
- the ramp-head fix (12.3);

Still deferred to later stages, unchanged: the floor star inlay, vegetation, lanterns, lighting and VFX.

No Stage C, export or Studio work is authorised.

## 13. Arrival District finalization (r2c ACCEPTED by the director, 2026-12-04)

**Director instruction (2026-12-04):**
- finalize the Arrival District around NEX-C04;
- ensure clean connections to the existing pathways, stairs and bridges;
- remove unnecessary placeholder structures;
- preserve open space for Stage C landscaping;
- validate geometry, accessibility, R15 scale and district alignment.

**Stage C is not started.**

### 13.1 Removed (deleted from the working model, not hidden)
All of these were already hidden as superseded in NEX-C04 r3b:
- `NEX_ARR_SanctuaryHall`, `NEX_ARR_ArrivalDais`, `NEX_ARR_ApproachPylons`, `NEX_ARR_EntryArch`;
- the terraces `NEX_ARR_Terrace_L2` and `R2`;
- the placeholder lamps `NEX_PROP_Lamp_071`–`082`.

The generator source `NEX_CIR_ARR_Approach` stays hidden. The proposal copy, carrying the accepted ramp-head fix, is the live geometry.

The audit finds no placeholder object left in the district.

### 13.2 Preserved
- NEX-C04 r3b (section 12.10) and the NEX-G01 r3c reuse (section 10.2), unchanged.
- **Routes:**
  - the avenue (|x| < 18);
  - the cross street (y −252..−272) with both bridges (ARR–FRG east, TRN–ARR west);
  - the front approach (stairs and the step-free ramp);
  - the rear stairs and ramp to the outer promenade;
  - the parapets and the platform.
- **Status tags:** six objects carry "final – Arrival District finalization": the approach copy, the parapets, the avenue, both bridges and the platform.

### 13.3 Stage C landscaping reserves (empty; annotation outlines only, at G + 0.4, shown only in the plan render)

| Reserve | Area (sq studs) | Outline (W side; E mirrored) |
|---|---|---|
| FrontGarden W / E | 885 each | beside the avenue, between the G01 gate and the cross street: x 23–55, y −206..−236 |
| SideCourt W / E | 1,409 each | outside the wing arcades, beside the pavilion: x 49–86, y −280..−324 |

- **Empty check:** no geometry samples inside any reserve.
- The C04 R15 scale-reference figures are review aids, not geometry, and are excluded.

### 13.4 Connections, stairs and perimeter
- **New (6 objects, 216 triangles, all manifold):**
  - **Stair cheek walls** on both sides of the front and rear stairs, x ±17.9..±20.6. Each wall rises 3.0 above the stair line and has gold coping. They close the open stair sides and the stair–ramp slot.
  - **A ramp-head corner pier with a gold cap** at (−28.8, −178). It closes the open corner where a player could step off the commons onto the lower ramp wall.
- **Perimeter:**
  - 688 open edge cells were checked. This audit, unlike section 11.4, also tests falls onto a lower walkable floor.
  - **0 unprotected drops**; there were 15 before the cheeks and the pier.
- **Connections:** the commons, both approaches, the cross street and both bridges, and the outer promenade are continuous in the flood fill.

### 13.5 Accessibility audit (Blender ray grid at 1 stud, x ±100, y −385..−125)
- **Method:**
  - R15 ceiling clearance 5.64 and body radius 0.6.
  - The flood fill starts from the commons (y −140).
  - Step-free means a rise of no more than 0.45 per stud; any route means a rise of no more than 1.05.
- **Cells:** 40,968 walkable; 39,608 reachable by any route; 38,065 step-free.
- **21 named destinations, all reachable:** all are step-free except the G01 gate centre, which stands on the Stage A stairs; the ramp is the step-free alternative.
- **C04 validator:**
  - 0 own defects;
  - symmetry 0.047;
  - only intended embeds;
  - 8 coplanar pairs, all inherited from Stage A, none new.

### 13.6 Alignment
- The spawn (0, −295) and the fast-travel node (0, −262) lie on x = 0.
- **Off-axis by design:**
  - the parapets and the approach, because of the west-only Stage A ramp;
  - the single west corner pier.
- **Bridges:** the bounding boxes of the bridge mirror pair differ by 7.16, because they land in districts at different heights (Stage A).

### 13.7 Triangles and files
- **District total:** **19,888** triangles:
  - C04 build, including the approach copy and the R15 references: 17,694;
  - finalization additions: 216;
  - Stage A parapets, bridges, platform and avenue: 1,978.
- **Checkpoint:** `NEX001_Nexus_ArrivalDistrict_Final_SubmissionCheckpoint_r1.blend` (local only).
- **Renders (local, actual Blender renders):**
  - D01: aerial, front-right;
  - D02: plan with the reserves;
  - D03: player level, from the commons through the gate;
  - D04, D05: side-court aerials;
  - D06: rear aerial;
  - D07: front garden;
  - D08: ramp head and stair cheeks;
  - D09: rear stairs;
  - D10: cross street to the FRG bridge.
- **Before/after sheets:** against the accepted r3b checkpoint, with the same cameras.

### 13.8 Director decisions requested
1. Accept the Arrival District finalization, or list corrections.
2. Accept the four Stage C reserves (13.3).
3. Accept the stair cheek walls and the ramp-head corner pier. They change the Stage A circulation edges, in the approach proposal copy only.
4. Confirm the deletion of the superseded Stage A placeholders. They remain in the r3b and earlier checkpoints.
5. **Portal District:** the section 11.4 audit did not test falls onto a lower floor, so its approach probably has the same open stair sides. Should the same fix be applied there?

No Stage C, export or Studio work is authorised.

### 13.9 r2: ramps removed (director 2026-12-04; submitted, not accepted)
**Director instruction:** "also get rid of the ramps next to the stairs."

- **Removed:**
  - the Stage A step-free ramps beside the front stairs (commons to platform) and the rear stairs (platform to outer promenade), with their outer walls;
  - the ramp-head corner pier (13.4), which is no longer needed.
- **Approach:** the live approach is the two stair flights only, unchanged, with the stair cheek walls (13.4). The previous approach copy is kept hidden, so the change can be undone.
- **Edge walls:** the ramp-head openings in the commons-edge parapet (r 180) and the promenade-edge parapet (r 340) are closed with parapet infills in the Stage A section, plus one junction post. The approach and its parapets are now symmetric about x = 0.
- **Perimeter:** **0 unprotected drops** across 676 edge cells.
- **Accessibility:**
  - All destinations are reachable by any route.
  - **There is no longer a step-free route between the Arrival District and the Central Plaza commons or the outer promenade**; the stairs are the only links.
  - Inside the district, every destination is step-free from the fast-travel node: the spawn, pavilion, courts, gardens, side courts, both bridges and the stair foot.
- **C04 validator:**
  - 0 defects;
  - symmetry 0.047;
  - no unexpected clipping;
  - 8 coplanar pairs, all inherited, none new.
- **Triangles:** 19,980 in the district.
- **Renders:** D01–D10 rendered again. The before/after sheets compare against r3b.

**Decision 13.8.3 now covers the stair cheek walls and the parapet infills.** Please also confirm that the loss of a step-free link to the commons and the promenade is intended.

**Director decision (2026-12-04, "Yes, stairs only"): CONFIRMED.** The Arrival District links to the Central Plaza commons and the outer promenade by stairs only, with no step-free route. Step-free circulation applies inside the district. The rest of section 13 (the finalization as a whole, reserves, stair cheek walls and parapet infills, the placeholder deletion, the Portal District stair-side question) is still awaiting review.

### 13.10 r2b: grey stair rail blocks removed; ACCEPTED by the director (2026-12-04)
**Director instructions:**
- "theres a gray box that collides with guardrails on the stairs fix that and accept r2";
- then, after a first fix that removed the side walls instead: "no i wanted you to remove that gray thing not the sides".

**Fix:**
- The grey Stage A stair rail blocks (stone, x ±18..±19.8) poked through the gold-coped stair cheek walls (13.4). They are removed from the stairs-only approach.
- The stair side faces they carried are re-capped, so the flights are closed solids with 0 non-manifold edges. The 8 inherited Stage A defects are gone.
- The cheek walls with gold coping stay as the stair sides on both flights.

**Checks:**
- perimeter: 0 unprotected drops;
- C04 validator: 0 defects, no unexpected clipping;
- coplanar pairs: 8. The stair side caps at x ±18 share the avenue's side plane inside the cheek walls; they are hidden and inherited from the Stage A layout. Nothing else is new.
- reserves: empty;
- destinations: all reachable; step-free inside the district; stairs only to the commons and the promenade (confirmed 13.9).

**Triangles:** 19,892 in the district.

**Accepted (director, "accept r2"):** the Arrival District finalization r2b as the district baseline:
- the placeholder deletion (13.1);
- the four Stage C reserves (13.3);
- the stair cheek walls (13.4);
- stairs-only links (13.9);
- the parapet infills;
- the removal of the grey rail blocks.

The ramp-head corner pier is not built.

**Still open:** the Portal District stair-side question (13.8.5).

**Checkpoint:** the accepted checkpoint is saved locally.

No Stage C, export or Studio work is authorised.

### 13.11 r2c: clean stair-head junctions; ACCEPTED by the director (2026-12-04)
**Director instruction:** "i want the part where it touches the wall at the top of the stairs to have a clean intersection so it doesnt look jank. Do this for all of them."

- **Problem:** at all four stair heads (front, onto the commons-edge parapet; rear, onto the promenade-edge parapet; west and east), the stair cheek coping (h ~2.6 front, ~3.4 rear) butted into the parapet end and its coping (h 3.5–3.9) at a different height.
- **Fix:** a newel pier closes each junction.
  - wall stone, centred on the cheek wall (x ±19.25);
  - 3.6 × 3.6, 0.45 proud of both cheek faces, straddling the parapet line;
  - to h 4.6, with a gold cap 0.25 proud (h 4.6–5.2);
  - the cheek coping and the parapet wall and coping both stop inside the pier.
  - 8 new objects, 96 triangles, all manifold.
- **Checks:**
  - perimeter: 0 unprotected drops;
  - C04 validator: 0 defects, no unexpected clipping, no new coplanar pairs;
  - reserves: empty;
  - accessibility: unchanged (stairs only to the commons and the promenade; step-free inside the district).
- **Triangles:** 19,988 in the district.
- **Renders:** close-ups of each junction before and after, plus D01–D10, are kept locally.

**Director decision (2026-12-04, "Yes, accept r2c"): ACCEPTED.** r2c is the Arrival District baseline. The same treatment is extended to every other district staircase (section 14).

## 14. Nexus-wide staircase finalization r1 (ACCEPTED by the director, 2026-12-04)

**Director instruction (2026-12-04):** "okay make the staircase changes with every staircase". Asked whether the ramps go too, the director answered "Remove ramps too".

**Scope:** the accepted Arrival treatment (13.9–13.11) is applied to the seven other district approaches: MER, CLS, POR, GLD, PTY, TRN and FRG. There are 13 flights; Portal has a front flight only.

### 14.1 Per flight
1. **Ramps removed.**
   - The step-free ramp and its walls beside every flight are gone.
   - The live approach is a stairs-only copy. The Stage A source approach is kept hidden and tagged superseded, so the change can be undone.
2. **Grey stair rail blocks removed.** The sides are re-capped as closed solids.
3. **Cheek walls.** Gold-coped cheek walls run along both sides of every flight.
   - Position: v ±(w − 0.25)..±(w + 2.6), where w is the stair half-width (18 cardinal, 10 diagonal).
   - Height: the nosing line plus 3.0; gold coping as in Arrival.
4. **Ramp-head openings closed.**
   - Each opening the ramp used in the commons-edge (r 180) or promenade-edge (r 340) parapet is closed with the district's own parapet section: wall to H + 3.5, gold coping H + 3.5..3.9, where H is the platform level.
   - Each infill ends exactly on the Stage A parapet's radial end face.
   - Junction posts were added at the MER, POR and PTY inner edges, where no Stage A post covered the joint.
5. **Newel piers.** Every stair head has a pier on both sides: 3.6 × 3.6, H − 0.75..H + 4.6, with a gold cap 0.25 proud to H + 5.2. The cheek coping and the parapet copings stop inside the pier.

**New geometry:** 85 objects, 8,522 triangles, all manifold.

### 14.2 Checks
- **Perimeter** (R15 grid per approach, including falls onto a lower floor):
  - no new unprotected drop anywhere;
  - MER and TRN are at 0;
  - POR, PTY and FRG fall from 9 / 24 / 29 to 3 / 6 / 13. Those that remain are pre-existing ground seams at z 0.
- **CLS and GLD ground slit (pre-existing, Stage A):**
  - The platform walls have an undercut base along their whole edge, leaving an open slit in the ground between the commons edge (r 180) and the wall foot (r ~182–184).
  - The ramp used to cover 7–8 cells of it at each head, so those cells now show, the same as the rest of the edge.
  - Before this change there were 126 such cells; now there are 130.
  - It is reported, not fixed: the fix belongs to a separate Stage A pass.
- **Accessibility:**
  - Every destination (commons, district platform, promenade) is reachable by the stairs.
  - **No step-free route to any district remains anywhere in the Nexus.** This applies the Arrival "stairs only" decision (c2742c5) Nexus-wide.
- **Coplanar:**
  - The new objects have 0 true overlaps; the remaining contacts are end-to-end abutments, confirmed by an exact in-triangle test.
  - All pairs on the stair copies are inherited from Stage A.
- **Portal District (section 11):** the accepted ramp-head fix there is moot, because Portal has no ramp now. The 11.4 open stair-side question is resolved by the cheeks and piers.
- **Kept locally:** before and after renders (head-junction close-ups from each platform and an aerial per flight), the scripts and the checkpoint.

**Director decision (2026-12-04, "Accept r1"): ACCEPTED.** r1 is the Nexus staircase baseline: every district is linked to the commons and the promenade by stairs only.

**Still open:** whether the CLS/GLD ground slit gets a separate Stage A pass.

No Stage C, export or Studio work is authorised.


## 15. NEX-C05 The Ascendant Sanctum (Awakening Hall) r1b, r1c (r1c ACCEPTED by the director, 2026-12-04)

**Director instruction (2026-12-04):** replace the former Class Sanctuary with the Awakening Hall from the revised concept, `docs/concept-art/NEX-C05_Ascendant_Sanctum.webp`.
- **Required:**
  - octagonal Gothic hall with roof, gold halo and functional double doors;
  - a golden Awakening monument on a ceremonial platform in place of the interior crystal;
  - single level, proper ribbed vaults and accessible circulation;
  - Awakening interactions locked until future unlock requirements are met.
- **Excluded:** class selection, additional crystals, filler buildings and excessive lanterns.
- **Deferred:** final materials, lighting, VFX and gameplay.

**Director answers:**
- **Placement:** "take up the space needed for it"; the left and right routes are not a concern.
- **Orrery:** "Hide it".
- **Entry:** "Flush floor".

**Correction (same day, before submission):** "that is not proportionate to the concept. Remove the walkways in that plaza remove the placeholder buildings for now enlarge it and put it in the middle". The r1 build was never submitted. **r1b** is the submission.

### 15.1 Layout (r1b)
- **Centred:** the hall centre is at u 260 on the Class axis (45°), midway between the front stair head (u ~182) and the rear stair head (u ~338). Footprint: u 212–308, ±48 across.
- **Plaza cleared.** These Stage A objects are hidden and tagged superseded, so the change can be undone:
  - the plaza walkways: the avenue and the cross street;
  - the three placeholder buildings, their turrets, and the terrace block;
  - the avenue lamps;
  - the three class shrines and the Orrery.
- **Kept:** the district entry arch at the front stair head, the parapets, the stairs and the bridges.
- **Floor:** F = 24.2, on the bare platform at 24.0. The rise onto the kerb and floor is 0.2, so the entry is flush and step-free.

### 15.2 Hall
- **Size and proportion:** the hall was built at the r1 size, then enlarged ×1.5 in plan and ×1.25 in height, so it is wider and lower, as in the concept. Height to width (including the corner towers) is 0.65 to the crystal tip and 0.53 to the roof apex.
- **Exterior:**
  - Octagon with a flat front facing the plaza: 87 across the flats, 95 including the 8 corner towers; eave at F + 25.
  - Octagonal roof to F + 50, with gold hip ribs and a banded spire.
  - One violet apex crystal, the only crystal, to F + 62.
  - Floating gold halo, 65 in diameter, at F + 40. It is unsupported, like the Axis rings.
- **Portal:**
  - Gabled frontispiece with gold coping and archivolts, and the facade emblem (figure, ring, wings).
  - Functional double doors: two hinged leaves, 15 wide, apex F + 20; modelled closed.
- **Faces 1–7:** one large pointed window with mullion and frame, two blind lancets, and a tower banner per face. Corner towers have pinnacles and gold finials; the front pair is taller.
- **Interior:**
  - Single level.
  - 8 wall shafts with capitals and corbels.
  - 16-rib octagonal vault (8 groin + 8 face ribs) with a gold boss, crown F + 34.
  - 8 banners.
- **Monument:** a gold Awakening figure with a ring and spread wings, on a 3-tier circular ceremonial platform (risers 0.8) with gold floor inlay rings and spokes.
- **Locked Awakening interaction:**
  - A marker in front of the platform, tagged `locked`, with an unlock requirement of "future (unset)".
  - It has no behaviour and no class selection.
  - No unlock values were invented. The Game Design Bible and the Balance Studio dataset must define them.
- **Budget:** 28 objects, about 17.8k triangles.

### 15.3 Validation
- **Geometry:** every object is a closed solid; 0 non-manifold edges.
- **Clipping:** no unexpected intersection with the Nexus. The base and the wall feet are embedded in the district platform on purpose.
- **Coplanar (exact test):**
  - 0 visible z-fighting surfaces.
  - The remaining shared planes are buried: face-to-face contacts, or faces inside a solid.
  - Two shared arch intrados were fixed during the pass: the window frames and the door archivolts.
- **Structure:** every element connects to the ground through contact, except the halo, which floats by design. The vault clears the roof shell (at least 1.96 above the eave).
- **R15 circulation** (doors opened for the test only):
  - **Step-free:** the forecourt, both sides, the rear court, the rear stair head, the threshold, the locked marker and the whole hall floor.
  - **Steps only:** the platform tiers.
- **First-pass finding (fixed):** in the first placement at the rear of the district, the hall sealed off the rear stair head. Centring it in r1b fixed this.
- **Kept locally:** the renders (exterior, interior, aerial, plan, and before views), the scripts, the validation data and the checkpoint.

### 15.4 Effect on earlier sections
- Section 4's Class Sanctuary row (three shrines and the Orrery terrace) and the Orrery landmark are superseded if r1b is accepted.
- The Class district's walkways and placeholder buildings are hidden "for now". Section 14 is unchanged: the Class district stair flights, cheeks and piers stay.

### 15.5 Decisions requested
1. Accept r1b, or list corrections. Scale, placement and proportion are the main points to confirm.
2. Should the cleared Class district get a later layout pass, or stay an open plaza around the hall?
3. ~~Keep the district entry arch, or hide it too?~~ Answered by section 16: the NEX-G01 gate replaces it.

### 15.6 r1c (submitted 2026-12-04)
- **Director:** "push it back towards the back a little bit".
- **Change:** the hall centre moves from u 260 to u 272; the footprint is now u 224–320.
- **Unchanged:** scale, floor, the hidden set and all of 15.2.
- **Checks pass again:**
  - no unexpected clipping; 0 visible z-fighting;
  - flush step-free entry (0.2 rise);
  - the front forecourt (from the new district gate), both sides, the rear court and the rear stair head are step-free; the rear walkway is about 17 studs wide.
- **Director decision (2026-12-04, "Accept both"): ACCEPTED.** r1c is the NEX-C05 architecture baseline as built: an Awakening Hall replaces the former Class Sanctuary. The section 4 Class Sanctuary row, the shrines and the Orrery are superseded.
- **Still open:** the later Class district layout (15.5, item 2). Final materials, lighting, VFX and the Awakening gameplay and unlock rules stay deferred.

No Stage C, export, Studio or gameplay work is authorised.

## 16. District entrance gate rollout r1 (ACCEPTED by the director, 2026-12-04)

**Director instruction (2026-12-04):** "a map wide change is i need those entrance gates from the other two districts on all districts".

### 16.1 Change
- **Placement.** The accepted NEX-G01 gate (r3b, banners on both faces r3c) stands at the Portal and Arrival entrances, on the district axis at r 189.5 over the front stair head. The same gate is now placed at the other six district entrances.

  | District | Axis | Platform level |
  |---|---|---|
  | MER | 0° | 8 |
  | CLS | 45° | 24 |
  | GLD | 135° | 24 |
  | PTY | 180° | 16 |
  | TRN | 225° | 8 |
  | FRG | 315° | 16 |

- **Method.** Every copy is a linked duplicate of the Portal gate (shared meshes), rotated onto the district axis and set at 0.4 below the platform level. Every district entrance now carries one gate design; a change to NEX-G01 updates them all.
  - Same size everywhere: clear width 60.
  - About 19k triangles placed.
- **Hidden** (superseded and reversible):
  - the six Stage A district entry arches;
  - the Stage A placeholder buildings the gate towers or banners would cut through: two each in MER, PTY, GLD, TRN and FRG, with their turrets.

### 16.2 Validation
- **Clipping:** no intersection except the platform embed, which is identical to the accepted Portal gate.
- **Coplanar:** 0 same-facing coplanar overlaps.
- **R15 walk-through:** from each new gate's front stair head through the gate into the district, every one of the six passes, with a measured clear width of 59 (nominal 60), the same as Portal. Arrival is not comparable, because its stairs descend through the gate (section 13).
- **Kept locally:** the renders (a view of each gate and two Nexus aerials, before and after), the scripts, the validation data and the checkpoint.

### 16.3 Decisions requested
1. Accept the gate rollout, or list corrections. For example: one size everywhere, or scaled to the narrower diagonal flights?
2. Should the placeholder buildings hidden for the gates stay hidden until each district's own finalization?

**Director decision (2026-12-04, "Accept both"): ACCEPTED.** Every district entrance now carries the NEX-G01 gate, one shared design. Questions 1 and 2 above remain open.

No Stage C, export or Studio work is authorised.

## 17. Circular side walkways r1 (submitted for director review, 2026-12-04; not accepted)

**Director instruction (2026-12-04):** "the side walkways should be circular to match the circular center axis".

### 17.1 Change
- **Before:** the eight Stage A side walkways, the bridges between neighbouring districts, were straight chords across the cross-street band (r 252–272).
- **After:** each is now a circular arc on that band, concentric with the Nexus centre and the Central Axis.
- **Method:** each bridge is sliced along its length and mapped from its straight frame onto the arc: position along the span becomes the angle, offset across it becomes the radius about r 262, and the height is unchanged.
- **Kept as they were:** the cross-section (16-wide deck, parapets with gold coping), the deck slope between platform levels, the arch ribs and spine, and the end landings.
- **Hidden:** the straight originals, tagged superseded and reversible.
- **Budget:** about 15k triangles, all closed solids.

### 17.2 Validation
- **Clipping:** no intersection except the end embeds into the platforms, parapets and avenues, which are the same as the straight originals.
- **Coplanar:** the shared faces are buried: the end landings lie on the radial platform side walls under the deck ends, and the Arrival pad undersides rest on the avenue.
- **R15 walk along each arc:**
  - Six bridges pass, as before, with a minimum width of 15 (12 at PTY–TRN).
  - The two Portal bridges end at the Portal wing doors, outside the test window. The straight originals give the identical result.
- **Kept locally:** the renders (each bridge, each junction, aerials and plan, before and after), the scripts, the validation data and the checkpoint.

### 17.2b r1b concentricity correction (2026-12-04)
- **Director question:** "is it curved correctly to match the curve angle of the center?"
- **Measured in r1:** seven bridges were exactly concentric with the Nexus centre. Arrival–Forge was off by up to about 1.8 studs: an extra Arrival-end piece skewed its arc span.
- **r1b fix:** each bridge's arc is now derived from its long deck and parapet edges only.
- **Result:** all eight bridges share identical face radii about the centre (inner parapet r 251.8–253.4, deck r 254–270, outer parapet r 270.6–272.2), so every arc follows the Central Axis rings.
- **Checks:** 0 non-manifold edges; clipping and walk results unchanged; about 15k triangles.

### 17.2c r1c junction fit (2026-12-04)
- **Director:** "make sure the bridges connect properly and intersect properly with walls".
- **Measured** at all 16 bridge ends against the district platforms and parapets (platform side walls radial at axis ±16.5°).
- **Fixed:**
  1. Cross-street paving corners overhung the platform edge by about 0.2° and poked through the sloping decks (up to 0.29). They are pulled back to the platform wall.
  2. The bridge ends ran about 0.4 stud past the district parapet copings. They now stop inside the district parapet line, with no coplanar end faces.
  3. The bridge copings sat 0.04 above the district copings. They are lowered so the district coping caps them by 0.05 (no z-fighting).
  4. The Arrival parapet end pier stood on the Arrival–Forge deck. It is tucked inside the bridge parapet.
- **Kept as designed:** the 0.1 threshold step and the district end piers (newels) at the inner corners.
- **Reversible:** the district-side vertex edits store their original coordinates.
- **Checks:** 0 non-manifold edges; nothing above any deck except the newels; coplanar faces at baseline; walk results unchanged.

### 17.2d r1d geometric L corners (2026-12-04)
- Director: "make sure that all bridge connections have a geometric l intersection".
- Every bridge/district parapet junction is now a true L (15 corners; the Arrival end of Arrival–Forge stays open by design):
  - The bridge parapets butt the district parapet's outer faces, where they used to run 0.28° into it. The buried coping end pieces are removed.
  - Both copings meet at the same height, H + 3.90.
  - The district runs finish flush with the bridge walkway faces, so the inside faces of the L run straight on.
  - The one pier at each inner corner is refitted to the corner square. It no longer projects 1.04 into the walkway.
- Checks: 0 visible coplanar overlaps; coping heights equal.
- The change is reversible (backup meshes) and is applied in the working file.

### 17.3 Decisions requested
1. Accept the circular side walkways r1d (L corners), or list corrections.
2. The district cross streets (inside each district) are still straight, so the ring alternates between arcs and straight segments. Should they also be made circular, as one continuous ring?

No Stage C, export or Studio work is authorised.

## 18. Shared Nexus PBR material library (NEXL) r1, Portal Sanctuary test (submitted for director review, 2026-12-04; not accepted)
Director: "Develop the shared Nexus PBR material library using the approved D06 palette. Test materials on the Portal Sanctuary only. Validate UVs, texture density, tiling and Roblox compatibility. Submit material swatches and textured Blender renders for approval. Preserve existing geometry. Do not begin full Stage C production."

### 18.1 Library
- 11 materials, using only the D06 palette:

  | Group | Materials |
  |---|---|
  | Stone | Aetherian Stone, Aetherian Stone Shingle (roofs), Carved Slate (walls), Polished Stone (floors), Cathedral Ivory |
  | Metal | Gilded Metal, Forged Metal |
  | Emissive | Arcane Crystal, Stained Glass |
  | Other | Banner Cloth, Aged Wood |

- Texture size and density: 1024 × 1024 seamless tiles, with one tile = 16 studs (**64 px per stud**).
- Maps:
  - Color: sRGB, RGB 8-bit.
  - Normal: OpenGL tangent space, Y+.
  - Roughness, Metalness and Emissive mask: 8-bit grey.
- Roblox mapping:
  - SurfaceAppearance: ColorMap, NormalMap, RoughnessMap, MetalnessMap, EmissiveMaskContent, EmissiveStrength, EmissiveTint.
  - MaterialVariant base materials: Slate, Marble, Limestone, Metal, Glass, Fabric, WoodPlanks; StudsPerTile 16.
- Generated procedurally, so the textures are reproducible. No external assets are used.
- The test runs in a separate Blender file. The working file and the accepted checkpoints are unchanged.

### 18.2 Portal Sanctuary test and validation
- Scope: 145 meshes, 63,010 triangles. UVs are world-scale per-face planar projections, so wall courses stay level and continuous.
- Preview materials mapped to the library:

  | Preview surface | Library material |
  |---|---|
  | Walls | Carved Slate |
  | Dark walls | Aetherian Stone |
  | Roofs | Aetherian Stone Shingle |
  | Floors | Polished Stone |
  | Trim | Gilded Metal |
  | Windows | Stained Glass |
  | Gate energy | Arcane Crystal |
  | Banners | Banner Cloth |

- The geometry hash is identical before and after the test.
- Texture checks: 46 maps, 0 failures. The checks cover size, power of two up to 1024, same size as the colour map, channel type and normal convention. The worst seam ratio is 1.16 (threshold 1.5).
- UV checks:
  - Texel density: median 64.0 px/stud, with 99.8 % of the area within 2 %.
  - Stretch: max 1.12.
  - 0 flipped UVs, 0 meshes missing UVs.
- Roblox checks:
  - No mesh is over 20k triangles (max 19,306).
  - 8 texture sets, about 66 MB uncompressed.
  - 7 meshes carry several materials and must be split by material at export, because Roblox allows one material per MeshPart.
- Evidence (kept locally, not in this public repository): 11 swatches plus a contact sheet, and textured renders T01–T11.

### 18.3 Facade gable roofing (PROPOSED, director note during the test)
- Director: "this should have roofing too" / "right here".
- The sloped top of the front facade gable, between its two gold copings, was bare carved-slate wall top.
- Change: a roof skin, added as a new object.
  - Copied from the gable's top faces and lifted 0.05; 0.25 thick.
  - Material: Aetherian Stone Shingle, the same as the front-block roof.
  - 20 triangles.
- The gable mesh itself is unchanged. The change exists in the test file only and is reversible.

### 18.4 Director rule (2026-12-04)
- "for the parapets on the walls I only want one per corner going forward"
- From now on: only one wall parapet per corner.
- Audit of the existing bridge corners: each of the 16 bridge/district corners carries at most one pier.

### 18.4b Portal changed and spinning (ACCEPTED by the director, 2026-12-04: "Accept vortex")
- Director: "change the portal and animate it so that it spins".
- **New material:** the Portal Sanctuary gate's portal surface now uses `NEXL_PortalVortex`, the 12th library material, in place of Arcane Crystal.
  - Texture: one non-tiling 1024² disc from the D06 palette, with spiral arms, a dark centre eye and a bright rim.
  - UVs: its own planar disc UV layer.
  - The mesh and its transform are untouched.
- **Spin:**
  - Two layers of the texture counter-rotate: one turn per 8 s, and one turn per 14.5 s in reverse.
  - Driven by frame-based shader drivers, so the object never moves.
- **Roblox:** UVs cannot animate there, so in game this would be two stacked disc MeshParts rotated on the client (scripted later).
- **Status:** **accepted** as the Portal Sanctuary portal look and spin (A 8 s, B 14.5 s reversed). It lives in the test file. It goes into the working file together with the library integration; the library itself (18.1) is not yet accepted. Evidence (a still and an 8-second spin video) is kept locally.

### 18.4c r2: gates and all permanent structures textured (2026-12-04)
- Director: "continue the texturing to the gate and all permanent structures not placeholders or anything of the sort".
- **Scope:** 428 more objects (364k triangles); 574 meshes and 424k triangles with the Sanctuary.
  - The gates (G01 and the six rolled-out copies), the Central Plaza and axis, all stair flights.
  - The Arrival Sanctuary and district, the Ascendant Sanctum, the curved bridges.
  - District platforms and parapets, ring avenues, rim parapets, the foundation.
- **Untouched:** placeholders (district buildings, towers, stalls, terraces, statues, expansion gateways), Stage A lamps, helpers and VFX.
- **Flat emissive accents** (inscriptions, energy strips, lantern glow) stay untextured as Roblox Neon parts.
- **UVs:**
  - 64 px/stud world-scale. Linked gate duplicates and the animated axis rings are projected in object space.
  - The geometry hash is unchanged.
- **Validation:**
  - Texel density: 99.5 % of the area within 2 %, excluding the Stage A platform undersides. Their non-planar faces reach 81 %; Stage C should rebuild them.
  - Roblox: 2 meshes over 20k triangles (PLZ_AxisOrnament, PLZ_Floor) and 168 multi-material meshes need splitting at export. 9 texture sets, about 75 MB uncompressed.
- **Evidence:** renders R01–R10, kept locally.
- **Open:** the foundation underside reads as block masonry; a rock material is not in the D06 library.
- This is still the texture test file, not the working file.

### 18.4d r2b: shape-following UVs (2026-12-04): ACCEPTED by the director 2026-12-04
- Director: "the side textures are not straight. Also all textures should wrap according to the object ... the circle the textures should go in one direction but they should go in a circle".
- **Change:** the texture coordinates of all 535 textured objects now follow each object's shape. Materials and geometry are untouched; the geometry hash is unchanged.
  - **Detected as curved:** 49 objects curve about the Nexus centre (rings, promenade, rim and district parapets, plaza floor and arcades, the Axis well, the foundation ring), plus the 8 bridges. 128 objects have round parts (towers, drums, finials, the Axis rings), mapped about their own axis. Straight architecture keeps the planar mapping.
  - **Walls on a circle:** courses run round the ring and stay level. Closed rings have a whole number of tiles round the circumference, so they have no seam.
  - **Ring floors, decks and copings:** paving and copings run round the circle. Each face uses its own radius, so there is no shear. A flat texture cannot cover a ring exactly, so the scale across wide ring faces drifts by up to 12 %, by design.
  - **Bridges:** the deck paving follows the arc and the slope. On the side walls the courses run exactly parallel to the deck and copings, the joints are plumb, and texel density is exact. The three steep bridges therefore show a visible shear on their ramps.
- **Validation:**
  - Texel density: 99.7 % of the area within 5 % of 64 px/stud and 100 % within 12 %, excluding the Stage A platform undersides.
  - Only 0.3 % of the area stretches past 1.2 (the steep bridge ramps). Flips: 4 zero-area slivers, as in r2.
- **Revision 2 (S04 fix, same day).** Director, on the inner ring and plaza render: "the textures in this one are not set properly".
  - The sloped arcade copings and the big n-gons mixed planar and circular mapping face by face, which gave diagonal stripes. Every face of a curved part that is tangent to the circle now uses one circular mapping, whatever its slope.
  - Wide level arcs were falling back to a world-aligned mapping, so the plaza bands ran at a skew. They now follow the circle. Straight inlays and runners are aligned with their own strip.
  - Every face is checked against the triangulation, so none is mirrored or folded. The flat sides of towers and spires keep exact density.
  - Validation: 99.5 % of the area within 5 % of 64 px/stud, 100 % within 12 %; 0.4 % past a stretch of 1.2. The only flips are zero-area slivers. The geometry hash is unchanged.
- **Evidence:** before/after bridge renders plus ring, plaza and Axis-ring renders, kept locally.
- **Revision 3 (after acceptance, SUBMITTED 2026-12-04).** Director, on the plaza floor beside the Axis stairs: "theres texture issues here and the walkway doesnt connect, make it connect".
  - Plaza paving: each floor cell used its own radius, so the joints jumped from cell to cell. Every paving ring now uses one radius, so the joints line up across all its cells.
  - Radial walkways: the pieces where the walkways cross the gold rings were mapped round the circle and the rest straight, so the walkway broke at each crossing. Each walkway is now one continuous straight strip.
  - Two-tone floor: the darker cells used a near-plain stone and read as blank patches. They now use the same polished paving with a darker tint (`NEXL_PolishedStone_Shade`). In Roblox this is the same MaterialVariant on darker-coloured parts, so no new textures. This is a material proposal for the director.
  - Validation: 99.2 % within 5 % of 64 px/stud, 100 % within 12 %; the geometry is unchanged.
- **Revision 3, continued (SUBMITTED 2026-12-04).**
  - **Z-fighting.** Director: "there is substandtial z clipping going on". The foundation slab top lay only 0.02 to 0.06 below the plaza floor, inner ring, walkways and stairs. The hidden part of the slab under the plaza and inner ring is dropped 1 stud, which moves nothing visible. On the avenues, the ring-crossing slab sat 0.01 above the radial strip; their layers are re-spaced to gaps of at least 0.04, and the Sanctum hip ribs are raised 0.1. The remaining 0.04 to 0.06 layer gaps are resolved by setting the working file's viewport near clip to 0.1.
  - **Gold on every pointed cap.** Director: "also make every single pointed facade golden like the one shown" (the Axis-stair newel pier: stone cap, gold collar band, gold spike). Every stone pointed cap in the permanent structures now has both. 74 gold spikes were added: all gate-tower pinnacles of the 8 gates, and the Arrival Sanctuary towers and pinnacles. 43 gold collar bands were added: all arcade pinnacles round the plaza, and the hall pinnacles. All are new trim objects in Gilded Metal, sized from the reference pier. Caps that already carry gold or a crystal finial are unchanged.
  - **All-gold stone caps: tried, then reverted.** Director: "i want the point stone caps to be gold", then "actually i don want all caps gold". The cap faces were turned gold and then restored face by face. Only the spikes and bands above remain.
  - **Pointed-cap texture alignment.** Director: "i want you to do an audit of all pointed caps and make sure that their textures properly lineup throuhghout the entire object". Each sloped face had its own projection, so the courses jumped at every hip (81 of 83 caps). Every cap is now mapped from its own outline: the courses are level and meet at the hips, continue the wall courses below, and the joints run on round the base. The course step is 0 on all 83 caps. Geometry is unchanged.
  - **Bridge landings over the avenues.** Director, on a bridge ramp meeting the flat paving: "fix this as well". The z-fighting fix had put the avenue ring-crossing slab above the bridge landing decks, so its straight edge cut across the bridge paving. The landing decks of all 8 circular bridges are raised 0.14, so each bridge lies over the crossing again with at least 0.04 between layers. A z-scan of every bridge finds no stacked surfaces closer than 0.035.
  - **District cross streets meet the walkways cleanly.** Director, on the Arrival District: "the walkway should be connected using a clean l intersection not going passed the intersection". Each district's cross street was straight, so at each end it ran about 10 studs past the outer edge of the circular walkway it joins (a straight strip cannot meet a curved bridge along both edges). On the 6 visible districts it is now an arc with the walkways' own radii, ending exactly on each walkway's end line. Its edges run straight on from the walkway parapets and stop there. The paving follows the arc and continues from the bridge paving. Same height and material. The z-scan finds no stacked surfaces closer than 0.035. This also answers 17.3 question 2 for the visible districts (the Class and Portal cross streets are hidden).
  - **Arrival end of the Arrival–Forge walkway: geometric L corners (2026-12-05).** Director, marking the walkway end beside the Arrival Sanctuary: "the x area should be removed the L's are the part i want integrated it will not extend passed that intersection and geometricall it will flow with the intersection". This was the one end r1d (17.2d) left open. The walkway ran about 8.5 studs past the Arrival district wall line, with its parapets running on into the district. It climbs 24 studs, the most of any walkway, and its ramp started in that overrun, so the whole walkway is now compressed along its arc instead: the Forge end stays put and the Arrival end lands on the district wall line, like the other 15 ends. The ramp is about 15 % steeper (average slope 0.36 to 0.42). Both parapets now stop against the district walls, giving one L at each corner. The district's east corner pier and wall ends, which r1d had not refitted, are now the exact mirror of the west corner, so the pier is square. The Arrival cross street ends on the new walkway end, so nothing runs past the intersection. The z-scan is clean.
    - Director: "correc the gap when it connects with the pillar". The ramp piece of each walkway wall began with a slanted end edge, which left a triangular hole beside the corner pier. It now meets the flat landing piece flush, at both corners.
  - **Textures continue across the walkway junctions (2026-12-05).** Director: "now sync up the textures so they contue correctly". The cross-street paving ran the opposite way to the walkway paving, so it was mirrored and out of phase at the joints. Each street now continues the walkway paving at both ends: joints and rows line up at all 12 joints, at exact density. Any phase change between a street's two ends is hidden under one of the avenue's gold edge strips. The walkway wall courses, which follow the deck, sat 0.24 studs off the district wall courses at every L corner; all 8 walkways are now shifted so the courses meet at both ends. Note: the walkway walls are Aetherian Stone and the district walls Carved Slate, so the stones still differ in colour and block length at the corners. Unifying them is a palette decision.
  - **Walkway structure in Carved Slate (2026-12-05).** Director: "Yes, switch". The 8 circular walkways (walls, parapets, piers, arches, undersides) now use Carved Slate instead of Aetherian Stone, matching the district walls, so the L corners read as one stone. The UVs and course alignment carry over unchanged. Geometry is unchanged.
- **Status:** ACCEPTED by the director 2026-12-04 ("Accept r2b"), with revision 2 and the sheared side courses on the steep bridge ramps. It is the UV baseline for the textured Nexus; an accepted checkpoint is saved locally.

### 18.5 Known limitations
- Curved surfaces: rings, arcs, bridges and round parts now follow their shape (18.4d). Vault webs, arch intrados and spires still use the per-face projection; Stage C needs trim sheets or strip unwraps for them.
- Trim sheets are not made yet.
- Texture size: D07 sets 2048, but the SurfaceAppearance docs state a Roblox map limit of 1024. Re-verify at Stage E, together with MeshPart UV wrap beyond 0–1.
- Emissive strengths are starting values and have not been tuned.

### 18.6 Decisions requested
1. Accept the NEXL r1 library and the 64 px/stud standard, or list corrections.
2. D07 2048 versus the Roblox 1024 limit (proposal: 1024).
3. Trim sheets and the curved-surface UV approach for Stage C.
4. Accept the facade gable roofing (18.3) for the working file.
5. ~~Accept the vortex portal and its spin speeds (18.4b).~~ Accepted 2026-12-04.
6. Accept the r2 texturing of the gates and permanent structures (18.4c). Add a rock material for the foundation underside?
7. ~~Accept the r2b shape-following UVs (18.4d), including the sheared courses on the steep bridge ramps.~~ ACCEPTED 2026-12-04.

No Stage C production, export or Studio work is authorised.
