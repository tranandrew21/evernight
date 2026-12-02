# Core Gameplay Alpha — production roadmap

Director-approved gameplay-first pivot. VB001 r2 v157 / 6a088f78 / manifest 57516d18 is the locked domestic checkpoint. Asset team is working on swords. Permanent map production remains paused.

| Batch | Assignment |
|---|---|
| CGA-01 | Development Grounds and standardized R15 framework |
| CGA-02 | Item and equipment framework |
| CGA-03 | Shared combat engine |
| CGA-04 | Swordsman reference class |
| CGA-05 | Remaining five starter classes |
| CGA-06 | Inventory, loot and economy |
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

Swordsman is the reference class. Asset team produces swords in parallel, coordinating grip, dimensions, pivots and textures with Development Claude. CGA-01 is next; no implementation completion claimed.

## CGA-02 rarity acceptance requirement
Implement the approved six-tier rarity standard in design/CORE_GAMEPLAY_SYSTEMS.md. Transcendent replaces Mythic; Prismatic gradient required in existing UI-D item presentation. Implementation pending; loot rates and effects deferred. This decision does not authorize starting CGA-02 before CGA-01 approval.

## Class equipment export policy — 2026-12-02
Director decision: export starter equipment in complete class packages (approved weapon(s) plus full starter armor set), not individual weapon releases. WPN-001 Stage C remains approved; Stage D final export held until Swordsman armor is approved. Preserve modular individual equipment meshes, textures, icons and attachment manifests; validate against standardized R15. No production animations or Studio integration authorized by this decision.
