# Core Gameplay Alpha — production roadmap

Director-approved gameplay-first pivot. VB001 r2 v157 / 6a088f78 / manifest 57516d18 is the locked domestic checkpoint. Asset team is working on swords. Permanent map production remains paused.

| Batch | Assignment |
|---|---|
| CGA-01 | Development Grounds and standardized R15 framework |
| CGA-02 | Item registry, inventory, equipment, gold and existing UI integration |
| CGA-03 | Shared combat engine |
| CGA-04 | Swordsman reference class |
| CGA-05 | Ranger and Mage (initial release); other three classes deferred |
| CGA-06 | Loot, economy expansion and crafting |
| CGA-07 | Attributes, leveling and skill trees |
| CGA-08 | Enemy AI and boss encounters |
| CGA-09 | Quests and dungeon foundations |
| CGA-10 | Multiplayer and persistence validation |
| CGA-11 | Gameplay balancing and Alpha QA |
| CGA-12 | Resume permanent world development after director approval |

These are production batches within existing phases. Security, persistence and multiplayer compatibility are cross-cutting requirements.

## CGA-01 assignment

1. Verify baseline and inspect existing Phase 3A systems; reuse functioning systems.
2. Create isolated developer-only greybox Development Grounds: character lab, equipment lab, combat arena, training dummies, traversal course. Reserve enemy/boss, economy, quest and multiplayer areas. No visual polish.
3. Validate standardized R15 proportions and enforce Evernight-exclusive appearance; prevent external accessories/body packages; preserve customization, selection and saved data. Document exact rig dimensions and rest transforms.
4. Establish one- and two-handed weapon grip and modular armor attachment conventions, helmet/hair compatibility; test placeholders and coordinate exact specifications with Asset Claude.
5. Test spawn/respawn, creation/selection, appearance, attachments, idle/walk/sprint/jump, dodge/camera, standard and armored clearance, combat regression and all Phase 3A tests.
6. Preserve permanent map, locked ARC/DOM masters and recovery checkpoint. No unfinished production weapon imports, six-class implementation, live persistence activation, publishing or spending.
7. Deliver grounds, rig and attachment specifications, asset coordination document, tests/screenshots, updated build state, roadmap, backlog and Command Center handoff, checkpoint and fingerprint. Report failures and deferred requirements. Stop after CGA-01 for review.

## First gameplay loop

Create/select character → receive sword → equip/unequip → attacks/combos → block/parry/dodge → defeat enemy → XP/currency/loot → improved equipment → save/restore progression.

Swordsman is the reference class. Asset team produces swords in parallel, coordinating grip, dimensions, pivots and textures with Development Claude. CGA-01 r2 is director-approved; CGA-02 authorized.

## CGA-02 rarity acceptance requirement
Implement the approved six-tier rarity standard in design/CORE_GAMEPLAY_SYSTEMS.md. Transcendent replaces Mythic; Prismatic gradient required in existing UI-D item presentation. Implementation pending; loot rates and effects deferred. CGA-01 approval has now been granted.

## Class equipment export policy — 2026-12-02
Director decision: export starter equipment in complete class packages (approved weapon(s) plus full starter armor set), not individual weapon releases. WPN-001 Stage C remains approved; Stage D final export held until Swordsman armor is approved. Preserve modular individual equipment meshes, textures, icons and attachment manifests; validate against standardized R15. No production animations or Studio integration authorized by this decision.

## Director acceptance and CGA-02 authorization — 2026-12-02
CGA-01 r2 director-approved: EVN-CGA01-b01 v170, fingerprint 548938b0, 97 scripts; recovery v165 preserved. Standard R15 5.64 studs, armored envelope 6.20, shared A/B skeleton, rigid modular armor, EVN-RIG-R15-r1. Reported 71/71 character, 64/64 Phase 3A, 34/34 village, 21/21 rig checks and local two-client test. Independent audit, live persistence/filtering and real devices remain unverified. Deferred CGA-03-D01 elevated hits, weapon poses, steep slopes, existing village doors, fabric and old preview cleanup. WPN-001 OffhandGrip discrepancy requires reconciliation; no geometry change authorized.

CGA-02 authorized: shared item registry, per-character inventory, equipment, gold, existing UI-D Character and Inventory integration, six-tier rarity, isolated persistence mocks and security regression. CGA-06 retains loot, economy expansion and crafting. Model-derived icons mandatory for each finished modeled item and each class export; proposed 512x512 transparent PNG master, consistent framing/lighting, production materials, item-ID naming; rarity and equipped badges separate UI overlays. Reuse icons across item surfaces; placeholders explicitly temporary. No production animations, map changes, publishing, spending or live persistence activation.

## CGA-02 r2 director authorization
CGA-02 v182 (751cb088, asset manifest 57516d18) implementer-reported 311/311 suite checks; multiplayer pending. Director authorized r2 refinement, not final acceptance: defer combat stat application to CGA-03; two expandable accessory slots; approved production icon uploads only, no temporary uploads or Robux; static character preview; eight desktop columns responsive smaller; enlarge inspection and pin actions, hide/restore gameplay HUD; complete multiplayer and regression, preserve v182. Development Team owns model-derived icon pipeline and interactive inspection. No live persistence, publication, map or CGA-03 work.

## Initial release scope amendment — 2026-12-03
Director approves three initial starter classes: Swordsman, Ranger and Mage. Guardian, Assassin and Cleric deferred to post-launch; preserve six-class design and existing assets. Class acquisition remains quest-based. No other release scope, deadline, standards waiver, or implementation authorization implied. Main Development remains on hold until UI handoff.

## Christmas Alpha platform and release scope — 2026-12-03
Director authorizes PC-first three-class Alpha planning, targeting December 23–24, 2026 conditionally. Mobile and controller support and physical validation are deferred until their supported-platform release; desktop responsiveness, live multiplayer/persistence, security, performance, regression and final director approval remain mandatory. Swordsman, Ranger and Mage only at initial release; quest-based class acquisition unchanged. No publication, spending, live persistence activation or Studio ownership transfer authorized. Main Development waits for UI handoff. Dates are targets, not commitments.

## Christmas Alpha target deadlines — director approved 2026-12-03
Canonical schedule: `docs/shared-context/ROADMAP_STATUS.json` → `releaseSchedule`.

| Target date (2026) | Milestone |
|---|---|
| Dec 6 | UI completion and Studio handoff |
| Dec 10 | Swordsman integration |
| Dec 14 | Ranger and Mage integration |
| Dec 18 | Playable world and Chapter 1 |
| Dec 21 | Production readiness |
| Dec 23 | Final independent QA |
| Dec 23–24 | Conditional public Alpha release |

Dates are planning targets; no release gate waived. Update schedule and linked milestone deadlines together on director-approved changes. No new Studio assignment or publication authorized.

## Sequencing and Christmas scope change — director 2026-12-04
- CGA-05 Ranger and Mage is **deferred**: planned, not authorized. The Swordsman is the only class authorized for implementation.
- CGA-06 Loot, Economy and Crafting is prioritized. Its design EVN-ECO-001 r1 is approved as proposed (`design/CGA06_LOOT_ECONOMY_CRAFTING_PROPOSAL.md`).
- **D10:** the Dec 23–24 target becomes a **private Swordsman-only Alpha / vertical slice**. The three-class public Alpha moves to January, after CGA-05 is authorized.
- Milestone ids are unchanged. This supersedes the three-class scope of the 2026-12-03 entries above for the Christmas date only.
