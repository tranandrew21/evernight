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
| Map 1 world specification (decisions, regions, quest-world requirements) | `design/MAP1_WORLD_SPEC.md` | **Canonical Map 1 record**; GBX-02 decisions director-approved 2026-12-03 |
| Map 1 GBX-01 audit summary | `design/MAP1_GBX01_AUDIT.md` | **Accepted** 2026-12-03 as a documentation audit (full technical report local) |
| Map 1 GBX-02 layout decision package | `design/MAP1_GBX02_DECISION_PACKAGE.md` | Options record; decisions **approved** (see world specification) |
| Map 1 GBX-03 Stage A master greybox summary | `design/MAP1_GBX03_STAGE_A.md` | **r2 accepted** 2026-12-03 as the functional greybox baseline (GBX3-A1–A7; Blender project, renders and full report local) |
| Map 1 GBX-04 gameplay-marker integration plan | `design/MAP1_GBX04_PLAN.md` | Plan **decided** 2026-12-03 (G4-D01–D07, world spec §2c; full plan local) |
| Map 1 GBX-04 Stage 4A summary | `design/MAP1_GBX04_STAGE_4A.md` | **Accepted** 2026-12-03 as the functional Blender and gameplay-marker data baseline (r3; world spec §2e; full reports, data and renders local) |
| Map 1 GBX-04 Stage 4B summary | `design/MAP1_GBX04_STAGE_4B.md` | r1 **accepted** 2026-12-04 as the export-ready data baseline; MAP1-EXPORT-1.0 approved as the 4C input schema (data and full report local) |
| Map 1 GBX-04 Stage 4C preflight summary | `design/MAP1_GBX04_STAGE_4C_PREFLIGHT.md` | 4C-D01–D04 approved, D05 conditionally approved (staging copy only); **paused** 2026-12-04 by the Blender-first priority change (world spec §2h); tooling and evidence preserved (local) |
| Map 1 environment production plan (Blender-first) | `design/MAP1_ENVIRONMENT_PRODUCTION_PLAN.md` | r2 **accepted** 2026-12-04 (custom Blender-built world, world spec §2i–§2j; supersedes r1): standards, building and Gothic strategies, regions E01–E13, M0–M9 (full plan and renders local) |
| Map 1 ENV-M0 foundations and C1 concept design | `design/MAP1_ENV_M0.md` | M0 **accepted** 2026-12-04 (world spec §2k); C1 design r2 submitted 2026-12-04 (§6); C1 r2.1 submitted 2026-12-04 (§7: visual corrections, full hip roof, approved-material instances, R-LIB v2); **C1 r2.2 accepted** 2026-12-04 (§8: non-enterable, exterior healer station, interior archived); **Bellwyn Inn M1 r1 accepted** 2026-12-04 (§9: built in the master; 45k inn budget; world spec §2o); **Hunter Association M1 r1 accepted** 2026-12-04 (§10; 35k budget; world spec §2q–§2r); **Garrick's Blacksmith** concept brief r1 (§11; world spec §2s) and **M1 r1 accepted** 2026-12-04 with corrections (§12; world spec §2t–§2u); **Merchant Stall and Watchtower M1 r1 accepted** 2026-12-04 (§13; world spec §2v–§2w); **COT-001 Hearthwood Cottage M1 r1.1 accepted** 2026-12-04 (§14; world spec §2x–§2y); **Old Ward Gate M2 r1 accepted** 2026-12-04 (§15; world spec §2z–§2aa); Finn's house = COT-001 on C3 (world spec §2ab); **C1 infirmary integrated** in the master 2026-12-04 (§16; world spec §2ac); **Unfading Flame monument r2 (four stairs) accepted** 2026-12-04 (§17; world spec §2ad–§2af); **Lumen's Rest environment dressing r1 accepted** 2026-12-04 (§18; world spec §2ag–§2ah); **Lumen's Rest complete texturing pass r1.1 accepted** 2026-12-04 (§19; world spec §2ai–§2aj); **Whisperwood WF-01 vegetation library r1 submitted** 2026-12-04 (§20; world spec §2ak), **r2 (Lumen's Rest assets reused) accepted** 2026-12-05 (§21; world spec §2al–§2am); **WF-02 forest placement W-A r1 accepted** 2026-12-05 (§22; world spec §2an), **W-B to W-F r1 accepted** 2026-12-05 (§23; world spec §2ao–§2ap); **WF-03 Great Oak r1.1 accepted** 2026-12-05 (§24; world spec §2aq–§2ar); **WF-04 environmental dressing r1.2 accepted** 2026-12-05 (§25; world spec §2as–§2at); **WF-05 Collapsed Lookout r1 submitted** 2026-12-05 (§26; world spec §2au); class-trial revision in world spec §2p. Full sheets, drawings and renders local |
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
