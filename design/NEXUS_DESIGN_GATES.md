# Nexus design gates NEX-D01 to NEX-D10

**The Last Crossroads (Void Edition).** This document records the ten Nexus design gates and their status. The working record of the environment build is [`NEXUS_NEX-001.md`](NEXUS_NEX-001.md).

| Field | Value |
|---|---|
| Status source | Director assignment NEX-001 (2026-12-03), confirmed in the Stage A Revision 2 director review instructions |
| Gate titles | The "Nexus design tracker" printed on the supplied NEX-D04, NEX-D05 and NEX-D06 concept boards |
| Board content | Only the D04, D05 and D06 boards were supplied. D01–D03 are recorded from the approved development baseline in the NEX-001 assignment. D07–D10 have no supplied content |
| Narrative | Every narrative statement on a board is **subject to lore reconciliation**. This document does not make board narrative canonical |

## Status summary

| Gate | Title (board tracker) | Status | Basis |
|---|---|---|---|
| NEX-D01 | Architectural Identity | **APPROVED**; narrative subject to lore reconciliation | NEX-001 assignment |
| NEX-D02 | Dimensions & Capacity | **APPROVED** | NEX-001 assignment. The 324-stud structural height was accepted in Rev 2 |
| NEX-D03 | Districts & Facilities | **APPROVED**; facility functions deferred | NEX-001 assignment; D04 board shows "NEX-D03: APPROVED" |
| NEX-D04 | Layout & Navigation (the board says "Master Layout & Navigation") | **APPROVED** | NEX-001 assignment; D05 board shows "NEX-D04: APPROVED" |
| NEX-D05 | Axis & Storytelling (the D04 board tracker says "Landmark & Story") | **APPROVED**; narrative subject to lore reconciliation | NEX-001 assignment; D06 board shows "NEX-D05: APPROVED" |
| NEX-D06 | Materials & Atmosphere | **APPROVED** — Director | NEX-001 assignment; Rev 2 instructions |
| NEX-D07 | Performance | **PENDING** | No content supplied |
| NEX-D08 | Release Scope | **PENDING** | No content supplied |
| NEX-D09 | Production Standards | **PENDING** | No content supplied |
| NEX-D10 | Final Design Bible | **PENDING** | No content supplied |

Approval of a gate does not authorize any of the following:
- Roblox export or Studio edits;
- gameplay systems;
- publishing or spending;
- any production stage the director has not opened.

GOV-04 still pauses permanent map production. NEX-001 is a scoped exception covering Blender Stage A only.

---

## NEX-D01: Architectural Identity (APPROVED)

The Nexus is a monumental, inhabited hunter civilization built on ancient Aetherian infrastructure. It is suspended in a dimensional void.

**Ancient Aetherian architecture:**
- monumental dark stone foundations;
- geometric gold inscriptions;
- dimensional machinery;
- suspended remnants;
- violet energy;
- sealed structures.

**Modern hunter architecture:**
- Gothic towers and inhabited buildings;
- guild halls, merchant stalls and workshops;
- warm lanterns and occupied interiors;
- banners, staircases, bridges and gathering spaces.

**Overall rules:**
- The city must feel inhabited and prestigious, not abandoned.
- The surroundings are void only: no mountains, terrain, planetary horizon or terrestrial landscape.

**How Stage A Rev 2 applies it:**
- **Aetherian:** the plaza, Axis, arcades, obelisks, entry arches, bridges, rim towers and terraces, plus the Portal, Class and Arrival sanctuaries.
- **Hunter:** the Merchant, Forge, Training, Party and Guild quarters.

## NEX-D02: Dimensions & Capacity (APPROVED)

