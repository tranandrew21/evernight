# Nexus Design Bible — NEX-D10 review candidate

Status: D01–D09 approved; D10 Director-approved as reconciled. Stage A r4 approved. No Stage B, merge, export, Studio, gameplay, spending or publishing authorization. GOV-04 remains active.

## Source precedence and audit coverage
Director approvals in PR #108 and [gate register](NEXUS_DESIGN_GATES.md); [environment record](NEXUS_NEX-001.md); [tutorial decisions](TUTORIAL_AND_SYSTEM.md) R3; [Alpha roadmap](CORE_GAMEPLAY_ALPHA.md); [gameplay systems](CORE_GAMEPLAY_SYSTEMS.md); shared roadmap JSON. Canonical sources subsequently retrieved: docs/game-design-bible/GAME_DESIGN_BIBLE.md, docs/shared-context/DOCUMENT_INDEX.md, DEVELOPMENT_STANDARDS.md and ACTIVE_DEVELOPMENT_LOCK.md, memory/PROJECT_CONTEXT.md, and index.html storyline and asset catalog. Source precedence: Director decisions, canonical documents, Command Center content, proposals, local mirrors. Local artwork and detailed local asset records remain unverified.

## Narrative and gameplay boundaries
Lumen's Rest and Whisperwood remain private solo Chapter One tutorial, 35–45 minutes main path. R3 Sanctuary Fracture is localized; village survives. Remembrance, Erasure and Displacement lead to hidden System manifestation and direct one-way Nexus transfer, persistent per character. No automatic power advantage, advanced awakening or boss at fracture. CH01-MQ12 The Unwritten has recorded objectives (Remembrance, Erasure, Displacement, emergency passage, confirm Nexus arrival) and core dialogue in index.html; detailed implementation remains unresolved. MQ03 confirms existing class and MQ04 grants class weapon; preserve approved quest-based acquisition and resolve exact acquisition timing in gameplay design, not Nexus architecture. Arrival Sanctuary handles post-transfer orientation, not a replacement tutorial. Class acquisition remains quest-based; classless creation; Swordsman/Ranger/Mage initial release, Guardian/Assassin/Cleric deferred. No new quest IDs, NPC dialogue, lore or class mechanics authorized. Guild, portal, merchant and forge facilities are architectural reservations; activation follows approved gameplay batches. Advanced crafting/enhancement/set bonuses/mastery later phase; trading/auction Phase 11. Party functionality subject to readiness. Server-authoritative atomic replay-safe transactions and quest objectives, persistence and security mandatory. No ordinary return to tutorial. Internal fast travel post-release. Axis, Founders, Orrery, Lower Seal names and locations are visual design; their narrative meaning remains subject to canonical lore.

## Consolidated approved environment specification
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

The original NEX-C01 source could not be recovered. The director approved a replacement concept, stored at [`docs/concept-art/NEX-C01_Aetherian_Axis.png`](../docs/concept-art/NEX-C01_Aetherian_Axis.png). The Stage A r4 dimensions above are approved and override the artwork.

NEX-C05 (2026-12-04): the director supplied the Ascendant Sanctum concept, [`docs/concept-art/NEX-C05_Ascendant_Sanctum.webp`](../docs/concept-art/NEX-C05_Ascendant_Sanctum.webp), an Awakening Hall to replace the former Class Sanctuary (shrines and Orrery). Class selection is excluded and the Awakening interaction stays locked until future unlock requirements exist. The build is in `NEXUS_NEX-001.md` section 15 (r1b submitted, not accepted). Until it is accepted, the Class Sanctuary entries below remain the record.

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

**Historical conflicts (see approved resolution below):**
1. **Platform.** "Console-ready" conflicts with the approved PC-first Alpha. Mobile and controller support are deferred until their supported-platform release (`design/CORE_GAMEPLAY_ALPHA.md`).
2. **Performance gate.** The performance figures belong to NEX-D07, which is now approved with provisional numerical budgets.
3. **Palette naming.** "Carved Slate" and "Slate Gray" are the same colour, `#555867`.

### Director-approved D06 resolution

