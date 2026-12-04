# Map 1 GBX-02: layout decision package

**Status:** submitted 2026-12-03; **director decisions recorded 2026-12-03:** LD-1–LD-8 option A except LD-2 C; U-01 B, U-03 A, U-04 A (spatial planning and greybox only). The canonical record is [`MAP1_WORLD_SPEC.md`](MAP1_WORLD_SPEC.md). This file stays as the options record.
**Audited source:** `main` `8305e906`. **Basis:** [GBX-01 audit summary](MAP1_GBX01_AUDIT.md), the Map 1 brief (`docs/shared-context/MAP1_CONTEXT.md`, PR #110, unmerged) and the R3 working layout (`design/PHASE_2_2_1_R3_DECISIONS.md`).
**Starting reference:** the R3 layout, used unchanged. There is no narrative redesign, no map enlargement and no new asset commission. Coordinates, internal place paths and the annotated top-down layout stay in the local technical reference and the private review page.

**Fixed constraints:**
- **Class acquisition during MQ03** is a *proposed direction*, not an approved quest revision.
- **MQ12** stays a documented placeholder dependency until its mechanics are approved.

## 1. Layout decisions (LD-1 to LD-8)

### LD-1: layout baseline

| Option | Implications |
|---|---|
| **A. Adopt R3 and the existing L1 terrain and ruins as the layout of record** *(recommended)* | Director-accepted. All 22 decisions (D-01–D-22) and all 55 story markers are already placed and walk-checked (implementer-reported). Fastest path to the Dec 18 "Playable world and Chapter 1" target. Inherits the open R3 defects: camera #59 and the unverified routes |
| B. New layout | Reopens 22 decisions and the marker validation. Not compatible with the Dec 18 target. Risks drifting from the narrative |

### LD-2: authoring source of truth (resolves U-05)

| Option | Implications |
|---|---|
| A. Everything, including ground, as Blender meshes | Single authoring tool. Loses native terrain water, swimming, grass and material blending. Collision and per-mesh triangle limits force many tiles. See §6 |
| B. Studio stays authoritative | No migration cost. Conflicts with the PR #110 direction. Buildings and ruins stay hand-placed in Studio |
| **C. Hybrid** *(recommended)* | The Blender master holds every placed mesh (buildings, ruins, rocks, cliffs, props) plus a **reference heightfield and story markers**. Walkable ground and water stay **Roblox native terrain**, generated from one shared layout table and heightmap. Blender is the layout authority; Studio regenerates the terrain from it |

### LD-3: coordinate and scale contract (resolves U-06)

| Option | Implications |
|---|---|
| **A. NEX-001 convention** *(recommended)* | 1 Blender unit = 1 stud; Z up in Blender (Y up on export); +Y = north (Roblox −Z); Map 1 origin = the R3 plan origin; one fixed Studio placement offset for the whole chapter, recorded locally. R3 plan positions carry over one-for-one, and the Nexus and Map 1 share one pipeline |
| B. Metric (1 unit = 1 m) | Needs a conversion at every hand-off. Risk of scale errors against the R15 rig (5.64 studs) |

### LD-4: region partition and export units (part of U-07)

| Option | Implications |
|---|---|
| **A. Ten units** *(recommended)*: V Lumen's Rest · V-G Old Ward Gate · W-A Lower Whisperwood · W-B Mossling Grove · W-C Great Oak · W-D Collapsed Lookout (optional) · W-E Hidden Stream (optional) · W-R Ravine crossings · W-F Upper Whisperwood and Watchpost · S Forgotten Sanctuary, plus a scenery ring | Matches the R3 zones, the lighting states (morning, afternoon, dusk, night, fracture) and the minimap regions. One collection, one export and simplified collision per unit. Satisfies "never one giant runtime mesh" |
| B. Uniform grid tiles | Simpler streaming maths, but splits landmarks and quest spaces across tiles and loses the region identity the minimap and lighting need |

### LD-5: class-acquisition placement (part of U-01)

| Option | Implications |
|---|---|
| **A. MQ03, Association registration** *(proposed direction, not approved)* | Fits "Register … verify Aether signature" and leads naturally into MQ04 (weapon) and MQ05 (training). Needs a revised MQ03 objective ("confirm existing class" is no longer valid after the binding no-class-at-creation decision). No structural change: space inside the existing outpost |
| B. MQ04, forge | The class follows from the weapon chosen. Weakens the registration beat |
| C. MQ05, training grounds | Players try all three classes before committing. Longer tutorial; needs per-class trial kits |
| **Any option** | Blocked on the class-acquisition quest contract, which doesn't exist yet (`MISSING_DOCUMENTATION.md`). The greybox can reserve space at the outpost and forge either way |

### LD-6: launch class stations (resolves U-02)

| Option | Implications |
|---|---|
| **A. Three active, three reserved** *(recommended)* | Swordsman, Ranger and Mage active. The Guardian, Assassin and Cleric positions are kept as dressing or covered racks. Preserves the six-class design and avoids rebuilding at post-launch |
| B. Three only | Less dressing, but the space must be reworked later |

### LD-7: MQ12 staging (U-03 / U-04)

| Option | Implications |
|---|---|
| **A. Build the static spaces only; stub the mechanics** *(recommended)* | The crisis arena, the emergency passage, the fracture boundary marker and a departure point are greyboxed as R3 places them. Remembrance, Erasure, Displacement, the System manifestation and the Nexus transfer stay **documented placeholder dependencies**, with no invented mechanics |
| B. Defer the sanctuary interior entirely | Leaves the chapter's end unbuilt; MQ10–MQ11 can't be validated |

### LD-8: stable identity scheme

| Option | Implications |
|---|---|
| **A. Keep the existing R3 reservation IDs**, add a zone tag and a lighting-state tag, and hold them in a registry *(recommended)* | Quest logic binds to IDs, never to model names or positions. Continuity with the R3 markers. See §7 |
| B. New ID scheme | Breaks the traceability of the R3 validation and the quest-world matrix |

## 2. Greybox-blocking questions (U-01 to U-07)

| ID | Question | Decides | Workstream |
|---|---|---|---|
| U-01 | Where, when and how is the class chosen? Revised MQ03/MQ04 wording | LD-5, interaction space in V | Director (narrative); Main Development (CGA-09) |
| U-02 | Launch stations and displays: 3 active plus 3 reserved, or 3 only? | LD-6 | Director |
| U-03 | MQ12 mechanics: Remembrance, Erasure, Displacement, System manifestation (concept approved, D-10) | LD-7 detail, sanctuary interior | Director; Design & VFX |
| U-04 | Nexus arrival point and the one-way transfer contract (per character, failure recovery) | LD-7 | Director; NEX-001 (D06–D10) |
| U-05 | World source of truth: Blender, Studio or hybrid; terrain authority | LD-2 | Director |
| U-06 | Coordinate and scale contract | LD-3 | Director |
| U-07 | Region partition, collision authoring rules, streaming budget | LD-4 | Director; Main Development |

## 3. Non-blocking questions (U-08 to U-25)

Priority key:
- **P1:** needed before GBX-02 sign-off detail or the GBX-03 layout check.
- **P2:** needed before markers and the quest backend.
- **P3:** needed before visual replacement.

| Priority | ID | Question | Workstream |
|---|---|---|---|
| P1 | U-08 | Fracture boundary line (R3 proposes the sanctuary plateau edge) | Director |
| P1 | U-09 | Which approved DOM reference buildings fill each of the 12 structures | Environment & Assets |
| P1 | U-16 | Traversal-time target versus the measured main route (about 96 s at the approved 14 studs/s jog; R2 target 2–3 min) | Director; Main Development |
| P1 | U-23 | Ranged-class spacing in the four combat spaces (untested; two of the three launch classes are ranged) | Design & VFX (COMBAT-001); Main Development |
| P1 | U-25 | Region names and minimap data rules (document absent) | UI Development; Environment & Assets |
| P2 | U-13 | Seren and Aldren relocation under D-11: scripted move or state-specific spawns | Main Development |
| P2 | U-14 | MQ08 "defend against Mosslings": waves or a standard spawn (affects the grove's size) | Design & VFX; Director |
| P2 | U-15 | Enemy pack sizes for the four encounters (balance; no values set here) | Design & VFX (Balance) |
| P2 | U-17 | MQ11 point-of-no-return warning presentation | UI Development |
| P2 | U-19 | SQ02 "market" equals Tavin's stall (implied by D-06): confirm | Director |
| P2 | U-20 | SQ03 controlled crafting interaction scope (full crafting is Phase 4) | Director; Main Development |
| P2 | U-21 | MQ01 breakfast interaction type | Main Development |
| P2 | U-24 | R2 extras with no v1.0 counterpart (waterfall chest, unmarked trail, gate-wall inscription): keep or drop | Director |
| P3 | U-10 | Bell placement in the Lantern Tower for the opening cinematic | Environment & Assets |
| P3 | U-11 | Village tremor cut-away staging (Edda's reaction, Aldren's rescue preparation) | Director; Design & VFX |
| P3 | U-12 | Finn's festival position | Director |
| P3 | U-18 | SQ01 ribbon location; SQ04 toy hiding spot | Environment & Assets |
| P3 | U-22 | Catastrophe lore details beyond D-10 (event wording and dialogue) | Director (narrative) |

## 4. Annotated R3 top-down layout

Kept in the local technical reference and the private review page, not in this public repository, because it carries plan coordinates and dimensions. It overlays the R3 region and village drawings with:
- the zone IDs (LD-4);
- quest order MQ01→MQ12;
- the four encounters;
- decisions made after R3 (D-01, D-02, D-04, D-05, D-07, D-12);
- the three-class proposals (§5);
- MQ12 → Nexus as a placeholder dependency.

## 5. Three-class adaptation (proposal)

The existing spaces are reused without new structures or assets. Nothing here changes a quest's narrative.

| Space | Today (R3) | Proposal | Open dependency |
|---|---|---|---|
| Registration (outpost, MQ03) | Desk, Aether instrument, noticeboard; 7-stud desk aisle | If LD-5 A is approved: class choice at the instrument with three readable focal points (Swordsman, Ranger, Mage) inside the existing interior; desk aisle unchanged | U-01 contract; revised MQ03 text |
| Forge (MQ04) | Six class weapon displays | Three active displays (longsword, bow, staff); three reserved displays kept covered or racked; the player collects the weapon of the chosen class | U-01; starter weapons beyond WPN-001 need their own asset gates |
| Training grounds (MQ05) | 48 × 52 courtyard: dummies, ranged lane, ward circle, agility posts; wildlife pen removed (D-07) | Three active stations: melee dummies (Swordsman), the full-length ranged lane (Ranger), the ward circle (Mage). Agility posts and other stations stay as reserved dressing | Lane and circle sizes checked against COMBAT-001 Rev 2.1 ranges (no values invented) |
| Combat spaces (E1–E4) | Three main glades and one optional, sized in R2 for melee | No enlargement. Validate ranged engagement inside the existing clearings. Where spacing falls short, clear vegetation inside the clearing before any boundary change | U-23; enemy behaviour (CGA-08) |

## 6. Terrain workflow comparison

| Criterion | Blender mesh terrain | Roblox native terrain | Hybrid *(recommended)* |
|---|---|---|---|
| **Performance** | Predictable triangle budgets and automatic mesh LOD. Large areas need many tiles because of the per-mesh triangle cap (verify the current limit at GBX-03). Each tile adds draw and memory cost | The voxel engine is optimized for large ground. The current Chapter 1 terrain is about 2.5 M cells. Memory scales with volume, not visual detail | Native terrain for ground volume; meshes only where detail matters (cliffs, ruins, rocks) |
| **Collision** | Concave meshes need precise decomposition (costly) or separate simplified collision. Seams between tiles can snag | Exact, automatic, no seams. Terrain-aware movement security exists (#38) | Ground collision stays native. Meshes use simplified collision per region (LD-4) |
| **Streaming** | Streams as instances. Region and tile streaming must be designed | Streams natively with instance streaming | Native ground streams natively. Mesh regions stream as models per export unit |
| **Editability** | Full artistic control in Blender. Versioned as `.blend` files (local, not in the public repository). Every change needs re-export and re-import | Editable in Studio or by script. Today it is generated deterministically from a layout table, which can be regraded from data | Shape authored once as a layout table or heightmap shared by Blender (reference) and Studio (generation). Meshes iterate in Blender |
| **Visual quality** | Sharp cliffs, authored silhouettes and baked detail are possible. Water, swimming, grass and material blending have to be rebuilt | Smooth blending, native water and swimming (the optional stream relies on it), grass decoration. 4-stud voxels can't hold sharp edges (the ravine lip error was reported at Batch 01) | Native ground plus mesh cliff caps and ruins fix the sharp-edge weakness while keeping water and grass |
| **Risk to current work** | Discards the L1 terrain and the walk-checks | None | Keeps the L1 terrain; adds a mesh layer progressively |

## 7. Preserving the 55 story markers

1. **Registry first.** With UI Development's agreement, and only after GBX-03 is authorized, one read-only pull of all 55 markers from the R3 planning fixture into a marker registry: stable ID, kind, quest link, zone, position, orientation, ground offset and source revision. Nothing in Studio is changed.
2. **IDs are immutable.** The existing R3 reservation IDs become the permanent stable IDs. They are never derived from model names or positions. A retired marker is marked retired and its ID is never reused. New markers get new IDs.
3. **Blender representation.** Each marker becomes a locked empty in a dedicated marker collection, named by its ID and carrying ID, kind, zone and lighting-state properties. Markers aren't parented to geometry, so moving or replacing a mesh never moves a marker.
4. **Round-trip validation at every checkpoint:**
   - 55/55 present, unique IDs;
   - positions unchanged within tolerance unless a recorded layout change approves a move;
   - every marker on walkable ground (the existing ±2-stud check);
   - zone membership correct.
5. **Export as data, not meshes.** The registry travels to Studio as data. Runtime markers are recreated by ID and tagged, and quest logic (#57) references IDs only.
6. **Change control.** Any marker move or addition needs a change-log entry with the approving decision. Every checkpoint report includes a registry diff.
7. **Provenance.** The R3 planning fixture stays untouched as the historical reference. The registry records the fixture revision it was read from.

## 8. Coordination and stop

- **Studio extraction:** UI Development, which holds the Studio lock, has **no objection in principle**. Its conditions:
  1. read-only Edit-mode Luau only: no instance edits, saves, play mode or publishing;
  2. the user is told before it runs, so it doesn't overlap a UI Development playtest;
  3. if the lock transfers first, the new owner's terms apply.

  No Studio access has taken place. The pull still waits for GBX-03 authorization.
- **Requested from the director:** decisions on LD-1–LD-8 and U-01–U-07; priorities for U-08–U-25.
- **Stop:** no merge, geometry, Blender or Studio changes, exports or GBX-03.
