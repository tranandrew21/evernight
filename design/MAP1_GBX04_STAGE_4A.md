# Map 1 GBX-04 Stage 4A — gameplay-marker integration, Revision 1 (summary)

**Status:** Stage 4A r1 submitted for director review, 2026-12-03. **Not accepted.** Stages 4B and 4C have not started.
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