| Specification | Value |
|---|---|
| Playable footprint | 800 × 800 studs (supersedes the preliminary 1,200 in earlier concept art) |
| Central plaza | 200 diameter |
| Primary / secondary paths / outer promenade | 36 / 20 / 24 wide |
| District footprint | About 120–160 across |
| District elevation differences | 8–24 |
| Aetherian Axis / crystal / outer ring | 180 tall / 60 / 200 diameter, three independently animated rings |
| Tallest structures | 200–250 |
| Foundation depth | About 100 |
| Total height | About 300 in the assignment. **Director accepted 324 structural** in the Stage A Rev 2 review |
| Decorative void | 4,000 × 4,000 |
| Capacity | 50 players per instance |
| Character | Approved Evernight R15 rig (`EVN-RIG-R15-r2`) |
| Movement | Jog 14 studs/s, sprint 24 studs/s |

## NEX-D03: Districts & Facilities (APPROVED, facility functions deferred)

| Position | District | Board legend (function) |
|---|---|---|
| Centre | Central Plaza and Aetherian Axis | Main hub, social, events |
| N | Portal Sanctuary and Convergence Gate | Regional travel, dungeons, future strata |
| NE | Class Sanctuary | Swordsman, Ranger, Mage |
| E | Merchant District | General goods, consumables, trade |
| SE | Forge District | Crafting, enhancement, upgrades |
| S | Arrival Sanctuary | Story transition, orientation, services |
| SW | Training Grounds | Combat practice, dummies, trials |
| W | Party Hall | Party finder, raids, LFG, social |
| NW | Adventurers' Guild | Quests, progression, rank |

Requirements:
- Every district is represented in the greybox, including facilities whose gameplay is deferred.
- The board's function list does not authorize implementing those systems.

## NEX-D04: Layout & Navigation (APPROVED)

From the D04 board:
- **Dimensions:** 800 diameter; plaza 200.
- **Total height:** about 300 (see D02 for the accepted 324).
- **Paths:** primary 30–40 and secondary 16–24. The approved 36 and 20 fall inside both ranges.
- **Capacity and setting:** 50 players; dimensional void.
- **Layout:** radial nine-district plan, with four cardinal primary routes and the outer ring for circulation and future fast travel.
- **Vertical routes:** stairs, ramps and elevators.
- **Access:** primary access is the Chapter 1 transition (one-way); regional portals; internal fast travel unlocked after initial release; multi-layer vertical navigation.

Stage A Rev 2 implementation:
- Cardinal avenues are 36 wide; diagonal avenues, the inner ring and cross streets are 20; the promenade is 24.
- Every inner stair route has a 22° accessible ramp beside it.
- Eight chasm bridges form a mid-level circuit.
- Arrival has a rear connection to the promenade.

**Gap:** the board lists elevators, which the greybox does not model. Treat them as an open Stage B or integration item.

**Stage A Rev 3 step-free network** (geometry check, not an accessibility certification):
- plaza → every district by the inner ramps;
- all 8 bridges at 21° or less, forming a complete step-free loop;
- the promenade reached step-free through the Merchant, Training and Arrival rear exits.

The Portal, Class, Forge, Party and Guild rear exits are **stairs only**.

## NEX-D05: Axis & Storytelling (APPROVED; narrative subject to lore reconciliation)

**Axis specification (v1.0):**
- about 180 tall, about 60 crystal;
- 3 rotating multi-axis rings, outer ring about 200;
- plaza 200.

**Landmarks on the board:**
- the Convergence Gate (Portal Sanctuary);
- the Founders' Statues;
- the Orrery (world observation);
- the Lower Seal (future expansion).

**Board narrative and expansion hooks** are recorded as headings only; their canonical meaning awaits lore reconciliation:
- Aetherian remnants, dormant systems, a lost civilization's legacy, a living sanctuary;
- Lower Nexus, further strata gateways, research facilities, raid and world-boss access, a later story chapter.

**Axis foundation (Stage A Rev 4 approved baseline, superseding Rev 3):**
- ceremonial platform 110 across;
- four-tier pedestal 85 across and 20 tall, with four 16-wide stairs and an energy well;
- crystal suspended with no support;
- visible violet energy beam as a separate, non-structural VFX object;
- unchanged: height 180, crystal 60, three rings, outer ring 200.

Director approved Revision 4 as final greybox baseline. Camera validation (44 pedestal and 5 gate samples) deferred to Roblox integration.

