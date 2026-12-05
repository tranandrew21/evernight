# Document index

The canonical list of Evernight documents. Paths are repository-relative on branch `main`. A document not listed here is not authoritative. Gaps are listed in [`MISSING_DOCUMENTATION.md`](MISSING_DOCUMENTATION.md).

**Source-of-truth order** (higher wins on conflict):
1. Recorded director decisions (`memory/PROJECT_CONTEXT.md`, approval notes in GitHub issues).
2. The documents marked Canonical below.
3. The Command Center app content (`index.html` tabs), where not superseded.
4. Proposals in issue text.
5. Local or Obsidian mirrors (never authoritative).

## Shared context

| Document | Path | Purpose | Status | Revision | Depends on |
|---|---|---|---|---|---|
| Agent instructions | `CLAUDE.md` | Mandatory session rules | Canonical (director-approved 2026-12-02) | 2026-12-02 | this index |
| Document index | `docs/shared-context/DOCUMENT_INDEX.md` | This file | Canonical (director-approved 2026-12-02) | 2026-12-02 | — |
| Current build state | `docs/shared-context/CURRENT_BUILD_STATE.md` | Approved and pending builds, phase, dependencies | Canonical (director-approved 2026-12-02) | 2026-12-02 | phase reports |
| Active development lock | `docs/shared-context/ACTIVE_DEVELOPMENT_LOCK.md` | Studio ownership and handoff | Canonical (director-approved 2026-12-02) | 2026-12-02 | build state |
| Development standards | `docs/shared-context/DEVELOPMENT_STANDARDS.md` | Checkpoints, responsive UI, testing, security, documentation | Canonical (director-approved 2026-12-02) | 2026-12-02 | APS v1.0, agent rules |
| Missing documentation register | `docs/shared-context/MISSING_DOCUMENTATION.md` | Gaps and local-only records | Canonical (director-approved 2026-12-02) | 2026-12-02 | — |
| Project context and decision register | `memory/PROJECT_CONTEXT.md` | Director decisions, newest at the end | **Approved record** | continuous | — |
| Agent rules | `memory/AGENT_RULES.md` | Roles, completion tracking, roadmap synchronization | **Approved** | — | — |
| Cross-team milestone status | `docs/shared-context/ROADMAP_STATUS.json` | Command Center workstreams, scoped acceptance, current assignments and dependencies | Canonical status register (director-authorized reconciliation) | continuous | approval records, PRs, active lock |
| Development roadmap and task status | `api/issues.js` (Command Center roadmap) + GitHub issues | Authoritative development status (per `memory/AGENT_RULES.md`) | **Approved record** | continuous | — |
| Accelerated Production Standard | `design/ACCELERATED_PRODUCTION_STANDARD.md` | Workflow and cadence | **Approved** v1.0 | v1.0 | — |
| Standards registry | `docs/shared-context/STANDARDS_REGISTRY.md` | Index of every permanent standard: ID, status, one canonical location | **Director-approved** 2026-12-02 (PR #93) | 1.0 | this index |
| Agent protocol EVN-STD-AI-001 | `docs/shared-context/AGENT_PROTOCOL.md` | Responsibilities, delta-only assignments, retrieval, reports, handoff format | **Director-approved** 2026-12-02 (PR #93) | 1.0 | registry |
| Agent roles | `docs/shared-context/AGENT_ROLES.md` | Canonical role instructions (8 roles), by reference | **Director-approved** 2026-12-02 (PR #93) | 1.0 | registry, protocol |
| Assignment templates | `docs/shared-context/ASSIGNMENT_TEMPLATES.md` | Compact assignment formats | **Director-approved** 2026-12-02 (PR #93) | 1.0 | registry |
| Standards reconciliation | `docs/shared-context/STANDARDS_RECONCILIATION.md` | Reconciliation matrix, director decision register, sync / token / validation / migration reports | **Director-approved** 2026-12-02 (PR #93) | 1.0 | registry |
| Handoff (legacy) | `memory/HANDOFF.md` | Phase 1.1 handoff | Out of date | — | — |

## Game Design Bible

| Document | Path | Purpose | Status |
|---|---|---|---|
| Game Design Bible (consolidated register) | `docs/game-design-bible/GAME_DESIGN_BIBLE.md` | Entry point to every recorded design decision, with approved / proposed / unresolved status | Canonical index (director-approved 2026-12-02); content status per item |
| Command Center Design Bible tab | `index.html` → `section#docs` | R15 character standard article | Approved standard (mirrored in the Bible §2) |
| Core Gameplay Alpha roadmap | `design/CORE_GAMEPLAY_ALPHA.md` | CGA batch plan | **Approved** |
| Core Gameplay Systems (2.4.1) | `design/CORE_GAMEPLAY_SYSTEMS.md` | Items, inventory, equipment, loot, economy, merchants, quests | **Approved** milestone (not implementation authority) |
| CGA-04 r3 Swordsman reference class | `design/CGA04_SWORDSMAN_REFERENCE_CLASS.md` | Ability system, spec audit, placeholder registry, department handoffs, open decisions SWD-D1–D10 | **Conditionally director-accepted** (2026-12-04) as the working ability-system checkpoint; not ability approval |
| Swordsman Ability Design Specification (EVN-SWD-ABL-001 r2) | `design/SWD_ABILITY_DESIGN_SPEC_PROPOSAL.md` | Abilities (initial PvE tuning baselines), Blade Rush collision design (#86; implemented in r6; Blade Rush activated by the director 2026-12-04, r7), passives, branches, Resolve (superseded in direction by EVN-MP-001, pending) and cooldown rules, Chapter 1 sequencing, Alpha scope, dependency report, decision matrix | **r2 director-accepted (2026-12-04) as the development implementation baseline** (values = initial PvE tuning); r1 direction accepted for refinement |
| Universal Mana System (EVN-MP-001 r1) | `design/UNIVERSAL_MANA_SYSTEM_SPEC_PROPOSAL.md` | Universal MP model replacing Resolve: server rules, resets and exploit prevention, consumables, equipment, progression, six classes, HUD, Resolve retirement, affected-system inventory, migration plan, Bible amendment set, decisions MP-D0–D13. Proposed numbers: `docs/game-balance-studio/proposals/EVN-MP-001-r1.json` | **Director-reviewed 2026-12-04 (PR #125): MP-D0–D13 decided, implementation authorized; implemented in EVN-CGA04-b01 r5** |
| EVN-MP-001 implementation (EVN-CGA04-b01 r5) | `design/EVN_MP_001_IMPLEMENTATION.md` | MP migration M0–M8 as implemented: decisions applied, reset reconciliation (genuine vs player-initiated death), anti-refill design, tests MP-01–MP-42, regression, script manifest | **Submitted for director review** |
| CGA-04 r8 Swordsman playtest build and director playtest checklist (EVN-CGA04-b01 r8) | `design/CGA04_R8_SWORDSMAN_PLAYTEST.md` | Reconciled r4–r7 checkpoint decisions, push-out server check, latency matrix, playtest setup / controls / ability reference / checklist, script manifest | **Conditionally approved (2026-12-04) as the Swordsman functional development baseline** (playtest-ready checkpoint) |
| CGA-05 Ranger and Mage: proposed next core gameplay assignment | `design/CGA05_ASSIGNMENT_PROPOSAL.md` | Existing state and gaps audit, staged plan (specs, ranged delivery foundation, kits, three-class playtest), director decisions | **Deferred** (director 2026-12-04; reference plan) |
| CGA-06 Loot, Economy and Crafting design proposal (EVN-ECO-001 r1) | `design/CGA06_LOOT_ECONOMY_CRAFTING_PROPOSAL.md`; numbers `docs/game-balance-studio/proposals/EVN-ECO-001-r1.json` | Audit of item, inventory, equipment, gold, loot and merchant systems; equipment progression and stat budgets; loot tables and rarity weights; currency; merchants and prices; crafting and salvage; gold model; security; architecture; tests; Christmas Alpha reassessment; decisions D1–D11 | **Approved as proposed** (D1–D11, director 2026-12-04); values in `evernight-balance.json` v0.2.0 |
| CGA-06 E1 checkpoint record | `design/CGA06_E1_CHECKPOINT.md` | Transactions, loot service, F1 kill-gold fix, Reclaim pouch, potions and materials; v355 / `de864070`; tests | **Approved** (director 2026-12-04) |
| CGA-06 E2 checkpoint record | `design/CGA06_E2_CHECKPOINT.md` | Merchants: MerchantService, merchant panel, Buy / Sell / Buyback; v359 / `f95eafc8`; tests | **Approved** (director 2026-12-04) |
| CGA-06 E3 checkpoint record | `design/CGA06_E3_CHECKPOINT.md` | Crafting and salvage: CraftingService, Crafting page, recipes; v362 / `4c918638`; tests; decision E3-D1 | **Approved** (director 2026-12-04; E3-D1 open) |
| CGA-06 E4 checkpoint record | `design/CGA06_E4_CHECKPOINT.md` | Swordsman B1-B3 equipment, bad-luck protection, chests, inventory expansion, Reclaim page, F8 economy tools; v369 / `4deb09c8`; tests; decisions E4-D1..D3 | **Approved** (director 2026-12-04, after the functional economy playtest; CGA-06 implementation complete; E3-D1, E4-D1..D3 open) |
| CGA-07 progression design proposal (EVN-PRG-001 r2) | `design/CGA07_PROGRESSION_DESIGN_PROPOSAL.md` | Level caps (Alpha 5 / development 15 / data 30), provisional XP curve, Chapter 1 validation against canonical quest XP, DEX / VIT alternatives, attributes and allocation, skill points and ranks, respec, XP migration, kill-transaction XP, content needed for levels 6-15, six-class architecture (Swordsman only implemented), decisions P1-P14; numbers in `docs/game-balance-studio/proposals/EVN-PRG-001-r2.json` (r1 JSON kept for history), checked by `automation/check-progression-dataset.js` | **Approved** (P1-P14 as recommended + PR #135 safeguards, director 2026-12-04, EVN-CYCLE-02); values in `evernight-balance.json` v0.3.0 |
| CGA-06 director playtest checklist | `design/CGA06_PLAYTEST_CHECKLIST.md` | Real-input checklist for the E1-E4 economy (loot, merchants, crafting, chests, expansion, bad luck) | For the director's playtest |
| EVN-CYCLE-02 director playtest checklist | `design/EVN_CYCLE02_PLAYTEST_CHECKLIST.md` | Real-input checklist for progression, enemies and encounters, quests and dungeons, and the integrated loop | For the director's playtest |
| CGA-09 quest and dungeon infrastructure + integrated loop checkpoint record (EVN-CYCLE-02 c09) | `design/CGA09_CHECKPOINT.md` | Quest registry and framework EVN-QUEST-FW-r1, world objects, dungeon instances, integrated loop, consolidated regression, known issues, security requirements | Submitted for director review (EVN-CYCLE-02 consolidated gate) |
| CGA-08 enemy and boss framework checkpoint record (EVN-CYCLE-02 c08) | `design/CGA08_CHECKPOINT.md` | Tiers, development archetypes, telegraphed attacks, boss phases, encounters and clear rewards; v382 / `9da9a4a0`; tests; missing EVN-ENM-001 | Submitted for director review (EVN-CYCLE-02 gate) |
| CGA-07 progression checkpoint record (EVN-CYCLE-02 c07) | `design/CGA07_CHECKPOINT.md` | Implemented progression: curve and caps, kill and quest XP, attributes, ranks, respec, migration, PR #135 safeguards; v377 / `bf792bc0`; tests | Submitted for director review (EVN-CYCLE-02 gate) |
| CGA-04 Blade Rush activation (EVN-CGA04-b01 r7) | `design/CGA04_BLADE_RUSH_ACTIVATION.md` | Director activation approval, baseline action, tests (regression, BR-14 real client input, latency pass), open items, script manifest | **Conditionally accepted (2026-12-04) as the current Swordsman development baseline** |
| CGA-04 Stage 2: #86 movement safety (EVN-CGA04-b01 r6) | `design/CGA04_86_MOVEMENT_SAFETY_IMPLEMENTATION.md` | #86 root cause and fix, shared movement resolver, attack advances, Astral hyperarmor rule, Blade Rush Studio-only test path, MovementSafetyTests and BR-01–BR-13 results, regression, script manifest | **Submitted for director review** |
| CGA-04 Batch 1 Swordsman abilities (EVN-CGA04-b01 r4) | `design/CGA04_BATCH1_SWORDSMAN_ABILITIES.md` | Implemented / tested / deferred / blocked ability work, deviations, chain-end engine fix, test evidence (SA-01–SA-58, regression 610 / 611) | **Submitted for director review** (2026-12-04); Blade Rush blocked (#86) |
| Chapter 1 dependency inventory | `design/CHAPTER1_DEPENDENCY_INVENTORY.md` | Planning only: Chapter 1 quests vs reusable systems, stable-id coordination with Map 1, blocking decisions | **Submitted for director review** (planning; no implementation) |
| Character design direction | `memory/CHARACTER_DESIGN.md` | Six classes; phase plan for awakenings | **Approved** direction |

## Game Balance Studio

| Document | Path | Purpose | Status |
|---|---|---|---|
| Balance dataset | `docs/game-balance-studio/evernight-balance.json` | **Single source for balance numbers** | DRAFT v0.1.0: no value approved for implementation |
| Balance README | `docs/game-balance-studio/README.md` | Schema, rules, provenance | Canonical (director-approved 2026-12-02) |
| Parity check | `automation/check-balance-parity.js` | Verifies the app's embedded defaults match the dataset | Tool |
| Command Center Balance tab | `index.html` → `section#balance` | Interactive editor and simulator (browser drafts in localStorage) | Mirror of the dataset |

## UI and UX

| Document | Path | Status |
|---|---|---|
| UI-I Gameplay HUD specification | `docs/ui-ux/UI-I_GAMEPLAY_HUD_SPEC.md` | **Director-approved design**, Visual Revision 1.0 as amended by **Visual Revision 1.2** (2026-12-02), with the placeholder amendment and director implementation decisions; mandatory layout corrections / permanent spacing standard; Checkpoint 1 **director-approved 2026-12-02** (EVN-UII-b01 r3) |
| UI-D Rev 2.0: Arcane Manifestation (System Menu redesign) | `docs/ui-ux/UI-D_REV2_ARCANE_MANIFESTATION.md`; issue #100 | **Director-authorized** 2026-12-03 (initial implementation); plan prepared; **Studio transferred; initial visual review submitted in PR #104**. Concept art held locally pending publication confirmation |
| System Menu QoL and responsive layout pass (QOL-UI-001–005, BUG-UI-001) | GitHub issue #36 → "Approved System Menu QoL & Responsive Layout Pass" | **Approved** backlog; QOL-UI-001 to 005, BUG-UI-001 and BUG-UI-002 **folded into UI-D Rev 2.0** (#100) |
| Unified UI overhaul | GitHub issue #36 | Task; palette provisional |
| System Menu | GitHub issue #33 | Implemented (UI-D, approved L1) |
| Custom interaction UI | GitHub issue #35 | Task |

## Classes and combat

| Document | Path | Status |
|---|---|---|
| Class roster, roles, starter armor | `index.html` → `section#classesWeapons` (Starting Classes) | Class list approved; roles and armor proposed |
| Skill trees | GitHub issue #29 | Proposed |
| Character creation and six classes | GitHub issue #14 | Task |
| Combat stamina rebalance | GitHub issue #19 | Proposed values |
| Combat Design Bible (CGA-03A), COMBAT-001 **Rev 2.1** | `index.html` → `section#combatBible` | **Director-approved** 2026-12-02 (`memory/PROJECT_CONTEXT.md` → Combat Design Bible (CGA-03A); approval recorded in `d337e37`): 15 chapters, 13/13 decisions, six-class roster. Approved directions binding; numerical examples are provisional baselines; implementation on hold |
| Combat Bible Markdown (agent retrieval) | `docs/game-design-bible/COMBAT_DESIGN_BIBLE.md` | **Canonical approved design**; mirrors Rev 2.1 plus authorized ranged baselines; final balancing deferred; Alpha three-class scope preserved |
| Class ability specifications | Combat Bible chapters 03–08 | Partial baseline; complete numerical specifications pending |

## Weapons and armor

| Document | Path | Status |
|---|---|---|
| Equipment production standard EVN-EQP-STD-001 | `design/EVN-EQP-STD-001.md` | Rev 1.1; rig sections pending approval. Armour production rules and ARM-001 status added from director decisions (2026-12-02) |
| Seamless armour construction EVN-EQP-STD-002 | `design/EVN-EQP-STD-002.md` | Rev 1.0; **director-approved** 2026-12-02 (EVN-STD-AI-001 §6.3, PR #93) |
| ARM-001 Swordsman Recruit Set | `memory/PROJECT_CONTEXT.md` → ARM-001 Rev 1.4 approval | Rev 1.4 geometry, Stage C materials and five final inventory icons **director-approved** 2026-12-02; Swordsman collection Stage D export (1024 textures) **director-approved** 2026-12-02; upload and integration need separate authorization; integration and animation pending. Detailed reports local only (§C of the missing-documentation register) |
| Weapon catalog and armor catalog | `index.html` → `section#classesWeapons` | Concepts; WPN-001 Stage C approved |
| Weapon concepts WPN-001–006 | `assets/weapons/` | Concept art |
| Armor concepts ARM-001–006 | `assets/armor/` | Concept art |

## World and assets

| Document | Path | Status |
|---|---|---|
| Tutorial and System direction | `design/TUTORIAL_AND_SYSTEM.md` | **Approved** |
| Phase 2.2.1-R2 world and experience | `design/PHASE_2_2_1_R2.md` | **Approved** |
| R3 decision register | `design/PHASE_2_2_1_R3_DECISIONS.md` | **Approved** (D-01–D-17) |
| Asset Design Studio and asset bible | `index.html` → `section#gallery` | Draft specifications |
| Animation Design Studio | `index.html` → `section#animations` | Draft |
| Village Batch 001 modular contract and asset IDs | Local only (`MISSING_DOCUMENTATION.md` §C) | Released and approved; not in GitHub |

## Lore and storyline

| Document | Path | Status |
|---|---|---|
| Shattered Heavens Saga, Chapter 1 narrative baseline, codex | `index.html` → `section#story`, `section#character-codex` | Chapter 1 working baseline v1.0 director-authorized; sagas proposed |

## Approved concept artwork

| Artwork | Path | Status |
|---|---|---|
| UI-I Gameplay HUD: Visual Revision 1.2 | `docs/concept-art/UI-I_REVISION_1.2_REFERENCE.webp` | **Authoritative director reference** (2026-12-02); supersedes 1.0 where they differ |
| UI-I Gameplay HUD: Visual Revision 1.0 | `docs/concept-art/UI-I_APPROVED_CONCEPT_v1.0.webp` | Director-approved (Visual Revision 1.0); superseded by 1.2 where they differ |
| Weapons WPN-001–006, armor ARM-001–006 | `assets/weapons/`, `assets/armor/` | Concepts (approval per item in the Command Center) |
| Official logo | `assets/branding/Evernight_Logo_Official_v1.png` | **Approved** canonical branding asset |

## Development reports

Checkpoint reports, test results and screenshots are currently **local only** (see `MISSING_DOCUMENTATION.md` §C). GitHub issues hold the reported outcomes, and `docs/shared-context/CURRENT_BUILD_STATE.md` holds the build summary.