PC-first; mobile and console optimization deferred. Standard atmosphere required at release; Aether Surge and Calm future only. Retain eight-color palette, shared PBR library plus cathedral ivory, reusable trim sheets and UV layouts. Approximate visual distribution 55% dark stone, 20% secondary surfaces, 10% gold, 10% violet, 5% warm accents (guidance only). Ancient sanctuaries use violet/lavender and gold; hunter districts use warm amber/gold, slate, ivory and wood, with orange forge accents and neutral warm training grounds. Permanent dimensional void, no terrestrial day/night cycle. Prioritize readable stairs, entrances and characters. Roblox-native real-time beam, rings, crystal pulse, inscriptions, portals, floating remnants, underside streams, lantern flicker and sparse particles; Blender establishes geometry and references. Performance budgets deferred to D07; console-ready wording superseded. No Stage B, export, Studio or merge authorization.

## NEX-D07: Performance (APPROVED; provisional numerical budgets)

60 FPS recommended PC, 30 FPS lower-end goal, 50 players. Provisional 1.5M environment triangles: districts 800k, plaza/Axis 180k, foundations/bridges 150k, secondary landmarks 120k, void 100k, reserve 150k. Shared 2048 architectural textures and trim sheets, 512–1024 ordinary props, 256–512 small/distant details; initial streaming radii 128/256 studs. All numerical budgets subject to Roblox profiling and supported import limits. Master Blender scene, chunked exports, selective LOD, shared materials, client-side decorative VFX, low/medium/high quality tiers. Validate empty, 25 and 50 player sessions, plaza crowd, sprint streaming, memory, camera, collision and void safety.

## NEX-D08: Release Scope (APPROVED; subject to Design Bible reconciliation)

Complete all eight districts visually within approved 800-stud footprint; activate Chapter One essential services only. Swordsman, Ranger, Mage at release. Seven proposed service interiors: Arrival, Class, Portal, Guild, Merchant, Forge, Party (Party functionality subject to readiness); outdoor Training. Exterior-only secondary buildings; preserve five sealed expansion access points. Future classes and advanced systems deferred. Christmas target is not a validated schedule. WORLD remains deferred to CGA-12 unless separately authorized.

## NEX-D09: Production Standards (APPROVED)

Environment-first master Blender scene; no mandatory individual ARC production. Stages A greybox, B architecture, C materials/detail, D atmosphere, E optimization/export, F Roblox integration, G acceptance. Each stage requires acceptance and scope authorization. Four detail tiers: hero, service, supporting, scenery. District-level concept references; reconcile concept IDs with earlier register. Organize collections, source, checkpoints, shared materials, scripts, exports, evidence and documentation; preserve existing paths. Claude may decide ordinary geometry, minor details, reuse and optimization within approved scope; Director retains major landmark, layout, identity, scope, stage and merge decisions. B01 Axis/plaza; B02 Arrival/Portal/Class; B03 Guild/Merchant/Forge/Training/Party; B04 bridges/promenade/foundations/void. Actual Blender aerial, player-level, elevation and applicable interior renders, geometry/material counts, validation, defects and checkpoint required. Preserve intermediate checkpoints and local source/full-size evidence. Synchronize GitHub, Brain and Command Center.



## Acceptance evidence and unresolved gates
Implementer-reported Stage A r4: 4,642 path samples; 49 camera blocks (24 descending pedestal stairs, 20 nearby facing away, 5 Gate); all 15 service locations under 30 seconds jog, max 25.8; 502 square studs/player at 50; 593 objects, 473 meshes, ~132,600 triangles, 14 materials. Not runtime verification. Preserve step-free network and five stairs-only rear exits; pedestal top ceremonial. Operational elevators deferred until after initial release by Director approval. Recover NEX-C01 and reconcile concept register before relevant production. B01 Axis/plaza concepts required before B01; subsequent concepts before relevant checkpoint. Preserve all source/checkpoints locally. D07 budgets provisional; desktop performance, live multiplayer/persistence, security, regression and independent QA mandatory. December 18 playable world target and December 23–24 conditional Alpha target do not override CGA-12/GOV-04. Command Center synchronization remains unverified; canonical narrative and standards inspected, local-only records remain unverified. D10 approval does not lift production hold.

## D10 final source reconciliation — review amendment

Canonical storyline: Elyndor fractured following Project Evernight, Caelum Veyr and Aetherian Dominion interworld passages; seven Celestial Anchors sustain folded Strata; Aether creates, Null erases, Echo remembers. Nexus working direction is modern hunter city on ancient inter-Strata transit infrastructure. Axis is not established as a Celestial Anchor; Founders' Statues, Orrery and Lower Seal have no established identities or functions in the storyline. Preserve physical design, leave narrative assignments unresolved. Mnemonic Seal is Dominion record-verification infrastructure, not a Celestial Anchor. Nocthar identity is writer-only. Do not expose it through environmental text.

