# NEX-001: Nexus environment development record

**The Last Crossroads (Void Edition).** The Nexus is the permanent multiplayer hub (`design/TUTORIAL_AND_SYSTEM.md`).

| Field | Value |
|---|---|
| Workstream | Environment and Assets (Blender) |
| Assignment | NEX-001, director assignment of 2026-12-03 |
| Current stage | **Stage A: Master Greybox. Submitted for director review; pending, not approved** |
| Next stage | Stage B. Needs director approval; not started |
| Design gates | NEX-D01 to NEX-D05 approved, with narrative elements subject to lore reconciliation. NEX-D06 under review. NEX-D07 to NEX-D10 pending |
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
| Commons belt | 120–180 | 0 | District stairs; eight monumental "crown" buildings enclose the plaza between the road mouths (concept composition) |
| Districts | 180–340 | +8 to +24, −8 | Eight district platforms, about 150 × 160 each. Void chasms (54 studs wide at mid-radius) separate them |
| Outer belt | 340–376 | 0 | Rim towers, gatehouses, district rear stairs |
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
  - Every district except Arrival has rear stairs to the outer belt.

### Landmarks (greybox stand-ins)

| Landmark | Placement | Specification |
|---|---|---|
| Aetherian Axis | Plaza centre | Total height 180; crystal 60 (z 102–162); three rings, the outer 200 in diameter, on independent tilted pivots, each spinning at its own rate (Stage A driver placeholders) |
| Convergence Gate | Portal Sanctuary, r = 318 | Ring portal about 57 studs across, facing the plaza |
| Founders' Statues | Arrival road mouth, r = 150, 29 studs either side | About 37 tall including the 10-stud plinth, facing the arrival route |
| Orrery | Class Sanctuary terrace (+24, raised 8) | Armillary rings and a central globe |
| Lower Seal | Commons belt, SSW (−112.5°, r = 150) | Sealed hatch; future Lower Nexus access |
| Void remnants | r 560–1,850, z −160 to +240 | Towers, arches, cathedral shells and crystal clusters |

These placements are proposals. Their canonical meaning remains subject to lore reconciliation, and no characters, history or revelations were added.

### Future expansion access points

- **EXP-01:** the Lower Seal.
- **EXP-02 to EXP-05:** sealed strata gateways at the four promenade diagonals. They have bridge stubs into the void, outside the safety line.
- **Fast-travel markers:** one internal fast-travel node marker per district square, for travel unlocked later.

## 4. Stage A validation (Blender geometry ray tests)

| Check | Result |
|---|---|
| Walkable path samples | 2,993 |
| Overhead clearance on paths | No sample under 7 studs. The lowest is 11.65, at the Arrival hall door lintel |
| Third-person camera boom (12 back, 4 up) | Clear everywhere except inside the Arrival hall, at the Convergence Gate terminus and in the gate bypass lanes beside the Portal chapels |
| Obstructions on routes | Only the Convergence Gate, which ends the Portal avenue by design. The bypass lanes and gate forecourt test clear |
| Doorways | 69. All at least 6 × 10 (main-route minimum 6 × 7); the four interiors have 10 × 12 doors |
| Stairs | 15 flights. Riser 1, tread 1.5, at least 20 wide |
| Void-edge protection | 937 of 937 edge samples blocked by a parapet; 937 of 937 also covered by an invisible safety volume |
| Sightlines to the Axis crystal | 26 of 30 clear. Arrival spawn, every district square and every plaza mouth are clear. The blocked points are four promenade points directly behind the Gate, the Arrival hall and the Class and Guild rear stairs |
| Travel time to essential services | Under 30 s jogging (14 studs/s) for all 14 service points. Longest: 25.4 s from the plaza centre and 18.2 s from the plaza edge (Mage shrine). Sprinting (24 studs/s): 14.8 s at most |
| Gathering space | Plaza open area about 29,300 sq studs: 586 sq studs per player at 50 players. 50 R15 instances placed |
| Height envelope | Lowest stalactite z −119; tallest structure z 224 (Portal sanctuary tower); Axis top z 180. Structural envelope (foundation −100 to 224) is 324; 343 including hanging stalactites |
| Geometry (greybox) | 543 objects, 431 meshes (232 unique), about 127,500 triangles, 14 shared materials |

**These are Blender geometry checks only.** They do not prove Roblox collision, streaming, frame rate or multiplayer performance.

## 5. Open items for the director

1. **Total height.** The target is about 300; the greybox measures 324 structural (343 with stalactites).
   - Option 1: accept it.
   - Option 2: cap the Portal sanctuary towers at 200 above the plaza, giving about 300 structural.
2. **Landmark placements to confirm:**
   - Founders' Statues at the Arrival road mouth;
   - the Orrery in the Class Sanctuary;
   - the Lower Seal as a commons hatch.
3. **The Convergence Gate as the Portal avenue terminus,** with 15–18-stud bypass lanes. The alternative is an open forecourt with the gate set back.
4. **Accessibility ramps.** Stage A uses stairs only. Roblox characters climb 1-stud risers.
5. **The Arrival district has no rear exit to the outer belt.** Its sanctuary hall closes the avenue; the promenade is still reached from other districts.
6. **NEX-D06 palette.** It was used only for presentation materials and is still under review. "Carved Slate" (assignment) and "Slate Gray" (D06 board) both refer to `#555867`.

## 6. Preliminary optimization concerns (for Stage B and integration)

- **Object scale.** Greybox objects carry no non-uniform scale; dimensions are in the geometry. Remnants and parts are single meshes per element.
- **N-gons and parts.**
  - About 695 n-gons remain, mostly sector caps.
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
