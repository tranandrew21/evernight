# Evernight project context
Original Roblox action MMORPG inspired by SAO and Solo Leveling. Creative director: user; project manager: ChatGPT; Development Claude: Studio; Design Claude: Blender; Codex: independent auditor.
Active milestone: Phase 2.2.1 planning. Phase 2.1 director accepted EVN-2.1.0-rc2, fingerprint 394f33c0, reported v68; Audit 005 rejection retained, #43 deferred to 2.2. ARC-001 conditional approval. ARC-002 integration accepted by Creative Director on 2026-12-01; available for Phase 2.2.1 planning. Verify actual integrated revision, dimensions, asset IDs and checkpoint; independent verification not established by this acceptance.

## Director clarification — rounded R15 head (2026-12-03)
The Director confirms the character head changed from blocky to rounded. The rounded classic R15 head is the authoritative target for future asset fitting, not the obsolete blocky head proxy. This is a geometry change as well as the previously reported CGA-03B face/hair correction (r3 v267, fingerprint 43aead40). Development reports unchanged head dimensions, attachments, wrap cage, body proportions, joints and animation contracts; exact rounded mesh and Blender parity are not independently verified. Development must supply the current authoritative head/rig reference to Asset and Animation Production, with revision identification and fit evidence. Revalidate ARM-001 and ARM-002 helmets on non-destructive copies; use the rounded reference for ARM-003–006 hoods, masks and helmets. Hold new headwear fitting until reference synchronization; no automatic remodelling, source unlock, Guardian hold release, Studio edits or export authorized. Preserve prior checkpoints and record fit defects separately. This clarification does not grant final CGA-03B acceptance.

## Approved tutorial design
Lumen's Rest and Whisperwood are a private solo, semi-open tutorial region, target 35–45 minutes (50–60 completionist). Compact settlement, only story-required interiors and services. Catastrophic narrative climax and mysterious hidden System manifestation, then one-way departure to Nexus, permanent multiplayer hub. No normal return. Persist completion per character. Permanent housing, marketplace, major guild services and developed districts belong to Nexus, not tutorial.
Public progression recognized in-world; hidden player-exclusive System layer in personal narrative. Specific powers, dialogue, event, mechanics and balance pending story/design review. No automatic advanced class awakening approved.
Phase 2.2.1 is reversible layout planning only; preserve production world. No permanent construction, publication, spending, live data or further phase advancement without approval. GitHub issues are authoritative task records; runtime claims require evidence.


### Architecture asset production — 2026-12-01
- ARC-001 Rev 2.1: implemented, conditional approval; reported 16 × 24 × 3 studs, 1,540 triangles, bottom-center pivot.
- ARC-002: director accepted integration; Blender Rev 1.1 reported 1,214 vertices / 2,424 triangles, 16 × 24 × 3 studs, 11-stud clear opening, one atlas/UV, 2048 master and 1024 optimized PBR. Integrated asset IDs and checkpoint remain unverified.
- Batch 001: ARC-003–005 production briefs ready; Blender stages A–D authorized as a batch, consolidated review required before Roblox integration. Completion not yet reported. Targets/max triangles: 800/1000, 1800/2200, 2800/3500 respectively.
- ARC-001B pillarless wall and ARC-002B independent arch span deferred; preserve existing approved assets.

## Latest Phase 2.2.1 decisions
Creative Director design approval for EVN-2.2.1-PLAN-rc1 v75: compact 12-structure village; ARC ancient ruins/monumental architecture; opening inside inn; catastrophe impact pending existing lore review; departure directly from catastrophe site (remove separate Zone D requirement and R46 standalone threshold from immediate backlog); optional travelling merchant later in Nexus; three main encounters and one optional; ARC-002 Rev1.1 2424-triangle exception approved, registry and fixture corrections required. Recommended start room 16x18 remains technical recommendation. Independent verification outstanding; rc1 screenshots reviewed, spatial revision approved; Phase 2.2.2 not authorized.

## Approved R2 superseding scope
See design/PHASE_2_2_1_R2.md and issue #49. Expanded experience and layout revision authorized, 220×180 village and 600×800 forest trial targets, 2–3 minute direct traversal, 35–45 minute main chapter. Preserve 12 structures, three main and one optional fight, direct catastrophe departure. Correct #43/#48; independent audit and director approval before 2.2.2. Exact catastrophe lore pending.


## Director-approved narrative amendment
Chapter 1 quests and pacing are incomplete and provisional. Continue reversible R2 planning; permanent 2.2.2 construction requires finalized Chapter 1 narrative requirements and revised layout approval. Reconcile before independent audit. Core gameplay systems now planned in 2.4.1, after combat and before UI; see design/CORE_GAMEPLAY_SYSTEMS.md, issues #50–57. No implementation authorization yet.


## ARC integration director decision — v90
Reported EVN-2.1.0-rc4, script fingerprint a7832588. ARC-001–009 integrated, 9/9 registry and 23/23 geometry checks reported. Director holds integration approval pending independent audit. ARC-005 geometry approved; functional doors deferred. ARC-009 ordinary railings jumpable. R3 reversible narrative reconciliation may proceed using v90 recovery baseline; no permanent construction. Verify actual world/lighting/manifest and script count. Real-device performance unverified; multipart collision tolerance 0.25 studs requires audit. #59 camera clipping, #58 stamina investigation remain open.


## Latest R3 director approval (supersedes conflicting earlier planning)
# R3 Creative Director decision register — 2026-12-01

All 17 decisions approved. None pending in this package. Supersedes conflicting R1/R2 proposals. Narrative baseline v1.0 at e3364456dd4ca5c9a80463b6f2bb05c67cb8fc3a. R3 planning fixture EVN-2.2.1-R3-PLAN-rc1, reported v96; production EVN-2.1.0-rc4, scripts a7832588 / 35, world 83a05f90, lighting de4a5f38, manifest 34838fa0. These are implementer-reported, not independently verified.

- D-01: Bedroom 18×22 interior, DOM 20×24 timber footprint, 14-stud clear height. Retest after camera correction.
- D-02: Replace fountain with Unfading Flame.
- D-03: Relocate Forgotten Watchpost to Upper Whisperwood; optional ruins named Collapsed Lookout.
- D-04: Retain Lantern Tower as bell tower and navigation landmark.
- D-05: Repurpose existing cottage as small infirmary; maintain 12 structures.
- D-06: Tavin Reed travelling merchant stall; no permanent marketplace.
- D-07: Remove wildlife pen; controlled class-specific training exercises.
- D-08: Unique ancient sealed doorway with magical activation; do not repurpose ARC-005 wooden doors.
- D-09: Partially ruined vaulted ceiling; central fracture chamber exposed to sky.
- D-10: Approve Remembrance (memory echoes and anomaly detection), Erasure (telegraphed hazards and collapsing paths), Displacement (hidden System manifestation, emergency passage and direct Nexus transfer). Detailed mechanics, timing, VFX and implementation remain separate design work. Localized Sanctuary Fracture; village survives; no boss or automatic power advantage.
- D-11: Quest-state-driven NPC positions and schedules.
- D-12: Old Ward Gate, Forgotten Sanctuary, Forgotten Watchpost, Collapsed Lookout.
- D-13: Targeted #59 camera correction authorized after Audit 006.
- D-14: Server-side #58 stamina correction authorized only if Audit 006 confirms bypass.
- D-15: Maintain #60 ARC integration hold; require asset-specific collision tolerances and independent verification.
- D-16: DOM-001–005 isolated integration batch authorized after audit.
- D-17: Stylized child NPC Finn Bellwyn at approximately 75–80% adult height; include in festival.

## Gates
Audit 006 remains pending. R3 report: 12 main quests, 5 side quests, 5 discoveries, 55 reservations, 70 asset requirements; MQ12 detailed design blocked. Registry 66/66 and fixture 40/40 reported, not independently verified. #58 normal input drain reported correct; MoveTo artifact and latent authority gap require independent investigation. #59 shoulder-side camera clipping reproduced by implementer. Asset backlog status must be reconciled with current asset session before commissioning duplicate work.

No technical acceptance, issue closure, publication, spending, live data, permanent construction or Phase 2.2.2 authorization follows from this creative approval. Preserve R1/R2 and production baseline. Targeted corrections and independent verification precede final planning lock.


## Audit 006 — R3 conditional planning acceptance
Reported v96, recovery v90; independently matched rc4 a7832588 (35 fingerprinted/37 authored), World 83a05f90, Lighting de4a5f38, manifest 34838fa0. Cloud history 403; no audit save. R3 55 inert reservations, 12 MQ/5 SQ/5 discoveries mapped; full route and MQ12 pending. #48 and #58 closed in tested scope; published cleanup deferred. #59 high, #61 sprint accounting (client exploitability unverified), #43 per-asset collision bounds, #62 manifest coverage, #63 documentation corrective batch. #49 open conditional; #60 ARC-003–009 hold remains. ARC-005 approved geometry, ARC-009 jumpable. DOM-001–005 isolated integration authorized after audit; recommend sequential after corrections and verification. No permanent construction until gate approval. Bedroom director-approved 18×22 interior, 20×24 footprint, 14 clear height; retest after camera correction. Audit screenshot capture white 3D layer, device rendering unverified.

## D18–D22 — approved after rc5 implementer report
- D18: Stop stamina consumption when sprint movement is blocked; preserve accepted movement accounting.
- D19: Allow up to two eligible camera fade layers when necessary, subject to protected geometry checks.
- D20: Forgotten Watchpost beacon access via interior staircase.
- D21: Widen outpost side-door aisle locally and retest traversal.
- D22: Conditional ARC and DOM visual fade eligibility; protected geometry exclusions and integration verification mandatory. ARC-001/002/003/004/005/008 proposed policy is conditional, not blanket permission; DOM-001–005 require integration tests.

All 22 director decisions approved. New decisions are not yet implemented or independently verified. Audit 007 first examines unchanged v103 / EVN-2.1.0-rc5, recovery v97, script 2801aa78 (36 fingerprinted/38 authored), world 83a05f90, lighting de4a5f38, manifest v2 34c84910 (historical v1 34838fa0). Implementer reports 3 PARTIAL, 6 UNVERIFIED, 0 FAIL. Follow-up implementation after audit; ARC hold, DOM isolated integration gate and permanent construction lock remain. Bedroom 18×22 / 20×24 / 14 retained. No issue closure or publication authorized.

## Audit 007 disposition
rc5 v103 reported; independently matched 2801aa78, 36/38 scripts, world 83a05f90, lighting de4a5f38, schema2 34c84910. Cloud provenance 403. #43/#62/#63 closed independently verified scope. #59 open A007-01 protected ancestor bypass, A007-02 excessive fading, A007-03 no-clear-sample obstructed eye. #61 original regression corrected, D18 and exclusion tests remain. #49 conditional bedroom retained, D20 stair and D21 aisle, continuous route unverified. #60 ARC hold retained, DOM conditional. Planning lock and permanent construction rejected. Next targeted corrective batch D18–D22 and camera defects, then focused independent verification. No release authorization.

## Functionality-first direction
Director deferred remaining Audit 007 corrections to prioritize a functioning game. Keep #59/#61/#49/#60 open, D18–D22 approved, Audit 008 deferred. Preserve audit verdicts and ARC hold; protected camera boundaries required before restricted content goes live. Recommend core gameplay systems vertical slice next, subject to explicit phase authorization.

## Director construction authorization
R3 accepted as working layout; ARC-001–009 hold released for ordinary construction; Phase 2.2.2 authorized. Audit 007 technical findings retained, outstanding bugs deferred. Start native terrain and Lumen's Rest landscape while domestic assets are produced. D20/D21 remain construction requirements; protected camera boundaries must be corrected before restricted content goes live. No publishing or spending authorized.

## Batch 01 director acceptance
EVN-2.2.2-b01 reported v109, scripts 33616d78 (37/39), terrain layout 812e28d0. L1 functional accepted on screenshots and implementer report; no independent audit. Chapter 1 terrain at (24000,0,0), fallback/default spawn unchanged. Batch 02 infrastructure and domestic assembly authorized, Bellwyn Inn first. Defer visual boundaries/cliffs/water/grass/waterfall/sightlines, bridge replacement, real-input/dodge and performance checks. Follow design/ACCELERATED_PRODUCTION_STANDARD.md; no desktop control, publication or spending.

