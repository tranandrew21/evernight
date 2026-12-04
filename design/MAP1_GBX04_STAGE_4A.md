# Map 1 GBX-04 Stage 4A — gameplay-marker integration (summary, r1–r3)

**Status:**
- **r1** was conditionally accepted as a Blender/data baseline on 2026-12-03.
- **r2** (targeted) was reviewed on 2026-12-03 (G4R2-D01–D06).
- **Stage 4A is accepted** as the functional Blender and gameplay-marker data baseline (**r3**, 2026-12-03), with the r2-review corrections implemented and regression checks passed ([r3 section](#revision-3-accepted-baseline-2026-12-03)).
- Stage 4B (export-ready data) was accepted on 2026-12-04 ([summary](MAP1_GBX04_STAGE_4B.md)). Stage 4C preflight is submitted for review ([summary](MAP1_GBX04_STAGE_4C_PREFLIGHT.md)); 4C execution is not authorized.
**Scope (G4-D01):** Blender master and registry data only. No Studio or Nexus change, quest logic, production asset export, terrain edit or final environment production.
**Baseline:** GBX-03 Stage A r2 (accepted functional greybox baseline). The r2 Blender project and marker registry v1 are preserved unchanged as read-only checkpoints.
**Privacy:** coordinates, the world origin offset, internal asset IDs and local paths are kept local, as are the full report, data files, renders and overlays. This page summarizes them.

## Director decisions implemented (G4-D01–D07)

| ID | Decision | Implementation |
|---|---|---|
| G4-D01 | Stage 4A, Blender and data only | Done in the Map 1 Blender master and data files; Studio and Nexus untouched |
| G4-D02 | Bounded hidden-chest and merchant-interaction corrections | Chest moved 3.5 studs to the nearest walkable ground. The merchant interaction point moved 3.1 studs. IDs are immutable and both moves are logged |
| G4-D03 | Indoor floor seating on the approved floor reference | 11 indoor markers re-seated on the floor slab. Four needed a minimal horizontal move (0.9–5.1 studs), each to a position where the armoured R15 envelope fits |
| G4-D04 | NPC reservations (conditional) | 9 NPC reservations plus the noticeboard as an interactable object. The MQ05 Instructor mark = Aldren Vale, kept exactly. Seren has two state-specific appearances of one NPC. Schedules, dialogue and behaviour are null |
| G4-D05 | Placeholder encounter reservations | Thornwolf detection 25 / territory 60 (Combat Design Bible). Territory placement was checked against approach routes, overlaps and chokepoints. Mossling stats, the E4 enemy and every composition stay null |
| G4-D06 | Availability rules | Side content's physical access closes at MQ11b. Nothing is permanently deleted or forfeited, and there is no new time limit. The chest follows Map 1 accessibility; its repeat-loot behaviour is unresolved |
| G4-D07 | Lane export ownership and target levelling | The training lane belongs to the village export unit. The distant target's seat area is levelled as a greybox pad; the native terrain edit is deferred to 4C |

## Outputs (local)

- **Marker registry v2.** 55 markers with the same IDs and order as v1. Every marker carries its original position, revision, region, export unit, lighting rule and availability.
- **Correction log.** 13 entries (C4A-01 to C4A-13), each with its authority, reason and checks.
- **Construction metadata.** All 32 construction reservations preserved, with region, export unit, lighting and availability added.
- **NPC reservations, quest-hook records and encounter reservations.** Hooks carry no logic, and every interaction distance is null.
- **Coordinate-transform contract MAP1-XFORM-1.0.** Defines the Roblox local, Blender and Roblox world frames, with position, size, yaw and facing conversions. 8 round-trip tests pass; the Blender round-trip error is about 3e-6 studs. The world origin offset must be re-confirmed at 4C.
- **Evidence.** NPC/quest-hook and encounter overlays, 11 Workbench renders, a scene regression against the r2 checkpoint, and data and geometry validation reports.

## Validation results (Blender and data only)

| Check | Result |
|---|---|
| Registry regression | Pass. Same 55 IDs; 13 moves = 13 log entries; v1 unchanged |
| Construction reservations | 32 preserved; geometry identical to r2 |
| Scene regression against the r2 checkpoint | Pass. Nothing removed. Changes are only the 13 logged markers and the re-seated distant target (G4-D07) |
| R15 collision and armoured approach | All markers pass except SQ02b, which is outdoor and was not authorized for correction (DR-16). Indoor head clearance ≥ 6.2 |
| NPC footprints | All clear of solids; all reachable |
| Quest traversal | All steps reachable. Route +4.7 studs compared with r2. The map was not enlarged |
| Required nulls | All present (Mossling, E4, compositions, respawn rule, chest repeat loot, interaction distances, schedules, MQ12 mechanics) |

**Ranged clearance** was checked against the provisional basic-attack reach: Ranger 60, Mage 45, Cleric 35.
- E1 and E4 fit all three classes.
- E2 does not fit the Ranger reach.
- E3 does not fit the Ranger or Mage reach, because the Forgotten Watchpost ruin occupies its clearing. This corrects the GBX-03 r2 statement that E1–E3 fit the Ranger and Mage reach.

## Findings for director review

| ID | Finding |
|---|---|
| DR-14 | The MQ04 counter/display gap is narrower than the R15 collision width. The step is seated at the counter end, and the armoured envelope fits there |
| DR-15 | The merchant counter/wagon gap is too narrow for an NPC. Tavin is reserved at the counter end |
| DR-16 | The SQ02b side-quest step touches a training-display fixture. The step was not authorized for correction; a bounded move is requested |
| DR-17 | Aldren's inherited mark lies inside the MQ05 evaluation-ring reservation. It is retained per G4-D04 |
| DR-18 | The E3 watchpost ruin reduces the solid-free clearing, so only the Cleric reach fits |

**Notices:**
- Leash boundaries cross optional routes at three flagged chokepoints: one at E1, two at E3.
- Some of E1's spawn zone lies within detection reach of MQ06 steps, so 81% of the zone is eligible for spawn slots.
- Outdoor seat deviations are reported but were not corrected.

## Gaps (values not invented)

GAP-01 to GAP-16:
- Mossling stats
- Encounter composition
- The E4 enemy
- Discovery reveal radius
- Gather respawn
- Chest repeat loot
- Loot and stock
- Interaction distances
- The MQ03 contract
- The MQ05 Mage focus target
- MQ12 mechanics
- The Nexus arrival contract
- The safe-respawn rule
- Spawn slots
- NPC schedules
- Side-quest prerequisites (referenced from the GDB)

## Not claimed

No Roblox collision, streaming, camera, lighting or performance validation has been done; that belongs to GBX-05. There has been no Studio import, quest implementation or production export.

## Decisions requested

1. Accept Stage 4A r1, or request revisions.
2. DR-16: authorize a bounded SQ02b correction.
3. DR-18: choose how to resolve E3.
4. DR-14, DR-15, DR-17: accept as recorded, or schedule for 4C.
5. Supply the encounter values before 4B.
6. Authorize Stage 4B.

---

## Revision 2 (targeted, 2026-12-03)

### Director decisions on r1 (G4R1-D01–D06)

| ID | Decision |
|---|---|
| G4R1-D01 | DR-16: minimal correction of SQ02b within 6 studs, to a walkable position that supports the full armoured R15 approach envelope. The Ranger training display is not moved. The move is logged, the original position kept, and the tests rerun |
| G4R1-D02 | DR-18: the approved Forgotten Watchpost is preserved. Nearby E3 locations are surveyed for Swordsman, Ranger and Mage without compromising MQ09, preferring to move the reservation over altering the ruin. No relocation before director review |
| G4R1-D03 | CHEST1's cliff-foot seat is provisional. Compare it with an accessible upper-cliff location and other options; no new position is finalized |
| G4R1-D04 | DR-14, DR-15 and DR-17 are retained as provisional placements pending gameplay implementation or runtime checks |
| G4R1-D05 | E2 ranged clearance and the E1/E3 chase-boundary chokepoints are carried into the validation register |
| G4R1-D06 | No invented Mossling statistics, composition, E4 identity or other balance values |

### SQ02b correction (DR-16, closed)

- SQ02b moved **2.49 studs** (correction C4A-14). It is now walkable and clear of every fixture and wall, and the armoured envelope fits over a continuous ±10° approach window.
- A 1.47-stud point fitted only one exact yaw and was rejected.
- The display is unchanged. The r1 correction IDs C4A-01 to C4A-13 are unchanged.
- Regression passes:
  - the registry (55 IDs; 14 logged moves);
  - collision and armoured checks (no failures in 2D or in Blender);
  - SQ02, SQ03 and SQ05 reachability (SQ02 path lengths unchanged);
  - main-quest traversal (unchanged);
  - the scene diff against the r1 checkpoint (only SQ02b and its approach envelope changed).

### E3 combat-area survey (DR-18) — proposal, not implemented

**Method:**
- The engagement disc is walkable, in-region and solid-free at character height, with eye-height sightlines past terrain and the ruin.
- Classes are measured against the provisional basic reach.
- The sourced Thornwolf territory and detection values are used.
- MQ09 continuity follows the GDB order: clear wolves, stabilise Rowan, rescue signal, entrance.
- The survey also checks safe approach and respawn, chase-boundary chokepoints, and required marker, region or terrain changes.
- 901 nearby centres were assessed.

**Findings:**
- The current reservation's engagement disc is **50** studs, limited by the ruin edge. Mage and Cleric fit; Ranger does not.
  - This refines r1, which measured from a point closer to the ruin.
- No nearby site reaches the Ranger reach under the current **placeholder canopy**.
- Ranger clearance therefore needs the same placeholder-canopy thinning already used for E4 in GBX-03 r2. Vegetation appearance remains deferred to environment production.

**Recommendation.** Move the E3 reservation about 6 studs away from the ruin, within the inherited clearing:
- Mage fits without thinning, and Ranger fits after thinning three placeholder canopy masses.
- The watchpost, terrain, paths, regions and markers stay unchanged.
- Rowan and the MQ09 steps stay inside the wolves' territory, in GDB order. The quest path grows by about 17 studs.
- The chokepoint count is unchanged at two.

**Alternative.** A site about 73 studs east separates the fight from Rowan and has one chokepoint.

### CHEST1 placement comparison — not finalized

| Option | Change from the v1 seat | Notes |
|---|---|---|
| 1. Current cliff foot (provisional) | 3.5 horizontal, 19.5 down | Accessible, but visible from many route points |
| 2a. Nearest upper ledge | about 29 horizontal, 30 up | Walkable but isolated; no access today |
| 2b. Nearest reachable upper point (Ravine crossings region) | about 30 horizontal, same height | Region changes |
| 2c. Nearest reachable upper point (same region) | about 41 horizontal, 10 up | Path from the village matches the current one; hidden from every route sightline |
| 3. Keep the v1 seat on an authored ledge | none | Needs new greybox geometry and an access path at a later authorized stage |

Registry v2 keeps option 1 until the director chooses.

### Defect and validation registers

| Item | Status |
|---|---|
| DR-14, DR-15, DR-17 | Provisional |
| DR-16 | Closed |
| DR-18 | Survey submitted |
| DR-19 (new) | The CHEST1 provisional seat loses the intended elevated discovery; options submitted |

The validation register adds:
- VR-4A-01: E2 ranged clearance;
- VR-4A-02 and VR-4A-03: the E1 and E3 chase-boundary chokepoints;
- VR-4A-04: the provisional placements.

All four gate to GBX-05 or encounter and quest implementation.

### Preservation

- All 55 marker IDs and 32 construction reservations are preserved.
- The GBX-03 r2, registry v1 and Stage 4A r1 checkpoints are kept read-only and hash-verified.
- The master holds no E3 or chest proposal objects.

### Decisions requested (r2)

1. Accept C4A-14.
2. Choose the E3 placement.
3. Choose the CHEST1 option.
4. Confirm the validation register.
5. Final Stage 4A acceptance and Stage 4B authorization.

---

## Revision 3 (accepted baseline, 2026-12-03)

### Director decisions on r2 (G4R2-D01–D06)

| ID | Decision | Result |
|---|---|---|
| G4R2-D01 | Accept the SQ02b correction C4A-14 | DR-16 closed |
| G4R2-D02 | E3 option B: move the encounter reservation 6.3 studs from the Forgotten Watchpost and thin the three identified placeholder canopy masses. Preserve the ruin, terrain, paths, quest markers and region boundaries. Validate Ranger and Mage clearance, MQ09 order and chase-boundary chokepoints | Implemented; DR-18 resolved |
| G4R2-D03 | CHEST1 option 2c, the hidden upper ledge in the Hidden Stream region, with an explicit exception to the 6-stud correction threshold. Original and provisional positions are kept in the correction history. Route and climb to be confirmed with approved movement | Implemented as C4A-15; DR-19 resolved; movement condition recorded (VR-4A-05) |
| G4R2-D04 | Retain VR-4A-01 to VR-4A-04 | Retained; VR-4A-03 re-derived for option B; VR-4A-05 and VR-4A-06 added |
| G4R2-D05 | Accept the functional Blender and gameplay-marker data baseline, subject to the corrections and regression checks | Checks pass; accepted baseline checkpointed read-only |
| G4R2-D06 | Authorize Stage 4B data preparation after those checks pass | Stage 4B r1 submitted ([summary](MAP1_GBX04_STAGE_4B.md)) |

### E3 (option B)

- The reservation moved 6.3 studs within the inherited clearing. Three placeholder canopy masses were removed from the master and archived as reference ghosts; vegetation appearance stays deferred to environment production.
- The watchpost ruin, terrain, paths, markers and regions are unchanged; no marker lies inside the spawn zone.
- **Exact clearance check:** the solid-free diameter at the reservation centre is about 59 studs, so the Mage reach (45) fits. A Ranger engagement area of about 61 studs exists 1 stud from the centre, inside the spawn zone, so the Ranger reach (60) fits.
  - **Correction of r2:** the r2 survey's figure of 62 came from a coarser grid and was slightly optimistic at the exact centre. The exact check supersedes it (VR-4A-06).
- MQ09 keeps GDB order (clear wolves, stabilise Rowan, rescue signal, entrance); every step is reachable, and Rowan and the MQ09 steps stay inside the territory.
- Chase-boundary chokepoints: still two.

### CHEST1 (option 2c)

- Correction C4A-15 moves CHEST1 about 41 studs horizontally from its v1 seat to the hidden upper ledge, under the director's explicit threshold exception. The earlier provisional cliff-foot correction (C4A-01) is kept in the log and marked superseded.
- **Route:** a walking route reaches the ledge with about 37 studs of elevation change and no jump. Its steepest sampled grade (about 34°) stays within the Map 1 greybox walkability limit of 35°.
- **No approved movement baseline** (jump, step, slope or walk speed) exists in the canonical documents. The route is therefore confirmed for walking under the greybox limit only; runtime confirmation with approved movement is VR-4A-05 (GBX-05).

### Regression (r3)

| Check | Result |
|---|---|
| Registry | Pass. 55 IDs in v1 order; 14 moved markers, 15 log entries (one superseded); r1 correction IDs unchanged |
| Collision, armoured approach, NPC footprints | No failures |
| Quest traversal | All steps reachable |
| Scene regression against the r2 checkpoint | Pass. Changes only CHEST1 and its hook, the E3 reservation objects, the thinned canopy object and an E1 territory display fix; additions only the archived canopy references |
| Scene regression against GBX-03 r2 | Pass |

**Display fix:** territory overlays were drawn at the spawn centre in r1 and r2. They now use the territory centre. The data was always correct.

### Registers

| Item | Status |
|---|---|
| DR-14, DR-15, DR-17 | Provisional |
| DR-16, DR-18, DR-19 | Closed / resolved |
| VR-4A-01 | E2 ranged clearance — open |
| VR-4A-02, VR-4A-03 | E1 (one) and E3 (two) chase-boundary chokepoints — open |
| VR-4A-04 | Provisional placements — provisional |
| VR-4A-05 | CHEST1 walking route under the greybox limit; no movement baseline — open (GBX-05) |
| VR-4A-06 | E3 Ranger engagement area 1 stud off the reservation centre — open (GBX-05) |

### Preservation

All 55 story marker IDs, 32 construction reservations, correction logs, source checkpoints and the coordinate conventions are preserved. The GBX-03 r2, registry v1 and Stage 4A r1, r2 and r3 (accepted) checkpoints are read-only and hash-verified.