The NEX-C01 source is not in the repository, and its dimensions are proposed working targets, not an approved gate.

**Director-confirmed placements (Stage A Rev 2):**
- the Founders' Statues at the Arrival road mouth;
- the Orrery in the Class Sanctuary;
- the Lower Seal in the commons belt;
- the Convergence Gate at the Portal avenue terminus, with an improved forecourt and visible bypass lanes.

## NEX-D06: Materials & Atmosphere (APPROVED)

**Director approved.** Stage A uses the proposed palette only for temporary presentation materials. Stage A creates no PBR materials, UVs, bakes or final textures.

| Proposed (board / assignment) | Notes |
|---|---|
| Palette | Void Black `#0B0814`, Aetherian Stone `#2B2E3B`, Carved Slate `#555867` (the board calls it "Slate Gray"), Ancient Gold `#B39452`, Arcane Violet `#7836C9`, Energy Lavender `#D3A6FF`, Lantern Amber `#E8B66D`, Cathedral Ivory `#E6DDD0` |
| Material library | PBR: Aetherian stone, polished stone, gilded metal, forged metal, arcane crystal, stained glass, banner cloth, aged wood |
| Lighting | Key (moon/void), fill, practical (lanterns), emissive (crystals, runes), volumetric, atmospheric |
| Atmosphere states | Standard (default), event (Aether Surge), calm |
| Render and performance targets | "PC as primary, console-ready"; 50+ players at a stable 60 FPS on PC; tiered LOD and district streaming |

**Conflicts to resolve before approval:**
1. **Platform.** "Console-ready" conflicts with the approved PC-first Alpha. Mobile and controller support are deferred until their supported-platform release (`design/CORE_GAMEPLAY_ALPHA.md`).
2. **Performance gate.** The performance figures belong to NEX-D07, which is pending. They are not accepted targets.
3. **Palette naming.** "Carved Slate" and "Slate Gray" are the same colour, `#555867`.

### Director-approved D06 resolution

PC-first; mobile and console optimization deferred. Standard atmosphere required at release; Aether Surge and Calm future only. Retain eight-color palette, shared PBR library plus cathedral ivory, reusable trim sheets and UV layouts. Approximate visual distribution 55% dark stone, 20% secondary surfaces, 10% gold, 10% violet, 5% warm accents (guidance only). Ancient sanctuaries use violet/lavender and gold; hunter districts use warm amber/gold, slate, ivory and wood, with orange forge accents and neutral warm training grounds. Permanent dimensional void, no terrestrial day/night cycle. Prioritize readable stairs, entrances and characters. Roblox-native real-time beam, rings, crystal pulse, inscriptions, portals, floating remnants, underside streams, lantern flicker and sparse particles; Blender establishes geometry and references. Performance budgets deferred to D07; console-ready wording superseded. No Stage B, export, Studio or merge authorization.

## NEX-D07: Performance (PENDING)

No content has been supplied, and no target is accepted. The Stage A optimization notes in `NEXUS_NEX-001.md` §6 are inputs to this gate, not decisions.

## NEX-D08: Release Scope (PENDING)

No content has been supplied. The release scope for the Nexus is not decided. The roadmap item WORLD stays deferred to CGA-12.

## NEX-D09: Production Standards (PENDING)

No content has been supplied. Until it is, Nexus work follows:
- the existing asset standards;
- ENV-09 (pending merge), the scope of the ARC hold;
- the environment-first methodology recorded in `NEXUS_NEX-001.md` §1.

## NEX-D10: Final Design Bible (PENDING)

No content has been supplied.

## Change log

| Date | Change |
|---|---|
| 2026-12-04 | D05 Axis note updated for Stage A Rev 4 (proposal). Gate statuses unchanged |
| 2026-12-04 | Stage A Rev 3 notes added under D04 (step-free network) and D05 (Axis foundation). Gate statuses unchanged |
| 2026-12-03 | Created on the NEX-001 review branch (Stage A Revision 2). Records D01–D05 as approved and D06–D10 as pending. Not merged |