## Combined construction authorization
Director authorizes Batch 02A infrastructure and irregular peripheral terrain refinement plus Batch 05A ancient ruins (Watchpost, Collapsed Lookout, Sanctuary) using ARC-001–009. No DOM assets integrated; defer domestic assembly until integration. Preserve R3, D20 interior stair, D09 open-sky chamber, unique sealed doorway reservation, MQ12 gameplay deferred. L1 functional, accelerated production, no desktop control or publication/spending.


## Director sequencing decision — 2026-12-02

Director decision 2026-12-02: Finish Lumen’s Rest (DOM integration, approved village architecture, essential interiors and environmental detailing), then pause further map construction including Whisperwood and sanctuary expansion. Preserve existing terrain and ruins. Prioritize standardized R15 rig, six starter weapons and Tier 1 armor sets, shared equipment/combat framework, Swordsman reference class then remaining five starter classes, animations, VFX and initial balance. UI may continue in parallel. Resume map expansion only after class milestone review and director authorization. This changes sequencing, not phase completion or import authorization.


## Gameplay-first pivot — director approved

Director-approved gameplay-first pivot (2026-12-02): finish and validate the currently active DOM integration, save a safe checkpoint, then pause permanent map construction (including unfinished Lumen’s Rest), environmental asset production and visual world refinement. Preserve existing assets, terrain and ruins. Supersedes the earlier finish-Lumen’s-Rest-first sequencing. Core Gameplay Alpha priorities: standardized R15 and character persistence; shared combat; six starter classes with weapons and Tier 1 armor; inventory/equipment/loot/economy; progression; enemies and bosses; quests and multiplayer; functional UI, security and QA throughout. Use isolated internal greybox Development Grounds. Resume permanent world production only after Alpha acceptance and director authorization. No new Studio assignment, publication or spending authorized by this roadmap change.


## VB001 r2 integration handoff

VB001 integration stabilization reported complete: EVN-VB001-b01 r2, Studio v157, scripts 6a088f78 (89), manifest v2 57516d18, recovery v154/7d594eea. 156 DOM masters, 165 total registry masters, eight isolated reference buildings. F-1 mesh collision exceptions retained; F-2 rotation documentation corrected; four C7 shutters capped at 145 degrees; D-46/D-47 unsupported combinations rejected; five door states supported; DOM fading disabled. Reported tests: registry 165/165, assembly 34/34, 174 shutter sweeps no contacts, door states 13/13, porch walks 8/8, Phase 3A 64/64. Terrain bf1350e8 unchanged. Client FPS, texture memory, real E interaction and live camera remain unverified. No publication or new uploads in r2. Implementation complete as reported; Creative Director explicitly accepted r2 on 2026-12-02 as the locked domestic checkpoint with deferred runtime verification. Independent verification not established. Village Batch 001 integration workstream closed by director acceptance; no closure of deferred defects or authorization to publish. Core Gameplay Alpha is the active development priority. Permanent map production paused; Core Gameplay Alpha next.

## Director decision — item rarity (2026-12-02)
Transcendent replaces Mythic as highest rarity; approved Prismatic gradient #FF5470 → #B86BFF → #547DFF → #54DFFF → #FFE58A. CGA-02 uses existing UI-D item presentation; canonical standard in design/CORE_GAMEPLAY_SYSTEMS.md. Implementation pending; no Studio changes authorized by this decision.

## WPN-001 Stage C director acceptance — 2026-12-02
WPN-001 Ashbound Longsword Stage C director-approved: 1,334 triangles, 4.98 studs, one 1024 × 1024 PBR set, one material, unchanged geometry and four attachments as reported. No further visual revisions. Stage D export/reimport and packaging pending; Roblox fit, lighting and animation checks remain pending. No Studio integration or independent verification.

## Class equipment export policy — 2026-12-02
Director decision: export starter equipment in complete class packages (approved weapon(s) plus full starter armor set), not individual weapon releases. WPN-001 Stage C remains approved; Stage D final export held until Swordsman armor is approved. Preserve modular individual equipment meshes, textures, icons and attachment manifests; validate against standardized R15. No production animations or Studio integration authorized by this decision.

## CGA-01 acceptance and CGA-02 authorization — 2026-12-02
CGA-01 r2 director-approved: EVN-CGA01-b01 v170, fingerprint 548938b0, 97 scripts; recovery v165 preserved. Standard R15 5.64 studs, armored envelope 6.20, shared A/B skeleton, rigid modular armor, EVN-RIG-R15-r1. Reported 71/71 character, 64/64 Phase 3A, 34/34 village, 21/21 rig checks and local two-client test. Independent audit, live persistence/filtering and real devices remain unverified. Deferred CGA-03-D01 elevated hits, weapon poses, steep slopes, existing village doors, fabric and old preview cleanup. WPN-001 OffhandGrip discrepancy requires reconciliation; no geometry change authorized.

CGA-02 authorized: shared item registry, per-character inventory, equipment, gold, existing UI-D Character and Inventory integration, six-tier rarity, isolated persistence mocks and security regression. CGA-06 retains loot, economy expansion and crafting. Model-derived icons mandatory for each finished modeled item and each class export; proposed 512x512 transparent PNG master, consistent framing/lighting, production materials, item-ID naming; rarity and equipped badges separate UI overlays. Reuse icons across item surfaces; placeholders explicitly temporary. No production animations, map changes, publishing, spending or live persistence activation.

## CGA-02 r2 director authorization
CGA-02 v182 (751cb088, asset manifest 57516d18) implementer-reported 311/311 suite checks; multiplayer pending. Director authorized r2 refinement, not final acceptance: defer combat stat application to CGA-03; two expandable accessory slots; approved production icon uploads only, no temporary uploads or Robux; static character preview; eight desktop columns responsive smaller; enlarge inspection and pin actions, hide/restore gameplay HUD; complete multiplayer and regression, preserve v182. Development Team owns model-derived icon pipeline and interactive inspection. No live persistence, publication, map or CGA-03 work.

## Shared knowledge infrastructure — director approved 2026-12-02
Director approved PR #64: GitHub `tranandrew21/evernight` (branch `main`) is the single source of truth for all Evernight workstreams; Obsidian is optional. Every Claude session follows root `CLAUDE.md` (sync, read `docs/shared-context/DOCUMENT_INDEX.md`, `CURRENT_BUILD_STATE.md`, `ACTIVE_DEVELOPMENT_LOCK.md`, `DEVELOPMENT_STANDARDS.md`, task specs; record the commit SHA). Game Design Bible register: `docs/game-design-bible/GAME_DESIGN_BIBLE.md` (consolidation, no new design). Balance dataset: `docs/game-balance-studio/evernight-balance.json`, extracted verbatim, still DRAFT v0.1.0 (no balance values approved by this decision). Missing dependencies registered in `docs/shared-context/MISSING_DOCUMENTATION.md`: class ability specifications, hotbar capacity, class resources, Awakening mechanics, status effects, XP curve, consumable effects; the CGA-03A Combat Design Bible is still to be written. Open director decisions: repository visibility (currently public) and migration of local-only Development reports. No Studio, Blender, gameplay or balance changes.

