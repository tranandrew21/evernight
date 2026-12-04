# Map 1 GBX-04 gameplay-marker integration plan (summary)

**Status:** plan reviewed by the director 2026-12-03. G4-D01–D07 were decided (`MAP1_WORLD_SPEC.md` §2c), and Stage 4A was authorized for Blender and data only. Stage 4A was **accepted** as the functional Blender and gameplay-marker data baseline (r3, spec §2e; [summary](MAP1_GBX04_STAGE_4A.md)). **Stage 4B r1** was accepted on 2026-12-04 as the export-ready data baseline ([summary](MAP1_GBX04_STAGE_4B.md)). **Stage 4C preflight** is submitted for review ([summary](MAP1_GBX04_STAGE_4C_PREFLIGHT.md)); 4C execution is not authorized.
**Baseline:** GBX-03 Stage A r2, accepted as the functional Blender greybox baseline (`MAP1_WORLD_SPEC.md` §2b).
**Privacy:** coordinates, internal asset IDs, local paths and the full plan are kept local. This page summarizes them.

## Workstreams

| WS | Workstream | Output |
|---|---|---|
| WS-1 | Marker corrections | Marker registry v2 with immutable IDs and a correction log |
| WS-2 | Region metadata | Region, export unit, lighting rule and availability window on every marker and reservation |
| WS-3 | NPC placements | NPC placement reservations (position, facing, footprint, approach area); no behaviour |
| WS-4 | Quest hooks | A data schema per marker type; no quest logic |
| WS-5 | Encounter reservations | Spawn slots, chase boundary, detection and ranged-clearance volumes for the four forest arenas |

## Rules

- **The 55 story marker IDs are immutable:** none is renamed, deleted or re-typed. New objects use new namespaces for NPCs, encounters and hooks.
- **Every correction records** its original position, source revision, reason and approval. Registry v1 stays frozen as a checkpoint.
- **No invented values.** Unsourced radii, counts and timings are left empty and listed as gaps.
- **Lighting and availability follow GBX3-A3:**
  - main quest follows the scripted progression;
  - side content and discoveries are available in ordinary pre-departure states, subject to existing prerequisites, until the point of no return (MQ11).
- **Blender and data first.** Any Studio stage needs separate authorization and coordination with the Studio lock owner.

## WS-1 Marker corrections

- **Hidden chest:** re-seat to the nearest walkable cliff-top surface, within a small bounded move, keeping it outside the optional clearing's engagement area.
- **Merchant interaction point:** move from inside the counter to the customer side, facing the counter. The stall layout is unchanged.
- **Indoor markers** in the inn, bedroom wing, outpost, smithy and merchant stall are seated on the interior floor, not the terrain. Each is checked for an R15 collision fit, with the smallest move if blocked.
- **Rescue beacon** (already moved to the watchpost platform): validate it against the platform deck. No change.
- **Training lane:** level the far-target seat and assign the lane to the village export unit.

## WS-2 Region metadata

Fields:
- region (provisional GBX-03 regions);
- export unit (LD-4 A, with village interiors as sub-units);
- lighting rule (scheduled state for the main quest, pre-departure inheritance for side content and discoveries);
- availability window;
- a streaming hint, left empty until GBX-05.

## WS-3 NPC placements

**Existing NPC marks are kept:** the outpost (Seren), the forge (Garrick) and the training courtyard instructor.

**Proposed reservations** for director approval, not final positions:
- Mara Bellwyn (inn, MQ01);
- Edda Wren (square, MQ02, SQ01);
- Seren (outpost and gate, MQ03, MQ06, SQ05);
- Garrick Holt (forge, MQ04, SQ03);
- Aldren Vale (courtyard, MQ05; confirm whether he is the existing instructor mark);
- Tavin Reed (merchant stall, SQ02);
- Finn (SQ04);
- Rowan (watchpost area, MQ09);
- the noticeboard (SQ05).

**Each reservation stores:**
- the R15 collision footprint (EVN-RIG-R15-r1);
- an approach area at least the armoured envelope;
- a camera note.

Schedules and dialogue are not included.

## WS-4 Quest hooks (data only)

| Marker type | Hook |
|---|---|
| Quest step | Interact (approach area, facing, prerequisites, lighting rule) |
| Pickup | Collect (item reference empty until the item list exists) |
| Gather | Gather group (GDB count; respawn empty: gap) |
| Hidden discovery | Discover (reveal radius empty: gap) |
| Merchant | Shop (stock reference empty) |
| Chest | Loot (loot reference; repeat rule empty: gap) |
| Sanctuary mechanisms | Ordered activation, Flame → Reflection → Void (GDB); no puzzle logic |
| Point of no return | Confirm; closes side-content availability |
| MQ12 | Links the existing emergency passage, hazard, echo and fracture reservations **as reservations only**; no Remembrance, Erasure, Displacement or System mechanics |

The 32 construction reservations are referenced, not moved.

## WS-5 Encounter reservations

| Arena | Quest | Enemy | Sourced values |
|---|---|---|---|
| E1 (lower woods) | MQ07 | Thornwolf | Detection 25, territory 60 (COMBAT-001) |
| E2 (Mossling grove) | MQ08 | Mossling | **None:** no Mossling values exist |
| E3 (upper woods) | MQ09 | Thornwolf | Detection 25, territory 60 |
| E4 (optional clearing) | SQ05 | Not specified | Enemy type is a gap |

**Reservations per arena:**
- fixed spawn slots, with the count left empty until the composition is approved;
- a chase boundary, using the territory value where sourced;
- detection reach checked against the approach paths;
- ranged clearance against the provisional basic reaches (Combat Design Bible);
- a safe-respawn point on the route, with the distance empty.

**Checks:**
- territories do not overlap each other, the village or the Sanctuary;
- quest markers lie outside the spawn slots.

## Gaps

- Mossling values, encounter composition, and the E4 enemy type.
- The discovery reveal radius, gather respawn and chest repeat rule.
- Item, loot and stock references.
- Final NPC positions.
- The MQ03 quest contract, and the Mage focus targets at MQ05.
- MQ12 mechanics and the Nexus arrival contract.

## Stages

| Stage | Scope | Gate |
|---|---|---|
| 4A | Blender (Map 1 master) and registry data | Director authorization of GBX-04 implementation |
| 4B | Export-ready marker and hook data | Stage 4A accepted |
| 4C | Studio placement | Separate authorization **and** Studio lock coordination; not requested here |

Validation stays Blender-side:
- registry regression;
- seating and R15 fit;
- the armoured sweep;
- the encounter overlap and detection reports;
- complete lighting and availability rules;
- new NPC, hook and encounter overlays.

Roblox collision, streaming, camera and performance are not claimed (GBX-05).

## Decisions requested

| ID | Decision | Recommendation |
|---|---|---|
| G4-D01 | Authorize GBX-04 Stage 4A (Blender and data) | Approve |
| G4-D02 | Chest and merchant correction rules | Approve |
| G4-D03 | Indoor floor-seating method | Approve |
| G4-D04 | Proposed NPC reservations, including the instructor's identity | Approve as reservations |
| G4-D05 | Encounter reservations with empty counts; Thornwolf territory centred on the arena | Approve; request Mossling and composition data |
| G4-D06 | Side-content and discovery availability table, including the chest | Confirm |
| G4-D07 | Training-lane export ownership and far-target seat levelling | Approve |
