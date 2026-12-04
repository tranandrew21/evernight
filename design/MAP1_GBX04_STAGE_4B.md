# Map 1 GBX-04 Stage 4B — export-ready gameplay data (summary, r1)

**Status:** r1 **accepted** on 2026-12-04 as the export-ready data baseline (`MAP1_WORLD_SPEC.md` §2f). MAP1-EXPORT-1.0 is approved as the Stage 4C input schema, subject to Studio compatibility and runtime validation. This accepts the data contract, not the correctness of gameplay behaviour or Roblox runtime geometry. The validation below is **implementer-reported data validation**. Stage 4C preflight: [summary](MAP1_GBX04_STAGE_4C_PREFLIGHT.md).
**Authority:** director decision G4R2-D06 (`MAP1_WORLD_SPEC.md` §2e): export-ready marker and hook data preparation, authorized after the Stage 4A corrections and regression checks passed.
**Scope:** data files only. Roblox Studio was not accessed; nothing was imported or placed. Stage 4C needs separate director authorization and coordination with the current Studio lock owner. No Nexus change, quest logic, production asset export or GBX-05 work.
**Baseline:** the accepted Stage 4A baseline (r3), read from its read-only checkpoint. The Blender master was not changed for 4B.
**Privacy:** coordinates, the world origin value, internal asset IDs and local paths are kept local, as are the data files and the full report. This page summarizes them.

## Outputs (local), schema MAP1-EXPORT-1.0

| Data set | Records |
|---|---|
| Story markers | 55 (same IDs and order as registry v1), with original position, correction history and the correction-log entries |
| NPC reservations | 9 NPCs (Seren as one NPC with two appearances) plus the noticeboard as an interactable object |
| Quest hooks | 55, one per marker; each is attached to its marker and carries only sourced data |
| Encounter reservations | E1–E4: spawn zone, territory, detection envelope and ranged clearance as 2D reservations; safe respawn where it can be derived |
| Export-unit index | 13 export units; every exported ID is listed under exactly one unit |
| Manifest | Schema, transform contract, conventions, counts, gaps, validation register and SHA-256 of every input and output |

**Per record:** immutable ID (also the instance name), record class, export unit, region, quest references, Roblox local and world positions, a 12-number world CFrame, a look vector, size where a volume exists, Roblox-safe attributes, and the list of deliberately null fields with their gap references.

**Conventions:**
- The coordinate-transform contract MAP1-XFORM-1.0 is applied unchanged. World positions = local positions + the world origin offset. **The origin is provisional and must be re-confirmed at Stage 4C.**
- Rotation is yaw only.
- Encounter reservations are 2D; their vertical extents are a Stage 4C decision.
- Attributes never hold nil. Null gameplay values are listed explicitly instead.

## Validation (data only, implementer-reported) — 52 checks, all pass

| Group | Result |
|---|---|
| Coordinate transforms | Local ↔ world, CFrame position, orthonormal rotation (det +1), look vector = yaw, local → Blender = registry, contract round trips. Maximum rotation error below 1e-6 |
| Origin handling | One uniform offset across every placed record, equal to the transform contract and the terrain data; flagged for re-confirmation at 4C |
| Region ownership | Export unit consistent with region; every position and encounter-volume centre inside its owning region; interior units only inside building shells |
| Identity | 138 globally unique IDs, none colliding with the 32 construction reservations; Roblox-safe names |
| Preservation | 55 marker IDs equal v1 in order; 32 construction reservations; correction history and all 15 correction-log entries carried, final entry equal to the exported position; source checkpoint hashes match |
| References | Hooks ↔ markers one-to-one; NPC anchors and quest references resolve; the E3 Ranger engagement area lies inside the spawn zone |
| Null-valued dependencies | 262 deliberately null fields, each mapped to a gap (GAP-01–GAP-16) or a recorded decision. No unsourced gameplay value: the 22 numeric or reference values present each have a recorded source (for example the GDB gather count and the Combat Design Bible Thornwolf values) |
| Attributes | Names and value types valid for Roblox attributes |
| Determinism | Two builds are byte-identical and match the manifest hashes |

A fault-injection self-test (an invented interaction distance, a position error, a duplicate ID, a wrong region and an invalid attribute name) was caught in every case.

## Not invented (null, with gap references)

Encounter counts, slots and compositions; Mossling statistics; the E4 enemy; safe-respawn rules; every interaction distance; reveal radii; gather respawn; loot, stock and rewards; chest repeat loot; NPC schedules, dialogue and behaviour; quest logic; MQ12 mechanics; side-quest prerequisites.

## Not claimed

No Roblox collision, streaming, camera, lighting or performance validation. No Studio import, quest implementation or production export.

## Carried to Stage 4C or GBX-05

- Re-confirm the world origin against the live place (4C, with the Studio lock owner).
- Vertical extents of encounter reservations, import containers and tooling, and the deferred training-target terrain edit (4C).
- Validation register VR-4A-01 to VR-4A-06 (see `MAP1_GBX04_STAGE_4A.md`).
- Gaps GAP-01 to GAP-16.

## Decisions requested

1. Accept Stage 4B r1, or request revisions.
2. Confirm the export schema and conventions as the Stage 4C input.
3. Authorize Stage 4C separately, when appropriate, with Studio lock coordination.