## UI-I readiness accepted and implementation decisions — 2026-12-02
Director accepted the UI readiness assessment. Order: System Menu QoL & responsive layout pass (issue #36), then UI-I Gameplay HUD, as two separately reviewable checkpoints, each with recovery saves, regression tests and screenshots. Decisions: six configurable ability slots (empty or inactive when unavailable); three independent consumable slots Z/X/C; session-only consumable assignments with an architecture ready for per-character persistence; neutral crest until Awakening exists; hide unsupported class resource bars and inactive status-effect containers; Guild/Party chat tabs visible but disabled; use the implemented XP progression (Shared.Config XPToNext floor(80*level^1.55), max level 30) as implemented development values, not approved balance; suppress conflicting hotbar input during dialogue and other UI states; placeholders match the approved visuals with no Coming Soon / Not Implemented / debug labels in normal gameplay; modular data-driven components. Placeholder amendment: implement placeholders for anything not yet implemented. Start condition: no Studio changes until CGA-02 r2 approval and a formal Studio ownership transfer are recorded. Once authorized, proceed under the approved specifications without further approval for these decisions.

## CGA-02 r2 director approval and Studio handoff — 2026-12-02
Director approved CGA-02 r2 (Checkpoint 1): EVN-CGA02-b01 r2, Studio v187, fingerprint c95115d0, 110 scripts, asset manifest 57516d18; recovery v182 / 751cb088. This is the UI development baseline.

**Implementer-reported content:**
- Item systems: server-authoritative item registry; six-tier rarity; per-character inventory (40 slots, development configuration); equipment (7 slots + 2 accessories); per-character Gold with transaction ledger.
- UI: Character and Inventory tabs (8-column responsive grid, fixed action footer); gameplay HUD hidden while the System Menu is open.
- Icons: production icons uploaded for WPN-000 and WPN-001 (WPN-001 not registered or grantable until the Swordsman package is approved); temporary test icons not uploaded.
- Values not approved: equipment stats displayed only (combat integration in CGA-03); Studio-only test items carry placeholder values that are not approved gameplay values.

**Reported tests:**
- Regression: 95/95, 47/47, 71/71, 38/38, 26/26, 34/34.
- Two-player Studio validation.
- Persistence evidence is simulated.

**Unverified:** live persistence, live migration of player records, live filtering, the full desktop resolution set (2560 × 1600, 3440 × 1440, 3840 × 2160, continuous resizing), devices, independent audit.

**Handoff:**
- Main Development released Studio.
- Ownership transferred to UI Development: System Menu QoL & responsive pass (issue #36, also covering the CGA-02 inventory responsive gaps), then the UI-I Gameplay HUD.
- CGA-03 not started; it needs a director instruction and a recorded transfer back.

## Director priority correction — UI-I first (2026-12-02)
UI-I Gameplay HUD is the immediate development priority. The System Menu QoL & responsive layout pass (issue #36: QOL-UI-001–005, BUG-UI-001) is deferred to the backlog: it was not started and no Studio changes were made for it (UI Development had only done read-only audits). UI-I proceeds with the approved concept artwork, the master specification, placeholders for unavailable systems and all twelve implementation decisions; no scope beyond UI-I. Studio owner: UI Development. Baseline: CGA-02 r2 v187 / c95115d0 (verified).

## ARM-001 Rev 1.4 geometry and Stage C director approval — 2026-12-02
Director approved ARM-001 Swordsman Recruit Set **Rev 1.4 geometry** and **Stage C materials and textures**. The visual direction is accepted as the Tier 1 Swordsman Recruit Set.

**Asset content (Asset Team, implementer-reported):**
- 33 rigid modular meshes, 5,500 tris.
- One shared 2048 PBR set: BaseColor sRGB; Normal, Roughness and Metalness Non-Color.
- Corner-wrap geometry with textured underarmour at the zero-clearance contact faces.
- Armour ↔ armour elbow flexion clean to 100°.

**Director decisions:**
- The corner-wrap geometry and the textured underarmour approach are accepted.
- The current movement envelope is accepted **for Blender asset completion only**. Remaining movement defects stay in the ARM-001 defect register for production animation and Roblox integration validation. **The armour is not to be described as clipping-free.**
- **Gloves were previously proposed for removal as an independent equipment slot (superseded by the Hands/Gloves director amendment below)**, subject to reconciliation with the approved equipment schema. The CGA-02 schema still lists Gloves, mapped to the ARM-001 Hands piece (bracers). The glove appearance is kept through the body texture system.
- Cloaks stay excluded from this set.
- Weapon stowing and body-appearance integration are deferred to their gameplay workstreams.
- Final inventory icon pass authorized: rendered from the approved models, mannequin-supported where open inner geometry would show, consistent framing, lighting, orientation, transparent background and size, one per actual approved item, no AI-generated artwork.

**Still pending:** Roblox integration, production animation, runtime compatibility validation, export, uploads. None of these is authorized by this decision. Independent verification not established.

**Repository policy:** local source assets and internal reports are not uploaded to this public repository without explicit authorization.

## ARM-001 final inventory icons director approval — 2026-12-02
Director approved all five ARM-001 inventory icons as delivered: Helmet, Chest, Hands-slot bracers, Legs, Boots.
- Format: EVN-ICON-r1, 512 × 512 transparent PNG, mannequin-supported presentation.
- The existing lighting, highlights and bracer framing are accepted. This **supersedes the earlier icon revision request on PR #68**: no relighting or re-arrangement.
- Approved geometry, materials, textures and icons are preserved (locked). The icon masters stay local; they are not uploaded or registered.

**Glove-slot reconciliation** (the Gloves slot vs the texture-based glove look; the Hands-piece item id and the icon file name, provisionally `ARM-001_HANDS_ICON.png`):
- recorded as a **pending Development task** (issue #52 scope);
- **not an asset-production blocker**;
- it must be resolved before that item is registered.

**Defects:** all deferred animation, clipping, stowing and runtime-compatibility defects remain open in the ARM-001 defect register.

**Swordsman collection:** prepared for the next authorized gate, collection export (Stage D). Export, Studio import, uploads, production animation and environment production are not authorized by this decision.


## DEV-01 — Developer Console & Playtest Tools — Director authorization 2026-12-02
Schedule immediately after UI-I Gameplay HUD acceptance and Studio ownership handoff, before CGA-03. Do not interrupt active HUD work. Studio-only F8 console: enable isolated Development Grounds, teleport to registered safe destinations, grant registered items, test level/class/gold, restore health/stamina, spawn registered enemies, supported quest controls, combat debugging and clean test reset. Unimplemented dependencies disabled. Server validation, mock/session-only data, no published-server access, no live persistence, no publishing/spending. Require recovery checkpoint, real-input playtest, negative security tests and regression before acceptance. Permanent map remains paused.

## Swordsman collection Stage D export — 2026-12-02 (director-approved)
**Director authorization:** Stage D collection export for the Swordsman collection, with 1024 delivery textures from the locked 2048 ARM-001 masters (2026-12-02).

**Asset Team report (implementer-reported):**
- **Six FBX files.**
  - WPN-001, with `Grip`, `TrailBase`, `TrailTip` and `GripOffhand` empties (spec name), added in a separate export file.
  - ARM-001 Helmet, Chest, Hands-slot bracers, Legs and Boots, each with its per-MeshPart Mount empties (EVN-EQP-ATT-r2).
  - FBX settings are the same as ARC/DOM.
- **Reimport:** vertex-identical to the locked sources; triangles exact (ARM-001 5,500; WPN-001 1,334).
- **Empties:** positions exact. Orientations come back with Blender's constant FBX empty-axis turn, so Development builds Attachments from the manifest's Roblox values.
- **Textures:** one shared 1024 ARM-001 set (70.4 px/stud), palette and PBR validated on every texel.
- **Fit:** collection fit rendered on EVN-RIG-R15-r1.
- **E-2 hand on grip:** 0.0044 to the guard-side end, 0.0003 to the pommel-side end. Runtime acceptance belongs to Development.
- **Integrity:** locked sources unchanged (ARM-001 43/43, WPN-001 25/25, rig 6/6).
- The package stays local: it is not added to this public repository.

**Status: director-approved 2026-12-02** (Stage D export accepted; recorded via PR #71).
- Not uploaded, imported or registered.
- Hands-piece item id: pending Development task (D-38).
- Deferred animation, clipping, stowing and runtime defects are preserved; the set is not clipping-free.
- Roblox integration, production animation and environment production are not authorized.


## CHAR-01 — Original Clothing Compatibility — Director approved 2026-12-02
Amends prior CGA-01/CGA-02 clothing removal rule only. Retain classic Roblox shirts/pants; fallback civilian clothing if unavailable. Evernight customization and standardized EVN-RIG-R15-r1 unchanged; external accessories, layered clothing, body packages and animation packs remain excluded. Preserve original clothing IDs per character; chest/leg equipment substitutes corresponding Evernight underarmour textures, unequip restores original clothing. Verify actual texture layering and partial equipment coverage before implementation; no rig or armor geometry changes authorized. Validate creation, previews, equip/unequip, respawn, character switching and mock persistence. Schedule alongside DEV-01 after UI-I acceptance and before CGA-03; no interruption of active HUD or asset work, no live persistence or publishing.


## CGA-03 consolidated batch scheduling amendment
Director requested merging DEV-01 (#69) and CHAR-01 (#73) into the next development stage, CGA-03 Shared Combat Engine, after UI-I acceptance and Studio handoff. Supersedes separate pre-CGA-03 batch scheduling. Internal order developer tools, clothing compatibility, shared combat per completed Combat Design Bible, equipment/HUD integration, prototype validation. Two checkpoints L1 functional and L2 visually complete. Preserve security and appearance requirements, production class-specific animation and finished Swordsman integration remain CGA-04. Review actual Bible before drafting implementation instructions; no interruption of HUD or asset work, no concurrent Studio writers, publishing or live persistence.

## Combat Design Bible (CGA-03A) — Director approved 2026-12-02
Director statements to the Animation Design session: "The combat design bible has been approved." and "the new combat bible has been approved." Applies to COMBAT-001 Revision 2.1 in the Command Center (`index.html` → `section#combatBible`, 15 chapters, 13/13 decisions). The Command Center records the approval in `d337e37`: the six-class roster (COM-D05-B, Mage restored, from `8613b7d`) and the Mage combat design are director-approved design; their numbers remain provisional tuning baselines.
- **Gate E (combat design approval) complete** under EVN-EQP-STD-001. Gates F (combat prototype), G (animation specifications), H (production animation) and later remain separately gated.
- The Bible's own terms stand: approved directions are binding; numerical examples are provisional tuning baselines; details it marks for original-source verification still need it; Game Balance Studio stays DRAFT.
- **Not changed by this decision:** Studio ownership (UI Development, UI-I HUD), CGA-03 start (still needs UI-I acceptance and a recorded handoff), Blender ownership, publishing, spending, live persistence. Production class-specific animation and Swordsman integration remain CGA-04.
- **Animation Design:** authorized to begin AN-SWD-001 Stage A rig preflight only (read-only inspection of EVN-RIG-R15-r1, WPN-001 and ARM-001 and the Blender-to-Roblox import route; report and stop). No export, upload, Studio edits or production animation.
- **Open conflict for director reconciliation:** the draft AN-SWD-001 brief proposes a 1.0 s attack (wind-up ends 0.25 s, strike ends 0.45 s); the Bible's opening slash is windup 0–140 ms, active 140–240 ms, recovery 240–450 ms. Animation work follows the Bible unless the director decides otherwise.
- PR #70 (dependency-record registration) describes Rev 2.0 with five starter classes and is superseded on that point by Rev 2.1; reconcile it before merging.


## Hands / Gloves retention — Director amendment 2026-12-02
Supersedes earlier glove-slot removal and reconciliation instructions only. Retain existing Gloves schema slot as the single Hands equipment category for gloves, gauntlets and bracers. Preserve slot count, existing identifiers and persistence compatibility. ARM-001 locked bracers, approved icon and body-texture glove appearance remain unchanged. Development verifies mapping and equip/unequip under #52 before registration; no schema removal or extra slot. Future hand equipment may use rigid geometry or compatible appearance layers subject to normal fit and animation QA. No Studio handoff, asset unlock, export or publication authorized.

## UI-I Checkpoint 1 submitted (2026-12-02)
UI Development reports UI-I Gameplay HUD Checkpoint 1 complete: EVN-UII-b01 r1, Studio v195, fingerprint 73266298 (125 scripts: 14 new HUD modules + Tests.HudLiveFixtures; HUDController modified; server code unchanged), recovery CGA-02 r2 v187 / c95115d0, manifest 57516d18 unchanged, no uploads, development switches off. Live data for vitals, identity, compass, minimap, region, quests, General chat, consumables (server Use, session assignments) and XP (implemented development values). Placeholders per the twelve decisions. Implementer-reported tests: functional 86/86 (simulated fixtures labelled), responsive 7/7 plus a 60-size sweep, regression 38/26/34/71/95/47 all passing. Not verified: physical keys, mobile/controller, live multiplayer chat, kill-driven quest progress. Pending director review; not approved.

## UI-I Visual Revision 1.2 submitted (EVN-UII-b01 r2, 2026-12-02)
Director reviewed r1 and withheld final Checkpoint 1 approval pending Revision 1.2. The director's Revision 1.2 reference image (`docs/concept-art/UI-I_REVISION_1.2_REFERENCE.webp`) is authoritative for UI-I and supersedes the 1.0 concept where they differ. Decisions recorded by the directive: 4 ability slots (1–4) plus a gold Ultimate (R); 2 consumable slots (Z, C), X consumption removed and existing assignments reconciled; X becomes a weapon-stance indicator (inactive until the combat system supplies stance state; no simulated stance changes); minimal 8×8 ivory aiming dot (#FFF4DC, outline #80663E) hidden when aiming is unavailable; class resources data-driven per Combat Design Bible Rev 2.1 and hidden until authoritative state exists; Guild/Party chat stay placeholders; System Menu QoL remains deferred; shared Crimson theme token not changed.
UI Development reports: EVN-UII-b01 r2, Studio v200, fingerprint 1ff29908 (127 scripts: 2 new HUD components, 15 modified; server code unchanged), recovery r1 v195 / 73266298 and approved CGA-02 r2 v187 / c95115d0, manifest unchanged, no uploads, switches off. Implementer-reported tests: layout/bindings 37/37, reconciliation 4/4, visibility 17/17, real keyboard input (X inert, Z/C consume, 1 and R reach the ability handler, chat typing does not trigger hotkeys), 7/7 resolutions plus a 72-size sweep, regression 311/311, 60 FPS in Studio. The r1 "raised HUD" at 4K was an emulation artefact, not an anchoring fault. Not verified: mobile/controller, real-device performance, two-client chat. Pending director review; not approved.

## UI-I mandatory layout corrections submitted (EVN-UII-b01 r3, 2026-12-02)
The director identified three visual defects in r2 and made their correction mandatory for UI-I Checkpoint 1 approval (not deferrable as QoL):
1. The ability bar's oversized outer frame.
2. The centre diamond intersecting an ability slot.
3. The health and stamina bars extending into the diamond portrait.

The director also set a permanent HUD spacing standard: decorations may cross only their own frame borders; nothing is hidden with ZIndex; validation uses rendered bounds.

UI Development reports EVN-UII-b01 r3, Studio v204, fingerprint fac50648 (128 scripts; new HUD.HudLayoutAudit; AbilityBar, Vitals, HudConfig, HudRoot modified), recovery r2 v200 / 1ff29908, switches off, no uploads:
- Ability frame 388×97 with 12/12 side padding.
- Diamond centred (0.00 px) and 5.1 px clear of the slots and state rings.
- Info column 9.6 px clear of the portrait, with aligned left edges.
- Rendered-bounds audit 80/80 across resolutions and fixture states, plus 128/128 resize sizes.
- Regression 311/311; 60 FPS.

Pending director review; not approved.

## UI-I Gameplay HUD Checkpoint 1: director-approved (2026-12-02)
The director approved UI-I Gameplay HUD Checkpoint 1: EVN-UII-b01 r3 / Studio v204 / fingerprint fac50648. It is now the approved development baseline (recovery r2 v200 / 1ff29908; previous approved baseline CGA-02 r2 v187 / c95115d0).

The permanent HUD standards from the UI-I spec amendments remain binding for all future UI development:
- Rendered-bounds spacing and non-intersection; no ZIndex concealment.
- Responsive layout: 1920×1080 reference; scale clamp 0.75–1.5; safe-area anchoring; required desktop resolutions and continuous resizing.

Outstanding UI-I Checkpoint 2 requirements and unimplemented combat integrations are preserved in docs/shared-context/CURRENT_BUILD_STATE.md:
- Checkpoint 2 verification: mobile/controller, real devices, multiplayer chat, kill-driven quests, HUD persistence.
- Unimplemented integrations: abilities/ultimate, class resources, weapon stance, status effects, Awakening, consumable cooldowns, quest categories, Guild/Party.

The Character page level/XP discrepancy is logged as BUG-UI-002 in the deferred System Menu backlog (issue #36).

UI Development released Studio; ownership awaits the next director-authorized handoff. No System Menu QoL, further UI development or combat implementation is authorized.

## CGA-03 — Director authorization and Studio handoff (2026-12-02)
Director explicitly approved consolidated CGA-03 Shared Combat Engine including DEV-01 (#69) and CHAR-01 (#73), and requested Studio handoff and roadmap update. Main Development is assigned Studio from approved UI-I r3 v204 / fac50648 (128 scripts, manifest 57516d18). Verify baseline and exclusive access before edits. Internal order DEV-01, CHAR-01, shared combat per COMBAT-001 Rev 2.1, equipment/HUD integration, prototype validation. Checkpoint 1 L1 Functional then Checkpoint 2 L2 Visually Complete; no automatic acceptance. Rev 2.1 six classes and approved HUD 1–4/R, Z/C, X stance supersede PR #70 Rev 2.0 assumptions. Numerical baselines provisional; verify unresolved original-source details. CGA-04 production class animation and finished equipment integration, UI-I Checkpoint 2, System Menu QoL and permanent map remain deferred. No publication, spending, live persistence or concurrent Studio writers. Implementation not yet started.

## CGA-03 Checkpoint 1 submitted for director review (2026-12-02)
Main Development submitted **EVN-CGA03-b01 r1 / Studio v216 / `ffc907c0` (138 scripts)**. Asset manifest v2 `57516d18` unchanged; switches saved off; not published. Recovery: v213 / `24a09be8` (internal) and approved baseline v204 / `fac50648`. **Pending, not approved.**

Implementer-reported scope (not independently verified):
- **DEV-01 (#69):** F8 console, Studio only, registered commands only.
- **CHAR-01 (#73):** original classic clothing stored per character, with armour layer substitution.
- **Shared combat engine** per COMBAT-001 Rev 2.1 (Swordsman reference chain as engine fixture).
- **Equipment statistics** applied to combat.
- **HUD providers:** stance, class resource, status. The Mage "Proposed" label is removed; Crimson token unchanged.
- **CGA-03-D01:** fixed with an exact volume.

Implementer-reported results:
- regression 414 / 414;
- two real Studio clients: 22 / 22 plus 10 / 10 respawn and disconnect checks;
- real-client remote forging rejected.

During the two-client run a riposte-record cleanup gap on player departure was found and fixed. The fix was regression-tested solo; **the director waived the two-client rerun** (2026-12-02).

**Gaps and provisional values:**
- Missing approved fallback clothing and underarmour assets.
- CHAR-01 texture coverage not visually verified.
- MMB lock-on not real-input tested.
- Every value absent from the Bible is a labelled `PROTOTYPE_FIXTURE` awaiting director values.

Work stopped for director review. Checkpoint 1 subsequently received **conditional L1 director acceptance** on 2026-12-02. CGA-03 Checkpoint 2 L2 is authorized; Main Development retains exclusive Studio ownership after the handoff. Before final CGA-03 signoff, test MMB lock-on with real input, verify classic clothing/partial armor textures and approved fallback/underarmour assets, rerun two-client riposte disconnect cleanup, and obtain independent QA. Neither a skipped test nor the implementer's tests count as independent validation. Issues #69 and #73 remain open; no publishing or live persistence.

## CGA-03 director playtest follow-up
Director reports MMB targeting works; basic real-input check passed by director, polish and edge-case validation remain. Dodge into enemy climbs over enemy; targeted collision correction required. F8 console did not open for director; verify both Studio attributes and input initialization. Director requests default shirt/pants; fallback approved in principle, universal replacement versus original-clothing preservation requires clarification. No independent verification or final acceptance.

Director follow-up: F8 console activation now works in personal Studio playtest. Supersedes earlier activation concern; remaining DEV-01 acceptance and independent security verification still open.

Director playtest defect #88: attack input with no weapon in hand triggers attack and VFX. Correct client prediction and server weapon/stance validation in CGA-03 CP2; damage and exact stance reproduction unverified. No unarmed combat or auto-draw scope expansion.

Director playtest defect #89: repeated overhead swing interrupts normal combo, especially during break. CP2 investigate combo/action sequencing, riposte eligibility and animation reconciliation; exact cause unverified.

## Character creation — Marketplace asset direction
Director authorizes using curated free Roblox Marketplace hair and face assets instead of custom modeling. Verify in-experience usage permissions, availability, moderation, R15 compatibility and helmet clearance before integration. Use server-approved asset ID whitelist; no arbitrary asset imports. Proposed initial 16 hairstyles and 12 faces, recoloring only where supported; counts and specific assets not approved. Existing clothing-preservation contract remains pending explicit clarification; default civilian shirt/pants fallback. No purchase, upload or Studio implementation authorized by this design decision.

## Binding director clarification — CHAR-01 clothing
Director explicitly reconfirms CHAR-01 clothing policy: preserve player's original classic Roblox shirt/pants at character creation and whenever corresponding armor is absent; armor substitutes compatible underarmour and unequip restores original clothing. Default Evernight civilian clothing is fallback only. Remove interfering external accessories, layered clothing and incompatible body packages; curated approved Marketplace hair/faces allowed. This resolves all earlier pending clothing clarification statements and supersedes any default-outfit-only proposal.

## CGA-03 Checkpoint 2 submitted for director review (2026-12-02)
Main Development submitted **EVN-CGA03-b02 r1 / Studio v239 / `7d0a1c70` (141 scripts)**. Asset manifest v2 `57516d18` unchanged; switches saved off; not published. Recovery: v218 (identical scripts to CP1 v216). **Pending, not approved; implementer-reported, not independently verified.**

Defect corrections (root causes):
- **#86:** the dodge probe excluded enemies, and the roll pose swept the rig through the floor. Fixed with a body probe, a dead stop and a pose-only lift. Open residual: a charging Thornwolf can lift a stopped player after a shortened roll (failing test C2-07b; #86 stays open).
- **#88:** client presentation only refused "Sheathed", and scheduled VFX survived rejection. The server already rejected these requests; a mid-swing unequip still damaged and is now cancelled.
- **#89:** the riposte was not target-bound or single-use, and client chain prediction never reset after a pause. The overhead animation was not replaced.

Other changes:
- **CHAR-01:** a CP1 coverage defect is fixed (armour showed the original layer). The default fallback slot was added in line with the binding clothing clarification. Draft templates are with Asset Production; not approved, not uploaded, not visually complete.
- **Ch12 presentation:** localized hitstop and confirmed-hit feedback, with reduced shake.
- **Tests:** 450 / 451 (414 baseline intact).

**Director instruction (2026-12-02):** multiplayer validation is pushed back until multiplayer functionality is implemented. All two-client CP2 checks are deferred, not performed: the riposte-disconnect retest, the defects with two clients, and replication.

Work has stopped for review. Issues #69, #73, #86, #88 and #89 stay open.

## CP2 director acceptance
Director conditionally accepted CP2 as working development baseline v239 / 7d0a1c70 (141 scripts); not full L2 or final CGA-03 acceptance. #86 residual C2-07b remains failing; #88/#89 corrections accepted for development, independent verification pending; #69 F8 and MMB basic functionality director verified; #73 assets pending. Two-client tests deferred until CGA-10 multiplayer. All five issues remain open. No new Studio assignment authorized.

## EVN-STD-AI-001 standards and agent workflow infrastructure submitted (2026-12-02)
Documentation-only assignment (director-approved). Submitted for director review; **pending, not approved**. Reconciled at `main` `3b1fe79`.

**New records:**
- `docs/shared-context/STANDARDS_REGISTRY.md`: 16 categories, one canonical location per standard.
- `AGENT_PROTOCOL.md`: EVN-STD-AI-001.
- `AGENT_ROLES.md`: 8 roles.
- `ASSIGNMENT_TEMPLATES.md`.
- `STANDARDS_RECONCILIATION.md`: reconciliation matrix, director decision register (DEC-01 to DEC-17), sync, token, validation and migration reports.
- `design/EVN-EQP-STD-002.md`: seamless armour construction, director-mandated by this assignment.

**Corrections:**
- A literal `\n\n` in `CURRENT_BUILD_STATE.md` hid the "Current development phase" heading, so role startups had silently skipped that section.
- The superseded CGA-03 CP1 build-state entry is condensed to a pointer; its follow-ups are kept.

**Not changed:** standards in open PRs #75 and #85 are indexed as PENDING MERGE, not duplicated. Local-only approved standards are indexed by name and status only; migration needs a director decision.

No Studio, Blender, asset, gameplay or ownership change.

## EVN-STD-AI-001 director approval (2026-12-02)
Director approved PR #93. Approved:
- the standards registry, with statuses as recorded per standard;
- EVN-STD-AI-001 (`AGENT_PROTOCOL.md`);
- `AGENT_ROLES.md` and `ASSIGNMENT_TEMPLATES.md`;
- `design/EVN-EQP-STD-002.md`;
- the documentation corrections.

Approving the package does **not** approve the registry's CONFIRM or PENDING MERGE entries. Director decisions DEC-01 to DEC-17 (`STANDARDS_RECONCILIATION.md` §J) remain open, and PRs #75 and #85 remain separate reviews.

## CGA-03B character creation design — CC-D01
Director approved Option B: cinematic character creator with live 3D preview, atmospheric chamber, smooth camera transitions and class previews. Separate from Chapter 1 System awakening. Design approval only; no Studio implementation, production equipment import, or new assignment authorized. CC-D02 character slots and selection pending director decision.

## CC-D01 revised — simplified character creator
Director supersedes cinematic CC-D01 Option B for current production: regular functional character creator matching existing approved UI already available to Development Claude. Defer cinematic polish. Reuse existing character/slot systems; no new slot count or monetization decision. Preserve approved appearance/clothing and six-class contracts. No permanent world changes. Scope simplification approved; implementation dispatch to follow.

## Binding CGA-03B correction — class acquisition
Director explicitly confirms class selection occurs through an in-game quest, NOT character creation. New characters begin without an assigned class; no automatic Swordsman or other default class. Creator handles appearance and identity only; existing earned classes preserved. Supersedes all prior creator class-selection instructions and proposals. Retrieve approved Chapter 1 quest contract before implementing class acquisition; no new quest implementation authorized by this correction.

## CGA-03B Character Creation & Selection submitted for director review (2026-12-03)
Main Development submitted **EVN-CGA03B-b01 r1 / Studio v259 / `87738318` (144 scripts)** on the CP2 baseline v239 / `7d0a1c70`. Asset manifest v2 `57516d18` unchanged (curated hair library outside the manifest); no uploads; switches saved off; entry flow on; not published. Recovery: v243 (identical scripts to v239). **Pending, not approved; implementer-reported, not independently verified.**

- **Flow:** the approved title and menu are reused. Title -> Main Menu -> Character Selection -> Character Creation (when the account has none) -> World Entry.
- **Creator (simplified):** Name / Body / Hair / Face pages with an interactive 3D preview; no redesign.
- **Class:** none at creation, per the binding correction. New characters are classless (`unassigned`); earned classes are kept. A server-only, one-time grant hook waits for the Chapter 1 quest; no approved quest contract exists, and the quest is not implemented.
- **Assets:** 45 curated free Roblox-created hair variants, mounted rigidly (wrap layer removed). Seven Marketplace faces are escalated for licensing.
- **Clothing (CHAR-01):** original clothing captured at creation.
- **Saved-location restore:** last valid standing spot, otherwise default spawn. A clearance false positive (character standing against a rotated prop collider) was found and fixed during validation.
- **Session-only profiles:** handled in the UI.
- **Tests:** 478 / 478 (new suite of 27). The C2-07b #86 residual passed this run but is intermittent; #86 stays open. Two-client suites not run (deferred).
- **Open:** a visual re-shoot with 3D rendering active (Studio window rendering was paused during the final captures); no in-game route back to character selection in the approved UI; classless combat values are prototype fixtures.

Work has stopped for review. Main Development holds Studio.

## CGA-03B r2 appearance correction (2026-12-03)
The director asked whether preserving the player avatar caused the face and hair problems, and then approved F1. Main Development submitted **EVN-CGA03B-b01 r2 / v264 / `6d6f6ab0`**, superseding r1. **Pending; implementer-reported.**

- **Avatar not the cause:** only the classic shirt and pants ids are read, and no HumanoidDescription is applied at runtime. The live character matches the standardized rig.
- **Root causes:**
  - the blank-description rig build received the engine's default dynamic head, whose painted face doubled every selected face;
  - r1 mounted the layered hairs rigidly, which buried them in the torso.
- **Fix:**
  - the classic R15 head mesh (built-in content) replaces the dynamic head at the same size, with attachments, joint and wrap cage kept;
  - the 45 hairs are layered again;
  - the non-forkable head-asset warning is gone.
- **Unchanged:** body, joints, armour and animation contracts.
- **Tests:** 479 / 480 (only the intermittent #86 C2-07b fails). Visual evidence re-shot.

## CGA-03B r2 conditional director acceptance
Director accepts continued development on EVN-CGA03B-b01 r2 / v264 / 6d6f6ab0, implementer-reported 29/29 creator and 479/480 regression. Authorizes narrow cleanup replacing seven unverified Marketplace faces with verified compatible assets (default fallback if none). PR #96 stays pending until cleanup and final director approval; independent audit not waived. #98 appearance fix conditionally accepted, production helmet fit deferred to CGA-04; #86 remains open, live persistence/multiplayer CGA-10, cinematic polish deferred. Original clothing and quest-based class acquisition unchanged. No CGA-04 implementation authorized yet.

## CGA-03B r3 final face cleanup submitted (2026-12-03)
Main Development submitted **EVN-CGA03B-b01 r3 / v267 / `43aead40`** (144 scripts; manifest unchanged; no uploads) for final director acceptance. **Pending; implementer-reported.**

- **Face whitelist:** the engine-bundled default face only.
- **Why no replacements:**
  - the seven r1/r2 faces are Roblox classic faces, off-sale and not public domain (economy API, 2026-12-03);
  - Roblox no longer sells classic faces (only dynamic-head bundles, incompatible with the standardized classic head);
  - the engine ships only the default face;
  - Creator Store face decals are third-party re-uploads with unverifiable licensing.
- **Saved data:** retired face indices 2–8 are reserved; stored values are repaired to the default and rejected at creation.
- **Preserved:** classic head, layered hair, UI, clothing and classless creation.
- **Tests:** Char03BTests 30 / 30; regression 480 / 481 (only the intermittent #86 C2-07b). #86 stays open in the combat backlog.
- **Deferred:** production helmet fit to CGA-04.

## Director final acceptance — CGA-03B r3 (2026-12-03)
Director accepted CGA-03B r3 / Studio v267 / fingerprint 43aead40 with engine default face only, functional layered hair, engine classic R15 head, original Roblox shirt/pants, existing title/menu/creator UI, and no class selection (class acquired by quest). PR #96 documentation merged as squash 1e0176815c7ec70db27debce5a6f67990ee746cd. Additional face art deferred to #99, no new uploads authorized. #86 C2-07b remains open/intermittent (480/481 regression), independent audit not yet established; live persistence/multiplayer deferred to CGA-10, production helmet/head fit to CGA-04; class quest specification still missing. No CGA-04 Studio work automatically authorized.

## UI-D Rev 2.0 — Arcane Manifestation authorized (2026-12-03)
The director authorized the initial implementation of the redesigned in-game System Menu (UI-D Rev 2.0, Arcane Manifestation; issue #100), subject to Studio ownership and the development lock.

**Visual reference:** the director's concept art "System Menu UI Concept (Rev 2.0) — Arcane Manifestation UI, Final Concept + Asset Package". It governs composition, ornamentation, effects and navigation. Approved Evernight UI standards govern implementation; where they conflict, the standard is kept and the discrepancy is documented.

**Direction:**
- About 72 % W × 76 % H, centred; the in-game logo is removed.
- **The SYSTEM title crest is centred on the menu** (director amendment 2026-12-03; the concept draws it off-centre).
- Six bottom diamond sigils: Character, Inventory, Map, Quests, Social, Settings. Existing pages are relocated as sub-pages.
- Three-part Character page: information, live projection with rune ring, summoning circle and particles, then equipment around a silhouette.
- Ring I / Ring II for the two accessory positions; Hands / Gloves mapping preserved.
- Accanthis ADF Std Bold and Builder Sans at the specified sizes; no blanket TextScaled.
- 150–200 ms transitions; reduced motion respected.
- Functional preservation: Tab, P, Escape, input suppression, server-authoritative data.
- First milestone: Phase A shared framework plus Phase B Character page, then stop for the initial visual review. Not Checkpoint 1.

**Preparation (UI Development):** specification and plan in `docs/ui-ux/UI-D_REV2_ARCANE_MANIFESTATION.md`.
- **Ring I / II:** presentation labels on `Accessory1` / `Accessory2`; no schema migration. A rings-only restriction is a separately authorized backend change.
- **Equipment positions:** the concept shows 8; 9 are approved. The proposed mapping (D9) awaits the director.
- **Assets:** the individual UIA PNG files were not received; UIA-013 and the silhouette are unaccounted for.
- **Concept art:** held locally until the director confirms it may be published (it shows a player character name).
- **Backlog:** QOL-UI-001–005, BUG-UI-001 and BUG-UI-002 folded in; #83 tracked separately.

**Implementation awaits a director-authorized Studio handoff; Main Development holds Studio.**

## Studio transfer to UI Development — UI-D Rev 2.0 (2026-12-03)
By director instruction, Studio ownership passes from Main Development to UI Development for UI-D Rev 2.0 Arcane Manifestation (#100).

The state was verified read-only before the transfer:
- EVN-CGA03B-b01 r3, fingerprint 43aead40 (computed matches recorded), 144 scripts;
- development switches off;
- Studio v267 per Main Development's record.

UI Development takes a recovery save before its first edit. The scope is the initial visual review: the shared System Menu framework plus the Character page, then stop.

Main Development must not edit Studio until the lock records a transfer back. CGA-03B r3 final acceptance follow-ups and CGA-04 remain with Main Development and are not authorized during this hold.

## Director roadmap reconciliation and continuous tracking (2026-12-03)
Director requests project-wide brain audit, current assignments, completed/approved work and continuous roadmap updates on every approval. Canonical GitHub reconciliation covers 35 stable milestone IDs across seven workstream groups in `docs/shared-context/ROADMAP_STATUS.json`, surfaced in Command Center via authenticated `api/issues.js` and `index.html`. Source review: main context/build/lock/index, roadmap, issues and PR search, detailed PRs #75/#90/#91/#94/#95/#97/#103/#104/#105 and director comments. Branch-only approvals recorded without merging held PRs. UI retains Studio (#100, PR #104 initial review v273 reported); Main Development waits for handoff before CGA-04. Preserve historical approvals, scope and audit failures. Mandatory per-event synchronization added to CLAUDE.md and AGENT_RULES.md. Source register validated (35 unique IDs, valid statuses, API/UI wiring); browser/deployment and local Obsidian sync not independently verified. Local-only files and unreported work remain outside audit coverage. No Studio, Blender, asset uploads or game publication authorized.

## Initial release class scope — 2026-12-03
Director reduces initial starter roster to Swordsman, Ranger and Mage. Guardian, Assassin and Cleric deferred post-launch; preserve existing designs and assets. Quest-based class acquisition unchanged. Christmas target remains conditional; no production standards waived, no new Studio assignment authorized.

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

## Map 1 GBX-01 audit and GBX-02 package submitted (2026-12-03)
Director authorized GBX-01 documentation submission and GBX-02 preparation only. GBX-01 audited main `8305e906`: Chapter 1 v1.0 unchanged since R3 (`e3364456`); 12 main quests, 5 side quests, 5 discoveries, 3+1 encounters verified; R3 working layout used as the starting reference; MQ12 blocked by design. Post-R3 findings: class acquisition must occur in Chapter 1 (contract absent), three launch classes vs six stations, Blender-authoritative direction (PR #110) vs Studio-generated world, traversal time below the R2 target at the approved jog, Nexus arrival/transfer undefined, scripted lighting states. GBX-02 package recommends: adopt R3 (LD-1), hybrid native terrain plus Blender meshes (LD-2), NEX-001 coordinate convention (LD-3), ten regional export units (LD-4), three active plus three reserved class stations (LD-6), static MQ12 spaces with stubbed mechanics (LD-7), immutable R3 reservation IDs in a marker registry (LD-8). Class acquisition at MQ03 is a proposed direction, not an approved quest revision. Read-only Studio extraction requested from UI Development; no access made. Sanitized summaries in `design/`; full report and annotated layout local. Status: GBX-01 review, GBX-02 pending decisions. No merge, construction, Blender or Studio change, export or GBX-03.

## Director GBX-02 approval and GBX-03 authorization (2026-12-03)
GBX-01 accepted as a completed documentation audit (not technical validation of the Studio world). GBX-02 approved: LD-1 A (R3 foundation), LD-2 C (hybrid: Blender authoritative for world layout, spatial relationships, elevations and placed meshes; Roblox native terrain for runtime ground and water; Studio authoritative for gameplay), LD-3 A (NEX-001 convention, 1 BU = 1 stud), LD-4 A (ten regions plus scenery ring), LD-5 A (class acquisition at MQ03 registration), LD-6 A (three active plus three reserved stations), LD-7 A (static fracture spaces, mechanics deferred), LD-8 A (55 marker IDs preserved). U-01 B: immersive Aether assessment then player-selected class, never random or restrictive among the three launch classes. U-03 A and U-04 A: build R3 fracture spaces with placeholder dependencies; reserve departure and arrival contracts, transfer later. U-01/03/04 resolved for spatial planning and greybox only; detailed gameplay contracts outstanding (MQ03 contract pending Main Development). GBX-03 Stage A r1 authorized: one unified Chapter 1 master Blender greybox, technical preflight first (coordinated read-only extraction; no live-world change; R3 fixture preserved; no approximate reconstruction), no final art, Roblox import/export, quest mechanics, Nexus transfer, merges or GBX-04. Canonical record `design/MAP1_WORLD_SPEC.md`.

## Map 1 GBX-03 Stage A r1 submitted (2026-12-03)
Technical preflight completed by coordinated read-only extraction (no live-world change; R3 fixture preserved). Unified Chapter 1 master Blender greybox built from the extracted generator, architecture and reservation data: terrain port matches the generator within float32 precision; ruin architecture within 0.004 stud. Ten regions plus scenery ring, terrain-data contract, 12 enterable village structures, MQ03 Aether assessment placeholder (U-01 B), MQ04 displays and MQ05 stations (three active, three reserved), Whisperwood routes and E1-E4, static Sanctuary spaces and a reserved Nexus departure point (arrival ID placeholder pending director / Nexus Development). All 55 story marker IDs preserved in a versioned registry. Traversal estimates: main quest about 140 s jog; no enlargement proposed. Combat spaces checked against the new provisional ranged baselines; optional E4 clearing tight. Decisions requested: region boundaries, training courtyard layout, cottage door width, two marker re-seatings, village lighting states, MQ03 placeholders, E4, master file designation. Not claimed: Roblox runtime validation (GBX-05). Status: review. No Studio change, export, final art, quest mechanics, merge or GBX-04. Summary `design/MAP1_GBX03_STAGE_A.md`.

## Director review of GBX-03 Stage A r1 and Revision 2 submitted (2026-12-03)
Director decisions: GBX3-D01 regions approved provisionally (streaming acceptance GBX-05); D02 six training stations preserved, ranged lane to be reconfigured clear of the Swordsman station in r2; D03 cottage doors corrected for the full armoured R15 envelope (EVN-RIG-R15-r1) without inventing final DOM dimensions; D04 hidden-chest and merchant marker corrections authorized for GBX-04 with immutable IDs, original positions and reasons, production registry not moved in Stage A; D05 default lighting inheritance from approved schedules, ambiguous markers flagged; D06 MQ03 placeholders provisionally accepted; D07 E4 improved by placeholder vegetation only; D08 master Blender file designated the official working Map 1 source (r1 not production-ready). NEX_ARR_Chapter1 stays provisional; the candidate south-district spawn and its 180-degree correction are not approved values. r2 result: lane re-laid north of the courtyard into a berm backstop (targets 16/28/40, nearest station >12 studs from the line of fire, line of sight clear, within provisional Ranger reach); cottage doors use the existing inn-door size and pass a swept armoured-envelope check; the greybox rig corrected from an obsolete 5.2 proxy to EVN-RIG-R15-r1; the approved domestic doorway module is narrower than the armoured envelope (asset revision needed before final cottages); E4 engagement area +27% with a 60-stud clear disc; lighting hold rule plus inherit-current for village side content (18 flagged); markers and terrain regression-identical. Visual defect register recorded locally (canopy grid readability, Great Oak legibility, door proportion, outpost camera, region edges). Status: r2 review. No Studio, export, final art, quest implementation, Nexus transfer, merge or GBX-04. PR order #110, #111, #113.

## Director acceptance of GBX-03 r2 and GBX-04 plan submitted (2026-12-03)
The director accepted Map 1 GBX-03 Stage A r2 as the functional Blender greybox baseline, subject to downstream technical validation gates (GBX3-A1–A7 in `design/MAP1_WORLD_SPEC.md` §2b):
- the north Ranger lane is approved;
- the widened cottage doors are for greybox clearance only, with a DOM-009 single-door revision registered;
- lighting inheritance and pre-departure side-content availability, until the point of no return, are approved, with no new time-limited quests;
- vegetation appearance and landmark silhouette are deferred to environment production;
- remaining defects are retained, untested runtime behaviour is not passed, and marker IDs and checkpoints are preserved;
- the Nexus arrival stays provisional.

GBX-04 was authorized for planning only. The plan (`design/MAP1_GBX04_PLAN.md`) is submitted for director review (G4-D01–D07). PRs #110, #111 and #113 remain unmerged.

## GBX-04 Stage 4A r1 submitted (2026-12-03)
The director decided the GBX-04 plan (G4-D01–D07, `design/MAP1_WORLD_SPEC.md` §2c) and authorized Stage 4A for Blender and data only. Stage 4A r1 is submitted for review, **not accepted** (`design/MAP1_GBX04_STAGE_4A.md`):
- marker registry v2: 55 IDs preserved, 13 logged corrections (hidden chest, merchant point, 11 indoor floor seats);
- 32 construction reservations preserved; region, export-unit, lighting and availability metadata;
- NPC reservations, hook records without logic, and placeholder encounters; unsourced values null;
- the coordinate-transform contract MAP1-XFORM-1.0.
Findings DR-14–DR-18: the E3 clearing fits Cleric reach only, correcting the r2 claim; the SQ02b correction needs authorization. Blender and data validation only. Stages 4B and 4C, Studio and Nexus are not authorized. The Stage 4A PR is stacked on #113; nothing is merged.

## GBX-04 Stage 4A r1 conditionally accepted; r2 submitted (2026-12-03)
The director conditionally accepted Stage 4A r1 as a Blender/data baseline (G4R1-D01–D06, `design/MAP1_WORLD_SPEC.md` §2d). Final acceptance and Stage 4B are on hold. Targeted r2 is submitted for review:
- SQ02b corrected 2.49 studs (C4A-14; DR-16 closed);
- E3 survey: move the reservation about 6 studs from the preserved watchpost, with E4-style placeholder canopy thinning for Ranger reach. Not implemented; awaiting review;
- CHEST1 options compared, not finalized (DR-19);
- DR-14, DR-15 and DR-17 provisional;
- validation register VR-4A-01–04.
Nothing is merged; PR #118 is stacked on #113.

## GBX-04 Stage 4A accepted; Stage 4B r1 submitted (2026-12-03)
The director reviewed Stage 4A r2 (G4R2-D01–D06, `design/MAP1_WORLD_SPEC.md` §2e): C4A-14 accepted (DR-16 closed); E3 option B; CHEST1 option 2c with an explicit threshold exception; VR-4A-01–04 retained; 4A accepted subject to corrections and regression; 4B authorized after those checks.
- Implemented as Stage 4A r3 (accepted baseline, checkpointed read-only): E3 reservation moved 6.3 studs, three placeholder canopy masses thinned; exact check gives Mage at the centre and a Ranger area 1 stud off-centre (r2's grid figure of 62 superseded). CHEST1 C4A-15 (C4A-01 superseded). Regression passes.
- No approved movement baseline exists: the CHEST1 route is a walking route under the 35° greybox limit; runtime confirmation is VR-4A-05. VR-4A-06 covers the E3 Ranger area.
- Stage 4B r1 (`design/MAP1_GBX04_STAGE_4B.md`): schema MAP1-EXPORT-1.0; 55 markers, 9 NPCs + noticeboard, 55 hooks, E1–E4 reservations, 13 export units; 52 validation checks pass; 262 null fields mapped to gaps or decisions; no invented values. World origin to be re-confirmed at 4C.
- Not done: Studio import or placement (4C needs separate authorization and Studio-lock coordination), Nexus, quest logic, GBX-05. Nothing merged; PR #118 is stacked on #113.

## GBX-04 Stage 4B accepted; Stage 4C preflight submitted (2026-12-04)
The director accepted Stage 4B r1 as the export-ready data baseline and approved MAP1-EXPORT-1.0 as the 4C input schema, subject to Studio compatibility and runtime validation (`design/MAP1_WORLD_SPEC.md` §2f). The 52-check validation is recorded as implementer-reported. All IDs, reservations, records, correction-log entries, the 262 unresolved fields, the 4A r3 checkpoint, the transform contract and the export hashes are preserved.
- Stage 4C is preflight only (`design/MAP1_GBX04_STAGE_4C_PREFLIGHT.md`). It covers an 11-part integration plan, a 17-item compatibility checklist (9 pass offline, 8 pending Studio), a rollback procedure and the dependency list. The offline preflight passes 15/15.
- Main Development (lock owner) has no window until its CGA-04 Batch 1 checkpoint. It prefers a local-file staging copy, and the target build is that checkpoint.
- The architecture build tool rebuilds the reservations folder, so the proposed namespace sits beside it, keyed by `EvnId`; existing story-marker parts stay untouched.
- No Studio access, import, merge, Nexus change, quest mechanics or environment production. Decisions 4C-D01–D05 are requested.

## GBX-04 Stage 4C authorized (staging only); waiting for the coordination gate (2026-12-04)
The director approved 4C-D01–D04 and conditionally approved D05 for an isolated Studio staging copy only (`design/MAP1_WORLD_SPEC.md` §2g).
- **Gate:** Main Development saves its CGA-04 Batch 1 checkpoint, gives the version and fingerprint, and grants a documented window. Until then, no Studio instance is listed, opened, read or modified. Main Development then creates the local-file staging copy; the Map 1 agent uses only that.
- **Prepared offline:** a payload of 138 inert records (55 markers, 9 NPCs, 1 noticeboard, 4 encounters, 12 encounter volumes, 2 safe respawns, 55 hooks); read-only snapshot, guarded idempotent import and namespace-only rollback scripts; an evaluator self-tested with fault injection.
- **Next:** read-only preflight, then staging import, verification, idempotency and rollback rehearsal; Stage 4C r1 report.
- **Excluded:** live place, Team Create, publishing, quests, GBX-05, merges and Nexus.

## Map 1 priority change: Blender-first environment; GBX-04 4C paused (2026-12-04)
The director changed the Map 1 priority: build the complete Chapter 1 environment in Blender, continuing from the accepted Stage 4A r3 master, before full Roblox Studio integration (`design/MAP1_WORLD_SPEC.md` §2h).
- **Paused:** GBX-04 Stage 4C, including the conditional staging-import authorization. Tooling, data, checkpoints and validation evidence are preserved. The Studio lock is not awaited.
- **Preserved:** boundaries, quest routes, encounter reservations, story markers, construction reservations, coordinate conventions; no enlargement. Terrain and water are visual in Blender; hybrid runtime (LD-2 C) stands.
- **Audit:** ARC-001–009 and DOM Village Batch 001 are reusable; no environment, vegetation, prop, furnishing or story-unique library exists; the Gothic sites are merged greybox proxies of 184 ARC placements.
- **Plan r1 submitted** (`design/MAP1_ENVIRONMENT_PRODUCTION_PLAN.md`): regions E01–E13, asset inventory and revisions (DOM-009-REV, ARC ruin family, ARC and DOM backlog items), dependency matrix, milestones M0–M9 (M1 = Gothic ruins re-assembled from linked ARC instances). Each region needs director visual approval.
- **Not authorized:** mass asset production before review, Studio access, imports, publishing, Nexus changes, merges.

## Map 1 environment plan r2: custom Blender-built world (2026-12-04)
The director decided that no previously developed DOM or ARC assets are used to assemble Map 1 (`design/MAP1_WORLD_SPEC.md` §2i). Every building, ruin, landmark and environmental structure is authored for Chapter 1 in Blender; original local components are allowed. DOM Village Batch 001 and ARC-001–009 are preserved unchanged. DOM-009-REV, ARC backlog variants and U-09 are no longer Map 1 dependencies.
- **Preserved:** 4A r3 checkpoint start, layout, plot allocations, routes, markers, NPC reservations, encounters, coordinates, checkpoint history; footprint, clearance or route changes need documented review.
- **Plan r2 submitted** (`design/MAP1_ENVIRONMENT_PRODUCTION_PLAN.md`): revised standards (design to plot, binding armoured-R15 scale, budgets calibrated at M0, new Map 1 material set, collision, neutral and atmospheric renders), original building and Gothic strategies (extracted ruin layouts kept as spatial constraints only), E01–E13, ownership, regression incl. a no-DOM/ARC check. M0 custom-world foundations; M1 original-building proof of quality, recommended Cottage C1 (infirmary), alternative Bellwyn Inn.
- **Gate:** no mass production until r2 and the first-building direction are approved. 4C stays paused; no Studio, publishing, Nexus or merges.

## Map 1 ENV-M0 authorization and submission (2026-12-04)
The director accepted plan r2, authorized M0, and selected Cottage C1 (infirmary) as the M1 proof-of-quality building. The C1 direction is approved as a concept brief only. A design sheet and floor-plan review are required before M1 construction (`design/MAP1_WORLD_SPEC.md` §2j).
- **Ownership:** Map 1 Design owns the world, architecture, composition, materials, assembly and regression. Asset Production may build Map-1-specific vegetation, rocks, cliffs, furnishings, props and bridges under Map 1 specifications. Gothic layouts are spatial constraints only; all Gothic geometry is new.
- **M0 submitted** (`design/MAP1_ENV_M0.md`):
  - original component library and collection hierarchy;
  - 8-material Map 1 PBR set at 54 px/stud;
  - calibrated budgets (cottage 30k, 12k per mesh);
  - clearance tests;
  - regression kit, all passing, with fault injection caught;
  - R-LIB audit;
  - review rig;
  - C1 design sheet with six review items (P-EAVE, P-PORCH, H-RIDGE, D-LEAF, W-ROOM, I-PLINTH).
- **Disclosure:** a 4C preflight file was restored to its preserved bytes, and the paused note was moved to a separate file.
- **Gate:** stopped before M1 geometry. 4C stays paused; no Studio, publishing, Nexus or merges.

## Map 1 ENV-M0 acceptance and C1 design r2 (2026-12-04)
The director accepted ENV-M0 and approved the standards: cottage budget 30k tris, 12k per mesh, interior doorway ≥ 5 × 9, swept armoured R15 clearance mandatory, Map-1-only library and R-LIB checks preserved (`design/MAP1_WORLD_SPEC.md` §2k).
- **C1 decisions:** P-EAVE and P-PORCH conditionally approved (clearances to verify); H-RIDGE approved subject to sightline and camera checks; paired doors with both leaves opening fully; workroom to be revised; interior plinth plastered.
- **C1 r2 submitted** (`design/MAP1_ENV_M0.md` §6): two leaves folding 180° to the front wall; workroom 47.2 stud² with an armoured turning circle; no overlaps with plots, routes, markers or encounters; no sightline newly blocked; camera occlusion unchanged; budget about 29k of 30k; regression all pass.
- **Gate:** M1 construction on hold until r2 is reviewed. 4C stays paused; no Studio, publishing, Nexus or merges.

## C1 r2.1: visual corrections and material direction (2026-12-04)
- **Director:** targeted C1 visual corrections; textures and materials from approved Evernight sets may be reused through Map 1 instances (the no-reuse rule covers geometry only); R-LIB to separate the two (`design/MAP1_WORLD_SPEC.md` §2l). At inspection: fix porch z-fighting, roof to wrap around, remove rear window W4, fix the chimney texture.
- **r2.1 submitted** (`design/MAP1_ENV_M0.md` §7): full hip roof (60° ends, ridge height unchanged); closed wall heads (no light leak); porch valley, flashings and barge; finished partitions; per-member texture frames; quoined plinth; supported workroom rack; W4 removed; all surfaces on approved-material instances; R-LIB v2 with self-test; about 16.2k tris; regression all pass.
- **Gate:** M1 construction on hold until r2.1 is reviewed.

## C1 r2.2: scope reduction, accepted (2026-12-04)
- **Director:** C1 non-enterable with an exterior healing NPC station under the porch; exterior and approved textures preserved; closed decorative doors; interior archived, not deleted; footprint and layout unchanged. Standard: accessible interiors only for buildings with a meaningful gameplay or narrative purpose (`design/MAP1_WORLD_SPEC.md` §2m). Accepted on completion.
- **r2.2** (`design/MAP1_ENV_M0.md` §8): closed doors, curtains, porch flagstones, healer counter with remedies, hanging herbs, medicine shelf, crates, emblem on the signboard, bench, planters, barrel; about 14.3k tris; regression all pass. No accepted marker or quest needs the interior; MQ06, "defend the infirmary" and "deliver medicine" flagged. Healer NPC undefined (gap); station marker proposed only.
- **Next:** placing C1 in the master and adding the healer NPC need director decisions.

## Bellwyn Inn M1 construction r1, submitted (2026-12-04)
- **Director:** build the Bellwyn Inn directly in the Map 1 master from the inn concept sheet. Geometry is new, materials are approved, and footprint, markers and player start are preserved. Two accessible floors; armoured R15 clearance (`design/MAP1_WORLD_SPEC.md` §2n).
- **r1** (`design/MAP1_ENV_M0.md` §9):
  - half-timbered two-storey inn: recessed gable entrance at the lane end, slate roof with four dormers, chimney;
  - common room with a reception and bar counter, hearth and stair to a gallery;
  - wing hall and player bedroom at the accepted markers; seven guest rooms upstairs.
  - About 43.8k tris; regression all pass; greybox hidden in place.
- **Next:** director visual review and decisions: large-building budget class, room and dormer counts, sign, allowances, concept adaptations. The HD02 prop is a gap.

## Bellwyn Inn M1 r1 accepted; Hunter Association next (2026-12-04)
- **Director:** inn r1 accepted as submitted; the refinement pass is cancelled. Architecture, furnishings, seven guest rooms, four dormers, signage, overhangs, concept adaptations and clearances accepted. 45k-tri inn budget approved. HD02 left unresolved. Accepted master checkpointed locally (`design/MAP1_WORLD_SPEC.md` §2o).
- **Next:** the Hunter Association (Association outpost, MQ03). Construction waits for its concept art. 4C paused; no Studio.

## Whisperwood WF-05 Collapsed Lookout r1 submitted (2026-12-05)
- **Director brief:** build the Collapsed Lookout in W-D on the accepted WF-04 baseline; keep the layout, quest markers and reservations; access only where the quest needs it; no Forgotten Watchpost or Sanctuary yet (`design/MAP1_WORLD_SPEC.md` §2au).
- **r1:** extracted ruin plan kept; tower shell (not climbable), collapsed lookout and roof, arch wall, leaning gallery, terrace with stair stump, HD04 court open; approved materials, original geometry; about 52k LOD0 triangles with dressing, LOD1/LOD2 and simplified collision; checks and regression pass. Submitted for visual approval; no Studio or 4C.

## Whisperwood WF-04 environmental dressing r1.2 accepted (2026-12-05)
- **Director:** r1.2 approved as submitted (`design/MAP1_WORLD_SPEC.md` §2at). Accepted master checkpointed locally. Open: edge-band density, gate meadow and glade, ravine rock, MQ08 clearing detail, ring rock angle, Roblox budgets. Next awaits director direction; no ruins, Studio or 4C.

## Whisperwood WF-04 environmental dressing r1.2 submitted (2026-12-05)
- **r1.2:** director asked for the stone path to follow and cover the Lumen's Rest dirt trail. The cobble road now covers the dirt band beside it from the square to the gate threshold; regression passes.
- **r1.1:** director asked to connect the log bridge to the terrain and put the gate on the base ground. Rim-to-rim logs replace the flat placeholder (hidden in place); the gate's slate terrain pad now takes the surrounding ground. Regression passes.
- **Director brief:** dress the Great Oak clearing, ravine and crossings, Old Ward Gate transition and canopy edges, and texture unfinished natural surfaces (`design/MAP1_WORLD_SPEC.md` §2as).
- **r1:** about 4,100 instances of the accepted library, no new geometry or materials; MQ08 space kept open; V-G placeholder hidden in place; ring slopes get approved rock, log bridge approved bark. About 0.28M LOD0 triangles added. Regression passes. Awaiting visual approval; no ruins, Studio or 4C.

## Whisperwood WF-03 Great Oak r1.1 accepted (2026-12-05)
- **Director:** r1.1 approved as submitted (`design/MAP1_WORLD_SPEC.md` §2ar). The Great Oak is the accepted W-C landmark; accepted master checkpointed locally. Open: LOD distances and Studio delivery, MQ08 clearing dressing. Next awaits director direction; Studio and 4C paused.

## Whisperwood WF-03 Great Oak r1.1 submitted (2026-12-05)
- **r1.1:** director asked to connect the branches to the trunk. Limb bases are now buried at the trunk axis with branch collars, and the trunk top tapers into the limbs. Regression passes.
- **Director brief:** Great Oak landmark in W-C, replacing only the placeholder trunk and crown (`design/MAP1_WORLD_SPEC.md` §2aq).
- **r1:** Lumen's Rest tree style at landmark scale, about 56 studs tall. Shared root, limb and crown meshes; about 7.5k / 3.0k / 0.5k triangles; simplified collision. MQ08 clearances and regression pass. Awaiting visual approval; Studio and 4C paused.

## Whisperwood forest placement accepted (2026-12-05)
- **Director:** W-B to W-F r1 approved (`design/MAP1_WORLD_SPEC.md` §2ap). With W-A, the whole forest placement is accepted; accepted master checkpointed locally. Open: density, canopy edges, Great Oak landmark, ravine and V-G dressing, Roblox budgets. Next awaits director direction; Studio and 4C paused.

## Whisperwood forest placement: W-A accepted, W-B to W-F r1 submitted (2026-12-05)
- **Director:** W-A r1 approved; continue with the rest of the forest (`design/MAP1_WORLD_SPEC.md` §2ao).
- **r1:** W-B to W-F placed with the same rules, keeping clear of ruins, bridges and the Great Oak glade. The whole forest has about 16,000 instances and 1,300 trees. Ravine and V-G strip not placed. Awaiting visual approval; Studio and 4C paused.

## Whisperwood forest placement W-A r1 submitted (2026-12-05)
- **Director:** start placement region by region (`design/MAP1_WORLD_SPEC.md` §2an).
- **r1:** Lower Whisperwood dressed in the master with instances of the WF-01 r2 library, about 5,640 instances including about 480 trees. The placeholder canopy is hidden in place. Footprints are clear of routes, encounter discs, the E1 clearing and markers. Regression passes. Awaiting visual approval before the next region; Studio and 4C paused.

## Whisperwood WF-01 r2 accepted (2026-12-05)
- **Director:** r2 approved as submitted (`design/MAP1_WORLD_SPEC.md` §2am). Accepted master and test scene checkpointed locally. Large-scale forest placement awaits director direction; Studio and 4C paused.

## Whisperwood WF-01 r2 submitted: Lumen's Rest assets reused (2026-12-04)
- **Director:** reuse the Lumen's Rest assets (`design/MAP1_WORLD_SPEC.md` §2al).
- **r2:** the Lumen's Rest kit meshes are linked for trees, bushes, shrubs, grass and flowers. The 18 r1 entries they replace are hidden as superseded. r1 deadwood and rocks use Lumen's Rest materials; ferns and debris keep the WF-01 atlases. Test scene about 72k triangles; regression passes. Awaiting visual approval; Studio and 4C paused.

## Whisperwood WF-01 vegetation library r1 submitted (2026-12-04)
- **Director brief:** reusable Whisperwood vegetation and natural-asset library in the master before large-scale placement; preserve Lumen's Rest and the greybox; no encounters (`design/MAP1_WORLD_SPEC.md` §2ak).
- **r1:** 37 original procedural assets with LODs; three atlas materials; collision on trunks, logs, stumps and rocks only; separate rule-placed test scene; regression passes. Open D1–D7. Awaiting visual approval; Studio and 4C paused.

## Lumen's Rest texturing pass accepted (2026-12-04)
- **Director:** r1.1 accepted (`design/MAP1_WORLD_SPEC.md` §2aj). This is r1 plus the infirmary plaster/timber z-fighting correction (§2ai.1). Accepted master checkpointed locally. Open D1–D7. Whisperwood Forest awaits director direction; Studio and 4C paused.

## Lumen's Rest texturing pass r1 submitted (2026-12-04)
- **Director brief:** complete texturing of Lumen's Rest in the master; reuse approved materials; new seamless Roblox-ready textures for terrain and nature; no placeholders (`design/MAP1_WORLD_SPEC.md` §2ai).
- **r1:** 19 new environment texture sets; shared terrain blend shader with natural transitions; placeholders replaced; range greybox in approved stone and boards; materials 72 to 45; regression passes. Open D1–D7. Awaiting visual approval; Studio and 4C paused.

## Lumen's Rest environment dressing accepted (2026-12-04)
- **Director:** r1 accepted as submitted (`design/MAP1_WORLD_SPEC.md` §2ah): ground surfacing, street furniture, props, vegetation, gathering tree and practice-range dressing; about 35.3k triangles, instanced. Accepted master checkpointed locally. Open D1–D7. Whisperwood Forest awaits director direction; Studio and 4C paused.

## Lumen's Rest environment dressing r1 submitted (2026-12-04)
- **Director brief:** final dressing pass in the master: paths, lanes, plaza paving, fences, walls, lanterns, benches, props, vegetation and practice-range equipment; reuse and instance; preserve buildings, markers, NPCs, plots and routes (`design/MAP1_WORLD_SPEC.md` §2ag).
- **r1:** about 35.3k triangles, all repeated items instanced, gathering tree built in its placeholder envelope, range dressed for the three trials; regression passes; all clearances measured clear. Open D1–D7. Awaiting director approval before Whisperwood Forest; Studio and 4C paused.

## Unfading Flame monument accepted (2026-12-04)
- **Director:** r2 (four stairs, eight newel lanterns) accepted as submitted (`design/MAP1_WORLD_SPEC.md` §2af): about 8.5k triangles, iron finish, flame attachment for later Studio VFX. Accepted master checkpointed locally. Open: budget use, dimensions, bronze/gold, emblem, planter style, plaza tiles, ornamentation, plaque text, stair width, banner count. Next asset awaits director direction; Studio and 4C paused.

## Unfading Flame monument r2: four stairs (2026-12-04)
- **Director:** r1 approved, then revised: steps on all four sides with two lanterns each (`design/MAP1_WORLD_SPEC.md` §2ae). r2: four stairs cut into a lowered, notched platform (west stays clear of MQ02a); eight newel lanterns and banners; about 8.5k triangles; regression passes. Awaiting visual approval.

## Unfading Flame monument r1 submitted (2026-12-04)
- **Director brief:** the monument from the concept sheet in the square reservation: octagonal platform, pedestal, curved supports, brazier; 6k–10k triangles; separate lantern, banner and planter props; flame attachment only (VFX later in Studio); keep MQ02 and routes (`design/MAP1_WORLD_SPEC.md` §2ad).
- **r1:** about 6.4k triangles (structure 2.8k), iron metal (bronze/gold not approved), five lantern pillars, planters on the diagonals; no clashes; regression passes. Awaiting visual approval.

## C1 infirmary integrated in the master (2026-12-04)
- **Director:** integrate the healer's house as accepted. C1 r2.2 appended unchanged from the accepted study under one pivot on plot C1 (geometry identical), about 14.3k triangles; greybox hidden; no clashes; all regression checks pass; checkpointed locally (`design/MAP1_WORLD_SPEC.md` §2ac). Healer NPC and marker still need a director decision.

## Finn's house = COT-001 on C3 (2026-12-04)
- **Director:** Finn's house uses the accepted COT-001 cottage: the C3 placement (Finn's garden house). Tagged in the master; no new geometry; Finn's reservation and SQ04 approach clear; regression passes (`design/MAP1_WORLD_SPEC.md` §2ab).

## Old Ward Gate accepted (2026-12-04)
- **Director:** r1 accepted as submitted (`design/MAP1_WORLD_SPEC.md` §2aa): about 14.7k triangles, leaves open at 115°, walls to the plot edge, tower-roof allowance. Accepted master checkpointed locally. Open: budget headroom, strap face, wall extent and ruin, dressing and signage. Next asset awaits director direction; Studio and 4C paused.

## Old Ward Gate M2 r1 submitted (2026-12-04)
- **Director brief:** the Old Ward Gate from the concept sheet: twin stone-and-timber towers, arch, connecting slate roof, open gates, deteriorated walls; 75/25 condition; exterior-only; 18k–25k proposed (`design/MAP1_WORLD_SPEC.md` §2z).
- **Built:** gatehouse arch (13.4 clear), gallery bridge, two jettied towers (tower B and wall B instance tower A and wall A; lanterns reuse COT-001), ruined shored walls, gate leaves on hinge pivots open at 115°. About 14.7k triangles, below range. Passage clear; all validation and regression checks pass (`design/MAP1_ENV_M0.md` §15).
- **Next:** director visual approval and decisions (budget, dimensions, gate angle and strap face, ruin extent, dressing, placement). Studio and 4C paused.

## COT-001 Hearthwood Cottage accepted (2026-12-04)
- **Director:** r1.1 accepted (`design/MAP1_WORLD_SPEC.md` §2y) as the reusable residential building on C2–C7. Accepted master checkpointed locally. Open: window emissive style, awning and vines variants, required props, final budget. Next building awaits director direction; Studio and 4C paused.

## COT-001 Hearthwood Cottage M1 r1 submitted (2026-12-04)
- **Director brief:** reusable residential cottage for Lumen's Rest from the concept sheet (`design/MAP1_WORLD_SPEC.md` §2x).
- **Built:** one master cottage (about 5.5k triangles) instanced on residential plots C2–C7 (C1 is the infirmary), 6.0k–6.9k placed with removable props; variation by orientation, shutter finish and prop sets; existing materials only. All validation and regression checks pass (`design/MAP1_ENV_M0.md` §14).
- **r1.1:** director reported z-fighting on the roofing and the front; all coplanar visible overlaps separated (barge boards, porch truss, windows, frame, planting); checks pass; resubmitted.
- **Awaiting:** director visual approval; window emissive style, awning and vines variants, required props and final budget are open. Studio and 4C paused.

## Merchant Stall and Watchtower accepted (2026-12-04)
- **Director:** both r1 buildings accepted as submitted (`design/MAP1_WORLD_SPEC.md` §2w). Accepted master checkpointed locally. Watchtower position stays provisional. Next building awaits director direction; Studio and 4C paused.

## Merchant Stall and Watchtower M1 r1 submitted (2026-12-04)
- **Director:** build both directly into the Map 1 master from the supplied concept sheets. Merchant: compact open-air timber stall with canopy, counter, shelving and displays; Tavin and the quest interactions preserved; customer approach clear; minimal triangles. Watchtower: octagonal stone base, timber-framed section, covered lookout, railings, slate roof, banners, side awning; inaccessible interior, no stairs or concealed geometry; placement and paths preserved.
- **r1** (`design/MAP1_WORLD_SPEC.md` §2v): merchant wagon with an open canopied stall, about 6.2k triangles, Tavin/SQ02c/MQ02b/MQ02c2 volumes clear with armoured reach; watchtower at the provisional Lantern Tower position, about 7.0k triangles; existing material instances only; full regression passes; reviewed from all sides with five fixes before submission. Awaiting visual approval. Studio and 4C paused.

## Garrick's Blacksmith accepted (2026-12-04)
- **Director:** r1 accepted with two corrections, both applied: platform foundation edges use the fieldstone wall material; the chimney no longer clips the forge roof (roof, trim and tie beam cut around the stack). About 10.3k triangles; regression passes; accepted master checkpointed locally (`design/MAP1_WORLD_SPEC.md` §2u). Next building awaits director direction.

## Garrick's Blacksmith M1 r1 submitted (2026-12-04)
- **Director:** build the blacksmith from the supplied concept sheet: compact, single storey, exterior-only main building, accessible covered outdoor forge holding Garrick and MQ04; reuse approved materials; 9–12k triangles; fire and smoke as VFX placeholders.
- **r1** (`design/MAP1_WORLD_SPEC.md` §2t): built in the master; about 10.2k triangles; hooks and NPC volume clear; swept armoured reach to MQ04, SQ03a/b and SQ02b; existing material instances only; full regression passes. Awaiting visual approval; the next building is not started. Studio and 4C paused.

## Hunter Association accepted; Garrick's Blacksmith next (2026-12-04)
- **Director:** Association r1 accepted as submitted; visual revisions cancelled. 35k-tri budget approved; hood and sign overhangs approved; west doorway and interior kept; clearances accepted; Lantern Tower greybox keeps its provisional relocated position. Accepted master checkpointed locally (`design/MAP1_WORLD_SPEC.md` §2r).
- **Next:** Garrick's Blacksmith (plot SMITH). Concept-art brief r1 prepared (§2s): plot, markers, MQ04/SQ02/SQ03 needs, accessible working hall, distinct low-and-broad silhouette with a massive hearth. No construction until concept art is supplied and approved. Studio and 4C paused.

## Chapter 1 class trial revision; Hunter Association M1 r1 submitted (2026-12-04)
- **Director:** the Aether Assessment becomes a practical class trial at the existing practice range under Aldren. Register with Seren, try Swordsman, Ranger and Mage, select a class; Garrick then issues the permanent starter equipment. No assessment chamber or machinery; map not expanded; marker IDs preserved (assignments proposed, pending director); quest mechanics not implemented (`design/MAP1_WORLD_SPEC.md` §2p).
- **Main Development facts:** the class grant is permanent, so the trial needs a new session-only trial-class state (not built, needs authorization); only the Swordsman exists (Ranger and Mage, CGA-05, not started).
- **Hunter Association M1 r1** submitted for review (§2q): built in the master from the concept sheet; ground floor accessible (registration counter, noticeboard, benches); upper floor decorative; west doorway to the practice-range lane; about 32k tris; regression all pass. Lantern Tower greybox moved clear at the director's request. Decisions: budget class, allowances, west doorway, tower move; gap: blue banner fabric.

## UI-D Rev 2.0 initial visual review submitted (2026-12-03)
UI Development submitted the UI-D Rev 2.0 Arcane Manifestation initial visual review (shared System Menu framework + Character page; #100) as EVN-UID2-b01 r1 / Studio v273 / fingerprint 3cc51772 (147 scripts). Recovery: v267 / 43aead40 (CGA-03B r3). No uploads; switches off; not published.

**Shell and navigation:**
- Centred shell at 72 % × 76 % of the viewport; SYSTEM crest centred within 0.00 px.
- Six diamond sigils with sub-pages; all UI-D v1 pages relocated.

**Character page:**
- Information panel, live projection effects, and nine equipment slots with Ring I / Ring II labels.
- D9 slot positions provisional; Detailed Stats sub-page.
- BUG-UI-002 fixed.

**Implementer-reported tests:**
- Audit 168/168 plus a 53-size sweep.
- Real-key input and isolation; reduced motion; leak test.
- 60 FPS in Studio.
- Regression 480/481 (known #86 residual).

**Open items:**
- UIA PNG assets were not received, so all decorative art is native stand-ins.
- Inventory, Map, Quests, Social and Settings content awaits framework approval.
- D1–D15 await the director.

This is a visual review milestone, not Checkpoint 1. UI Development holds Studio and has stopped pending review.

## UI-D Rev 2.0 consolidated visual correction submitted (2026-12-03)
UI Development submitted the consolidated visual correction and the navigation & summoning circle refinement for UI-D Rev 2.0 (#100) as EVN-UID2-b01 r2 / Studio v285 / fingerprint a5018bb0 (147 scripts). It supersedes the r1 initial visual review (v273 / 3cc51772, the recovery point).

**What changed:**
- Director artwork imported under the controlled-import authorization, validated, palette-corrected where needed, and registered in UI.Theme.Assets.SystemMenu. Asset IDs are kept in the local manifest only.
- Navigation bar container: five-piece, undistorted, 825 × 142, larger sigils, labels at full size.
- Thin divider with 17.5 px clearance at 1920 × 1080.
- Transparent section frames.
- Static summoning circle anchored at the feet, with separate animated aura layers.
- Preview scaling fixed: constant camera through equipment changes.
- Animated outer border overlays.
- Reduced motion now resumes live.

**Implementer-reported tests:**
- Audit 168/168 (24 sub-pages × 7 resolutions) and a 41-step resize sweep.
- Leak test, 60 FPS.
- Regression 479/480 (one order-dependent failure that passes 47/47 alone).

This is a visual review milestone, not Checkpoint 1. UI Development holds Studio and has stopped pending director review. Remaining pages are not redesigned until the framework is approved.

## UI-D Rev 2.0 r3 submitted (2026-12-03)
UI Development submitted r3 of UI-D Rev 2.0 (#100) as EVN-UID2-b01 r3 / Studio v296 / fingerprint 9d5eba38 (147 scripts). It combines the arcane visual refinement and the proportion & arcane effect refinement directives, and supersedes r2 (v285 / a5018bb0, the recovery point).

**What changed:**
- Shell 66 × 80 % (was 72 × 76 %); Character Overview columns 29 / 40 / 31 %.
- Outer frame from the nine-sliced section-frame artwork, with an orbiting border highlight (10 s per orbit) that fades out before the crest and the close button.
- Procedural summoning system: the rear rune ring and a perspective floor circle come from one rune specification, with synchronised spin and illumination, plus soft spiralling sparks and motes.
- The director's floor-circle and aura artwork are removed from the interface but kept registered. No new uploads.
- Preview about 10 % smaller; close button +25 %.
- Detailed Stats clipping and a sub-tab resize overflow fixed.

**Implementer-reported tests:**
- Audit 168/168 in two orders, 41-step resize sweep and full orbit laps.
- Reduced motion live; leak test; 60 FPS.
- Regression 478/480 (two known failures: ItemSystemLiveTests P3, order-dependent; C2-07b, #86 residual).

This is a visual review milestone, not Checkpoint 1. UI Development holds Studio and has stopped pending director review.

## Director decision: UI development hold (2026-12-03)
The director accepted EVN-UID2-b01 r3 / Studio v296 / fingerprint 9d5eba38 (147 scripts) as the working System Menu development baseline and paused further UI development to prioritize core gameplay.
- Not UI-D Rev 2.0 Checkpoint 1 and not Production Ready.
- All implemented UI functionality, artwork, animations, source files and recovery checkpoints are preserved (r2 v285 / a5018bb0, r1 v273 / 3cc51772, CGA-03B r3 v267 / 43aead40). The asset manifest UID-R2-ASSETS-r3 stays local.
- Deferred: the remaining page redesigns (Inventory, Map, Quests, Social, Settings), aesthetic refinements and mobile development. Outstanding defects and validation requirements are preserved in the CURRENT_BUILD_STATE backlog and spec §12 (issue #100).
- Studio ownership was released by UI Development to Main Development to resume core gameplay; the handoff is recorded in ACTIVE_DEVELOPMENT_LOCK. No new UI assignment, gameplay change or publication was authorized by this decision.
- PR #104 (UI-D Rev 2.0 review records) merged as the documentation checkpoint.

## Combat Bible Rev 2.1 — director reconciliation (2026-12-03)
Director approved COM-D01-A (Z/C consumables, no dedicated target switching), COM-D05-B (six-class design roster, Mage staff/cloth magical DPS, Cleric scepter), and Rev 2.1 design across 15 chapters. Ranged attack and ability distances authorized as provisional development baselines; balancing deferred. Canonical full text: `docs/game-design-bible/COMBAT_DESIGN_BIBLE.md`; master index updated. Evidence: `05f49b0`, `8613b7d`, `d337e37`, `f2a2b8e`. Initial Alpha remains Swordsman/Ranger/Mage only; other three deferred. No new Studio assignment or publication authorized. Game Balance Studio final dataset reconciliation and local Obsidian verification pending.
