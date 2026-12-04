# NEX-001: Nexus environment development record

**The Last Crossroads (Void Edition).** The Nexus is the permanent multiplayer hub (`design/TUTORIAL_AND_SYSTEM.md`).

| Field | Value |
|---|---|
| Workstream | Environment and Assets (Blender) |
| Assignment | NEX-001, director assignment of 2026-12-03 |
| Current stage | **Stage A Revision 2: Master Greybox. Resubmitted for director review; pending, not approved** |
| Next stage | Stage B. Needs director approval; not started |
| Design gates | NEX-D01 to NEX-D05 approved, with narrative elements subject to lore reconciliation. NEX-D06 under review (pending). NEX-D07 to NEX-D10 pending. See [`NEXUS_DESIGN_GATES.md`](NEXUS_DESIGN_GATES.md) |
| Source | Editable `.blend`, procedural generator, renders and validation data. They stay in the local project folder (`Assets/NEX-001_Nexus/StageA/`), as other asset sources do. Evidence is not copied into this public repository without director approval |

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

Instructions:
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

### Landmarks (greybox stand-ins)

| Landmark | Placement | Specification |
|---|---|---|
| Aetherian Axis | Plaza centre | Total height 180; crystal 60 (z 102–162); three rings, the outer 200 in diameter, on independent tilted pivots, each spinning at its own rate (Stage A driver placeholders) |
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

## 4. Stage A validation (Blender geometry ray tests, Revision 2)

| Check | Rev 2 result | r1 |
|---|---|---|
| Walkable path samples | 3,398, including ramps, bridges, forecourt and the Arrival rear route | 2,993 |
| Overhead clearance on paths | No sample under 7 studs. The lowest is 23.65, inside the Arrival hall | None under 7 (lowest 11.65) |
| Obstructions on routes | Only the Convergence Gate, which ends the Portal avenue by design. Bypass lanes, forecourt, ramps and bridges all test clear | Same |
| Third-person camera boom (12 back, 4 up) | 19 samples blocked: 5 at the gate, 6 on the Merchant and Arrival rear ramps (camera behind a hall corner), 8 in the plaza (road-mouth obelisks). **The Arrival hall interior and the gate bypass lanes no longer block** | Blocked in the Arrival hall, at the gate and in the bypass lanes |
| Doorways | 48, all at least 6 × 10. Arrival hall 40 × 26 front and 36 × 24 rear | 69 |
| Stairs and ramps | 16 flights (riser 1, tread 1.5, at least 20 wide); 11 ramps at 22° | 15 flights, no ramps |
| Bridges | 8; slopes 8.3–16.3°, except Arrival–Forge at 23.7° | None |
| Void-edge protection | 1,065 of 1,065 edge samples (now including bridge edges) blocked by a parapet; 1,065 of 1,065 also covered by an invisible safety volume | 937 / 937 |
| Sightlines to the Axis crystal | 23 of 30. Clear from the Arrival spawn, every district square, every plaza mouth and the Arrival road. The 7 blocked are promenade points behind districts, screened by entry arches, the gate and the halls | 26 of 30 |
| Travel time to essential services | Under 30 s jogging for all 15 service points. Longest 25.4 s from the plaza centre; Arrival rear court 23.0 s | 25.4 s |
| Gathering space | Plaza open area about 29,300 sq studs: 586 per player at 50 players | Same |
| Height envelope | Foundation −100 to the tallest tower at z 224: 324 structural (accepted); 343 including stalactites. Axis top z 180 | Same |
| Geometry (greybox) | 600 objects, 488 meshes (283 unique), about 125,300 triangles, 14 shared materials | 543 objects, about 127,500 triangles |
| R15 scale | Rig height 5.638. The scale render shows the Guild stairs and ramp, the 20-stud avenue, a 6 × 10 door and a 6 × 7 gauge | Same |

**These are Blender geometry checks only.** They do not prove Roblox collision, streaming, frame rate or multiplayer performance.

## 5. Open items for the director

Resolved by the Rev 2 review: total height, landmark placements, the gate terminus, ramps and the Arrival rear exit (§1).

Still open:
1. **Arrival–Forge bridge slope.** It is 23.7°, above the 22° ramp target, because of its 24-stud rise. A step-free alternative exists through the plaza. Options: accept it, or add a landing and switchback in Stage B.
2. **Rear ramps for the 16- and 24-stud districts.** They do not fit the 36-stud belt. Step-free access is through the plaza ramps and the bridges.
3. **Elevators.** NEX-D04 lists elevators; they are not modelled.
4. **Camera occlusion.** The plaza obelisks and hall corners above two rear ramps are single-object occluders. They need checking against the real Roblox camera.
5. **Ramps to raised landmark terraces** (the Orrery and decorative terraces). These have stairs only.
6. **NEX-D06 to NEX-D10 are pending.** See [`NEXUS_DESIGN_GATES.md`](NEXUS_DESIGN_GATES.md). D06's "console-ready" target conflicts with the PC-first Alpha.

## 6. Preliminary optimization concerns (for Stage B and integration)

- **Object scale.** Greybox objects carry no non-uniform scale; dimensions are in the geometry. Remnants and parts are single meshes per element.
- **N-gons and parts.**
  - About 747 n-gons remain (695 in r1), mostly sector caps.
  - Final modular meshes must be triangulated and split for Roblox, which has a MeshPart limit of 20,000 triangles each.
- **Unique materials.** 14 now. Stage B should keep a small shared material library (NEX-D06) with trim sheets.
- **Lights.** Lantern windows and lamps are emissive. The greybox uses 13 lights. Roblox needs a light budget per area (asset standards: about 8–12 shadow-free local lights within a 60-stud radius).
- **Distant silhouettes.** The 30 remnants and the rim towers are candidates for low-detail meshes and StreamingEnabled tuning.
- **Axis rings.** The animated rings (about 11,400 triangles in the Axis) should become lightweight rotating meshes in Roblox.
- **Chasm energy falls.** 250-stud emissive planes. They become particle or beam effects in Stage B or VFX.
- **Kill plane.** Marked at z −300 for integration (Roblox `FallenPartsDestroyHeight`).

## 7. Change log

| Date | Change |
|---|---|
| 2026-12-03 | Stage A master greybox submitted for director review (this record). Not approved; Stage B not started |
| 2026-12-03 | Stage A Revision 2 resubmitted after director review: composition and silhouettes revised, ramps, bridges, Portal forecourt and Arrival rear connection added, revalidated. Design gate register added. Not approved; Stage B not started |
