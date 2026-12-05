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
| Asset Design Studio and asset bible | `index.html` → `section#gallery` | Draft specifications |
| Animation Design Studio | `index.html` → `section#animations` | Draft |
| Village Batch 001 modular contract and asset IDs | Local only (`MISSING_DOCUMENTATION.md` §C) | Released and approved; not in GitHub |
| Nexus environment record (NEX-001): conventions, master layout, Stage A validation | `design/NEXUS_NEX-001.md` | **Stage B01 Revision 2 (Central Plaza and Axis) accepted**; Revision 3 in review (sections 8.8 and 8.9); Stage B02 r1 rejected, Revision 2 conditionally approved as massing (D1–D9), g1 accepted with corrections, g2 accepted, detail revision d1r2 accepted for now (sections 9.7 to 9.12.1), banner stars and spire tips submitted (9.12.2), detail batch d2/d2b/d2c accepted (9.12.3); NEX-G01 Portal District Gate r3b accepted (sections 10, 10.1), r3c banners on both faces accepted (10.2); Portal District finalization submitted (section 11); NEX-C04 Arrival Sanctuary r1 returned, r2 superseded, r3b from concept v2 accepted (sections 12.9, 12.10); Arrival District finalization r2c accepted (section 13; ramps removed 13.9, rail blocks 13.10, stair-head piers 13.11); Nexus-wide staircase finalization r1 accepted (section 14); NEX-C05 Ascendant Sanctum r1c accepted (section 15); district entrance gate rollout r1 accepted (section 16); circular side walkways r1–r1d submitted (section 17; L corners 17.2d); shared Nexus PBR material library NEXL r1 submitted, vortex portal accepted, r2 permanent-structure texturing submitted (section 18); Stage A Revision 4 approved as the greybox baseline |
| Nexus design gates NEX-D01 to NEX-D10: titles, status, recorded content | `design/NEXUS_DESIGN_GATES.md` | **D01–D05 approved (narrative subject to lore reconciliation); D06–D10 pending.** On the review branch |

## Lore and storyline

| Document | Path | Status |
|---|---|---|
| Shattered Heavens Saga, Chapter 1 narrative baseline, codex | `index.html` → `section#story`, `section#character-codex` | Chapter 1 working baseline v1.0 director-authorized; sagas proposed |

## Approved concept artwork

| Artwork | Path | Status |
|---|---|---|
| UI-I Gameplay HUD: Visual Revision 1.2 | `docs/concept-art/UI-I_REVISION_1.2_REFERENCE.webp` | **Authoritative director reference** (2026-12-02); supersedes 1.0 where they differ |
| Nexus NEX-C01 Aetherian Axis concept (replacement) | `docs/concept-art/NEX-C01_Aetherian_Axis.png` | **Director-approved replacement** visual reference (2026-12-04); approved written dimensions and lore override the artwork |
| Nexus NEX-C03 Portal Sanctuary concept | `docs/concept-art/NEX-C03_Portal_Sanctuary.png` | **Director-approved** single-level production concept (2026-12-03); illustrative plan and exploded view are not validated geometry; Stage A dimensions, accessibility and D06 govern |
| Nexus NEX-G01 Portal District Gate concept | `docs/concept-art/NEX-G01_Portal_District_Gate.webp` | **Director-approved** production concept (2026-12-04); passage width marked TBD in the concept; Stage A circulation and accessibility govern placement and width |
| Nexus NEX-C04 Arrival Sanctuary concept | `docs/concept-art/NEX-C04_Arrival_Sanctuary.webp` | Director-supplied production concept (2026-12-04); dimensions and gameplay labels illustrative; `design/NEXUS_NEX-001.md` governs; superseded by v2 |
| Nexus NEX-C04 Arrival Sanctuary concept v2 | `docs/concept-art/NEX-C04_Arrival_Sanctuary_v2.webp` | Director-supplied replacement concept (2026-12-04); governs NEX-C04 r3 composition; dimensions illustrative; `design/NEXUS_NEX-001.md` governs |
| Nexus NEX-C05 Ascendant Sanctum concept | `docs/concept-art/NEX-C05_Ascendant_Sanctum.webp` | Director-supplied production concept (2026-12-04) for the Awakening Hall that replaces the former Class Sanctuary; dimensions illustrative; class-selection content excluded by the director; `design/NEXUS_NEX-001.md` section 15 governs |
| UI-I Gameplay HUD: Visual Revision 1.0 | `docs/concept-art/UI-I_APPROVED_CONCEPT_v1.0.webp` | Director-approved (Visual Revision 1.0); superseded by 1.2 where they differ |
| Weapons WPN-001–006, armor ARM-001–006 | `assets/weapons/`, `assets/armor/` | Concepts (approval per item in the Command Center) |
| Official logo | `assets/branding/Evernight_Logo_Official_v1.png` | **Approved** canonical branding asset |

## Development reports

Checkpoint reports, test results and screenshots are currently **local only** (see `MISSING_DOCUMENTATION.md` §C). GitHub issues hold the reported outcomes, and `docs/shared-context/CURRENT_BUILD_STATE.md` holds the build summary.
