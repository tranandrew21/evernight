# Map 1 GBX-03 Stage A Revision 1: master world greybox (summary)

**Status:** submitted for director review, 2026-12-03. Not accepted.
**Scope:** the Chapter 1 master Blender greybox authorized by the director's GBX-02 approval (`MAP1_WORLD_SPEC.md`). Blender only.
**Not done (stop conditions):** no Studio change, no Roblox import or export, no final textures, vegetation assets or lighting, no quest mechanics, no Nexus transfer, no GBX-04.

Coordinates, internal place and asset IDs, local paths and the full technical report are kept local. This page summarizes them.

## Technical preflight

The existing Studio world data was extracted read-only, coordinated with the Studio lock owner at the time:
- the terrain generator and its tables (routes, plots, arenas, stream, pools);
- the ruin architecture assemblies;
- the 55 story reservations and 32 construction reservations;
- the R3 planning fixture, which stays preserved as a historical reference.

Nothing in the live world was modified. The Blender data was ported from the extracted sources, not reconstructed from screenshots. Checks:
- the terrain port matches the generator on 199,997 of 200,000 columns, within float32 precision;
- the architecture port matches Studio within 0.004 stud, with identical module counts.

## What was built

| Area | Content | Provenance |
|---|---|---|
| Terrain reference | One reference mesh per region, a water reference and the scenery ring, following a versioned terrain-data contract (LD-2 C: native terrain stays the runtime ground) | Inherited, Studio generator |
| Lumen's Rest | 12 structures as enterable shells on the existing plots, the Lantern Tower massing, removable roofs | New greybox on inherited plots and R3 sizes |
| MQ03 (U-01 B) | Registration desk and NPC position (R3), plus a new Aether assessment placeholder, interaction area and camera clearance volume | R3 + new |
| MQ04 (LD-6 A) | Six starter displays: Swordsman, Ranger and Mage active; Guardian, Assassin and Cleric inactive | R3 |
| MQ05 (LD-6 A) | Six training station pads on the existing reservations: three active, three reserved | Inherited + new |
| Whisperwood | Routes, clearings E1–E4, Great Oak placeholder massing, ruins, temporary crossings, procedural vegetation placeholders | Inherited + placeholder |
| Forgotten Sanctuary | Full static ruin assembly, crisis arena volume, emergency passage and departure terrace (LD-7 A, U-03 A) | Inherited + new |
| Markers (LD-8 A) | All 55 story reservation IDs preserved unchanged, not parented, in a versioned marker registry; construction reservations; R3 positions archived | Inherited |
| Nexus departure (U-04 A) | A reserved departure point, contract only. The Nexus arrival is a placeholder pending director and Nexus Development | New |

Every object is tagged by region, provenance (inherited Studio, inherited R3 fixture, new greybox, placeholder or assumption), source and revision. Collections follow LD-4 A: ten playable regions plus the scenery ring, collision proxies, cinematic reservations, export preparation definitions (nothing exported) and archived references.

## Validation (Blender inspection only)

| Check | Result |
|---|---|
| Scale | 1 BU = 1 stud; R15 rig for reference |
| Doorways | All pass at the R15 root width; the cottage doors leave no margin for full R15 bounds |
| Bedroom wing (D-01) | Meets 18 × 22 interior with 14 clear height |
| Stairs (ARC-007) | Continuous at the Watchpost and the Sanctuary grand stair |
| Slopes | Main routes ≤ 35°; three optional stepping-stone samples are steeper, by design |
| Cameras | No reserved camera inside geometry; clearance volumes clear |
| Collision proxies | Every solid visual object has a proxy |
| Markers | 53 of 54 unmoved markers seated at the expected ground offset; two need GBX-04 decisions |
| Duplicates / intersections | None between structures |

**Traversal estimates** (pathfinding over the terrain contract, not runtime measurements):
- main quest about 1,950 studs: about 140 s jogging, about 80 s sprinting;
- forest plus Sanctuary about 100 s jogging.

Per the directive, no enlargement is proposed to meet the historical 2–3 minute target.

**Combat spaces.** Values: COMBAT-001 Thornwolf detection and territory, and the new provisional ranged baselines in the Combat Design Bible.
- E1–E3 fit Ranger and Mage basic reach.
- The optional E4 clearing is tight (open span about 43 studs).
- No boundary change is proposed. If needed, vegetation is cleared first.

Roblox collision, streaming, camera and performance behaviour is **not** claimed. That belongs to GBX-05.

## Decisions requested

1. Approve the proposed region boundaries (derived from the generator zones; none existed before).
2. Training courtyard: the existing station reservations conflict with the R3 ranged-lane props. Recommendation: the stations govern, and the lane is re-laid at GBX-04.
3. Cottage door width: keep the R3 width in the greybox and widen it when domestic assets are assigned.
4. Re-seat two markers at GBX-04: the hidden chest (cliff-edge seating) and one merchant interaction point (inside the counter).
5. Assign lighting states to 18 village markers not named by the lighting definition.
6. Approve the MQ03 Aether assessment placeholder positions as greybox reservations.
7. Accept the tight optional E4 clearing, or widen it by clearing vegetation.
8. Designate the new Map 1 master Blender project; no Map 1 Blender file existed before.

## Outstanding

- Vegetation is procedural placeholder, not the R3 tree layout. Extracting that layout needs coordination with the current Studio lock owner.
- The Nexus arrival ID is a placeholder, pending the director and Nexus Development.
- Indoor markers need floor seating at GBX-04.
- The water surface height is unverified until GBX-05.
- Assumptions: the outpost door opening, and Thornwolf territory centred on the clearing.
- Pending contracts: MQ03 detailed quest contract (Main Development); MQ12 mechanics.