Legacy concept crosswalk (not renumbering or artwork approval): NX-001 exterior -> NEX-001 master environment; NX-002 courtyard -> NEX-C02 plaza; NX-003/004/005 -> NEX-C06 Guild; NX-006 -> NEX-C05 Class (no new ascension mechanic); NX-007 -> NEX-C09 Training; NX-008 modular kit optional reuse; NX-009 master plan -> approved Stage A; NX-010 -> D06; NX-011 -> NEX-C07 Merchant; NX-012 -> NEX-C08 Forge; NX-013 -> NEX-C03 Portal; NX-014 residential future only. NEX-C01 Axis source still missing; C04 Arrival, C10 Party, C11 bridges, C12 void are separate current references. Legacy concept existence does not establish current visual acceptance. Recover C01 before B01 or obtain explicit replacement approval.

Asset catalog grid 4x4, floor height 28, ordinary doorway 8, grand entrance 16, bottom-center pivot and simplified collision remain reference conventions where compatible; environment-first workflow does not waive collision, scale, import or QA. D06 palette supersedes legacy palette for Nexus only. Canonical development standards require desktop regression, security, live multiplayer/persistence, performance and final Director release approval; mobile/controller deferred by PC-first decision. No invented gameplay values; Balance Studio owns numbers. Operational elevators deferred until after initial release by Director approval; preserve step-free routes. D10 Director-approved as reconciled with stated dependencies; no Stage B, merge, export or Studio authorization.

## Final Director decision — D10
D01–D10 approved. D10 reconciled baseline at 27e7082 accepted; operational elevators deferred until after initial release, step-free routes preserved. NEX-C02 concept development only is next. NEX-C01 recovery or approved replacement required before B01; unresolved narrative assignments, 49 camera samples, provisional profiling budgets and GOV-04 remain. No merge, Stage B, export or Studio authorization.

## Director decision — D10

Director approves reconciled NEX-D10 and defers operational elevators until after initial release. Preserve step-free routes and all production dependencies, including NEX-C01 recovery or approved replacement, camera validation, provisional performance budgets and GOV-04. NEX-C02 Central Plaza concept development only is authorized. No merge, Stage B, export or Studio authorization.

## Director authorization — B01 scoped GOV-04 exception

NEX-C02 Central Plaza visual reference approved (PR #108 comment 7399871292). Sequential area-by-area concept and implementation review replaces advance approval of all district concepts. Director grants conditional GOV-04 exception solely for NEX-001 Stage B01 Central Plaza and Axis Blender architecture. Before geometry edits, recover and verify original NEX-C01 or obtain explicit Director approval of a replacement; if unavailable stop at reference recovery and report. Preserve Stage A r4 checkpoint, approved dimensions, step-free network, deferred elevators, 49 runtime camera checks, provisional budgets, unresolved lore and all other dependencies. No other districts, Stage C, export, Studio, merge or publication. Submit B01 evidence and stop for Director acceptance. All earlier blanket Stage B holds remain in effect outside this exception.

## Director approval — NEX-C01 replacement
Director approves the latest replacement Aetherian Axis concept as a visual reference. The original reference is unavailable; the replacement satisfies the B01 reference dependency. Written approved dimensions, lore and rig standards override illustrative labels and unapproved narrative in the artwork. B01-only Blender architectural production may proceed under the scoped GOV-04 exception. PNG pending local placement and repository upload by Claude; proposed filename NEX-C01_Aetherian_Axis.png. No other districts, later stages, export, Studio, merge or publication authorized.

## Director approval — NEX-C03 Portal Sanctuary
Director accepts latest single-level production concept sheet. Open Gothic entrance, unobstructed central hall, rear interior Convergence Gate, no upper floor or balcony, sparse lanterns. Dark front elevation must not be interpreted as a wall. Illustrative floor plan and exploded view are not validated geometry; approved Stage A dimensions, accessibility and D06 palette govern. Concept approval only; B01 R3 acceptance and separate scoped B02 Portal Sanctuary authorization remain required. PNG placement/upload pending. No merge, export or Studio changes.

Repository placement (recorded 2026-12-03, not part of the director's text above): [`docs/concept-art/NEX-C03_Portal_Sanctuary.png`](../docs/concept-art/NEX-C03_Portal_Sanctuary.png).
