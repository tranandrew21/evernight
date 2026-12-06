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

## Nexus environment-first production — NEX-001 (2026-12-03)
The director assigned NEX-001: the complete Nexus environment ("The Last Crossroads, Void Edition") built in Blender, with an 800 × 800-stud footprint that supersedes the earlier 1,200-stud concept figure.

- **Environment-first production approved:**
  - one cohesive environment with stage-level approval gates;
  - procedural and shared geometry allowed;
  - never a single combined mesh.
- **ARC production hold:**
  - individual ARC asset production is not resumed;
  - ARC reuse is not required;
  - existing ARC assets are preserved (registry ENV-09).
- **Design gates:** NEX-D01–D05 approved, with narrative subject to lore reconciliation. D06 is under review and D07–D10 are pending.
- **Scope:** a scoped exception to GOV-04 for Nexus Stage A in Blender only. It excludes Roblox export, Studio edits, gameplay, final texturing and Stage B.
- **Stage A master greybox:** submitted for director review, pending (`design/NEXUS_NEX-001.md`). No approval is implied.
- **Stage A Revision 2 director review (2026-12-03):**
  - **Confirmed:** 324-stud structural height accepted; the Founders' Statues, the Orrery and the Lower Seal kept in place; the Convergence Gate kept as the Portal terminus.
  - **Requested:**
    - an improved gate forecourt with visible bypass lanes;
    - ramps beside important stairs;
    - an Arrival rear connection to the promenade;
    - composition and silhouette revision only.
  - **Evidence:** renders and the `.blend` stay local.
  - **Status:** Rev 2 resubmitted, pending. Gates register: `design/NEXUS_DESIGN_GATES.md`.
- **Stage A Revision 3 design review (2026-12-04):**
  - **Accepted:** Rev 2 conditionally accepted as the architectural and navigation foundation; final Stage A approval withheld.
  - **Rev 3 scope:**
    - Axis foundation per NEX-C01 working targets (base about 70 × 12, platform about 100), with the crystal suspended and no pole;
    - Arrival–Forge bridge to 22° or less;
    - minimize camera obstructions;
    - document step-free routes without implying every rear entrance is accessible.
  - **Status:** Rev 3 submitted, pending.
- **Stage A Revision 4 director feedback (2026-12-04):**
  - **Feedback:** the Rev 3 pedestal was undersized. The intended requirement was no physical support pole, not removal of the visible energy beam.
  - **Rev 4 (Axis only):** proposed platform about 110, pedestal about 85 × 20 with monumental tiers, stairs and an energy well; visual-only beam restored as a separate VFX element.
  - **Unchanged:** Axis 180, crystal 60, rings 200.
  - **Status:** proportions proposed, not final; Rev 4 submitted, pending.
- **Stage A acceptance and Stage B01 (2026-12-04):**
  - **Decisions:** Stage A r4 approved as the final greybox baseline (49 camera samples deferred to Roblox integration); NEX-D06–D10 approved; NEX-C02 Central Plaza approved; B01-only GOV-04 exception granted; the original NEX-C01 was unrecoverable and the director approved a replacement (`docs/concept-art/NEX-C01_Aetherian_Axis.png`).
  - **B01:** Central Plaza and Aetherian Axis architecture built in Blender on a separate working file; locked dimensions kept; submitted for review (`design/NEXUS_NEX-001.md` section 8).
  - **Status:** B01 pending director acceptance; B02–B04 not started.
- **Stage B01 Revision 2 (2026-12-03):**
  - **Director review:** B01 revision required (R2-01 to R2-11); composition, dimensions, floor patterns, circulation and arcades preserved.
  - **R2:** pavilions replaced by integrated Gothic buttresses; 8 upper lanterns at the stair heads; well braziers removed; continuous tier facades, parapets and cheek walls; seamless stairs (landing slab, foot apron); blind arcades replace windows; profiled gold; well as a recessed ring mechanism; profiled rings; elongated crystal at 60 studs.
  - **Audit:** new Blender continuity audit, 0 floating parts, 0 z-fighting, 0 stair holes or deviations, 0 wall gaps; locked dimensions unchanged.
  - **Status:** B01 R2 submitted on PR #108.
- **Stage B01 Revision 2 accepted (2026-12-03):** the director accepted R2 as submitted (8 stair-head lanterns, lantern-free foot newels) as the B01 architecture baseline. PR #108 not merged; B02–B04 not authorized; no Stage C, export or Studio work.
- **Stage B01 critical geometry distortion correction (2026-12-03, within Revision 3):**
  - **Director report:** widespread z-fighting on paving, inlays, tier mouldings, nosings and the perimeter.
  - **Root cause:** layers built as stacked closed solids left hidden faces 0.02–0.3 behind visible faces, present since r1 and in the accepted R2. The default 0.01 viewport near clip amplified it. The earlier audit (0.012 tolerance) could not detect it.
  - **Fix:** exact boolean integration per group; touching panels embedded; inlay stopped at lantern plinths. No offsets, lighting, material or camera workaround. Dimensions and names unchanged.
  - **Result:** buried-surface scan B01 hits about 193,000 → 0; audit clean.
  - **Open:** triangles about 265,000 against the provisional 180,000 (director decision).
  - **Status:** submitted on PR #108; not accepted; Portal Sanctuary not started.
- **Stage B01 Revision 3 submitted (2026-12-03, Workstream A):**
  - **R3-01 to R3-06:** radial placement; merged inlays; layered arcades; unified obelisks; staircase classification (Stage A placeholders); craftsmanship audit clean.
  - **Triangles:** 264,609 → 248,937 by chord reductions only; the remaining overage of about 69,000 is a director decision.
  - **Radial alignment correction (added):** a plaza-wide audit from the plaza centre corrected systematic entrance markings at all eight entrances (centreline-parallel frame lines, octagram strips clipped at the runners, overlapping stars removed). 248,621 triangles.
  - **Status:** submitted on PR #108; not accepted. See `design/NEXUS_NEX-001.md` section 8.9.
- **Stage B02 Portal Sanctuary r1 submitted (2026-12-03, Workstream B):**
  - **Scope:** the parallel production directive extended GOV-04 to the Portal Sanctuary architecture only. NEX-C03 registered at `docs/concept-art/NEX-C03_Portal_Sanctuary.png`.
  - **Layout:** director decision "forecourt sanctuary": Gate kept at r 318 in the rear chamber; rear door onto the Stage A rear stairs; Stage A pathways preserved.
  - **Validation:** buried-surface scan B02 = 0; 22 / 22 route targets; 37,572 triangles.
  - **Status:** **rejected by the director (2026-12-04)**: insufficient resemblance to NEX-C03. Preserved as a rejected checkpoint.
- **Stage B02 Revision 2 simplified massing submitted (2026-12-04):**
  - **Authority:** NEX-C03 governs the architecture; Stage A governs placement and circulation.
  - **Result:** concept front proportions matched within 2 %.
  - **Proposals:** Gate ring 24 (Stage A about 57); dormant portals moved into the wing halls.
  - **Validation:** 26 / 26 route targets.
  - **Open:** depth decision, Gate size, portal position, plinth height and silhouette approval before detailing.
  - **Status:** submitted on PR #108; not accepted; followed the same day by the full-footprint revision directive. See `design/NEXUS_NEX-001.md` sections 9.7 and 9.8.
- **Stage B02 Revision 2 full-footprint revision submitted (2026-12-04):**
  - **Direction:** the sanctuary uses the available district depth (facade y 226, depth 110.4, depth/width 0.80 like NEX-C03); wings are enclosed pedestrian walkways only, carrying a step-free GLD–CLS route through the narthex; the nave is dedicated to the Gate (ring 24 at y 313, 22.5 bypass).
  - **Portals:** dormant portals kept at their Stage A positions in side portal courts.
  - **Rear:** director chat authorisation (2026-12-04) to remove the stairs behind the building; closed rear gable; parapet closes the opening. Dependency to confirm: the outer-promenade link from this district is lost.
  - **Validation:** 36 / 36 step-free route targets; 7,274 triangles.
  - **Open:** profile (low body ridge 64 vs 82), narthex cross route, terrace L1/R1 removal, Gate, fast-travel node, width 137.2 (92 % of concept), silhouette approval before detailing.
  - **Status:** submitted on PR #108; not accepted. See `design/NEXUS_NEX-001.md` section 9.9.
- **Stage B02 Revision 2 conditional massing approval and g1 refinement (2026-12-04):**
  - **Director:** conditional massing approval D1–D9 (body ridge 64 kept, GLD–CLS route, portals at (±54, 288), ring 24 at y 313, width 137.2; rear-stair removal accepted in principle only, pending audit; fast travel (0, 214) preferred). Interior corrections directive: rebuild the ceiling as a Gothic ribbed vault and redesign the Gate monuments.
  - **g1:** quadripartite ribbed vault; Gate aedicule with clasped monuments and mounting screen; coped rear gable for the roof transition.
  - **D6:** no connection lost; detour +836 studs to the promenade behind the Portal; options D6-A / D6-B. Gate open.
  - **Status:** submitted on PR #108; not accepted. See `design/NEXUS_NEX-001.md` section 9.10.
- **Stage B02 g1 accepted with corrections; g2 submitted (2026-12-04):**
  - **Director:** accepted g1; asked for wing clearance to the wall, wing roofs combined with the main roof, and a symmetrical rear wall.
  - **g2:** wings shortened 2.0 per side (width 133.2); cross-gable wing roofs fused with the nave roof; symmetrical rear parapet; L-junction eaves and cornice at the aisle/wing corner.
  - **D6:** director confirmed D6-B (rear kept closed, detour accepted); D6 gate closed. Width 133.2 confirmed (D8 revised).
  - **Accepted (2026-12-04):** g2 is the massing baseline; D9 detailing authorised.
- **Stage B02 detail pass d1 submitted (2026-12-04; `design/NEXUS_NEX-001.md` section 9.12):** NEX-C03 architectural detail set (gold rims and archivolts, lancet tower windows, string courses, rear-window tracery, buttresses, plinth, ridge caps, interior glow strips, floor lines, nosings). Wing turrets now stand 1.0 proud, with the roof stopping at the turret (director feedback). Visible coplanar overlaps removed. 42/42 targets; 53,338 triangles. Not accepted; no Stage C, export or Studio.
- **Stage B02 detail revision d1r2 submitted (2026-12-04; section 9.12.1):** director feedback applied. The facade and rear gables are now parapets 0.45 above the roof. The roof and facade gold is one connected network: ridge caps into the copings, wing-gable ridges and barges, pier caps and tower bands. 42/42 targets; 53,868 triangles. **Accepted for now by the director (2026-12-04)** as the provisional detail baseline; gable pitch and opening-rim bands left open; nothing further authorised.
- **NEX-G01 Portal District Gate r3 submitted (2026-12-04; `design/NEXUS_NEX-001.md` section 10):** built from the director-approved concept (`docs/concept-art/NEX-G01_Portal_District_Gate.webp`). The director rejected the r1 crown dip ("upside-down" bulge). r3 uses a convex two-centred pointed arch. Clear width 60 (the Stage A maximum) keeps the step-free ramp landing open; axis y 189.5; 2,710 triangles; all checks clean. Open decisions: width vs concept proportion, springing 27 vs the Stage A placeholder 30–34, axis move, retiring the stand-in. Not accepted.
- **B02 banner stars and gold spire tips (section 9.12.2):** added at the director's request to the sanctuary's exterior and interior banners and to every spire tip. 42/42 targets; 54,420 triangles. Not accepted.
- **NEX-G01 r3b (section 10.1):** after the director's feedback "the gold should continue down", the arch gold rolls run down the jambs to the ground; 2,802 triangles. Not accepted.
- **B02 detail batch d2 (section 9.12.3):** submitted on the director's chat instruction. It adds corbelled buttress pinnacles (clear of the aisle eave), rear corner piers with gold collars, blind lancet arcading on the rear gable and the aisle end walls, and turret crown bands. Portal-ring studs and the broad front stair are left out (Stage C decals; accepted circulation). 42/42 targets; 57,094 triangles. Revision d2b (director feedback): interior glow strips on every nave shaft, connected from base to capital; 57,214 triangles. Revision d2c (director: "i want the portal to match the concept image"): Portal ring rebuilt to the NEX-C03 portal-ring detail, D5 dimensions kept, static vortex surface (animation left to Roblox VFX); 62,098 triangles. Director ACCEPTED the Portal ring, d2, d2b and NEX-G01 r3b as submitted (2026-12-04). The B02 detail baseline is d2c; the G01 baseline is r3b (width 60, springing 27, axis y 189.5; stand-in hidden, not deleted).
- **Portal District finalization (section 11, submitted 2026-12-04):** on the director's instruction the dormant regional portals, Stage A placeholder buildings, superseded stand-ins and district placeholder lamps were deleted; the sanctuary (d2c), NEX-G01 r3b and all routes are preserved; six empty Stage C landscaping reserves are outlined (front gardens, side courts, rear corners); the approach ramp head was made flush to the platform; perimeter and accessibility audit clean (rear corners reachable by a 1-stud step, decision requested); 67,226 district triangles. Not accepted yet; Stage C not started.
- **NEX-C04 Arrival Sanctuary r1 (section 12, submitted 2026-12-04):** built in Blender from the NEX-C04 concept on the director's instruction: hall on the Stage A footprint (40-clear pointed portal, 36-clear rear, side archways), front towers, central spire with gold halo, suspended crystal over the arrival dais, curved open colonnades around an arrival plaza with gold rolls on both faces (director feedback), NEX-G01 r3b reused as the gate to the Central Axis (director feedback); Stage A hall, dais, pylons, entry arch and lamps 071-080 hidden; ramp-head gap fixed in a proposal copy. All destinations reachable; 17,028 triangles. Not accepted.
  - **r2 superseded; r3 submitted from concept v2 (section 12.9, 2026-12-04):** the director supplied a replacement concept (`docs/concept-art/NEX-C04_Arrival_Sanctuary_v2.webp`). r3: open pavilion on the Stage A footprint, A-frame portal (24 clear), crossing spire with crystal finial h 68.3 and halo r 29, curved two-arch wings wrapping an oval court on the cross street, low front balustrade, NEX-G01 r3c reused (banners on both faces, section 10.2). Single level; 19,120 triangles. Decisions: raised platform, entrance, rear arches, height, terraces, G01 r3c.
  - **r3b ACCEPTED by the director 2026-12-04 (section 12.10)** as the architecture baseline, as built; G01 r3c (banners on both faces) and the Arrival ramp-head fix were also ACCEPTED 2026-12-04 ("Accept both"). **r3b:** the director asked to remove the front pillar and walls and to angle the rear pillar to align with the wall. The front balustrade, the north gateway towers and the north rails are removed, and the wing end towers are squared to the last arch bay. 17,024 triangles.
- **Arrival District finalization (section 13, submitted 2026-12-04):** on the director's instruction, the superseded Stage A placeholders (hall, dais, pylons, entry arch, terraces L2/R2, lamps 071-082) are deleted. NEX-C04 r3b, the NEX-G01 r3c reuse, the routes and both bridges are preserved. Four empty Stage C reserves are outlined (front gardens 885, side courts 1,409 sq studs each). Stair cheek walls and a ramp-head corner pier close the open stair sides (0 unprotected drops, falls onto lower floors now included). All 21 destinations are reachable, step-free except the gate stairs. 19,888 district triangles. Not accepted; Stage C not started. Open question: apply the same stair-side fix to the Portal District. **r2 (13.9):** on the director's instruction the ramps beside the stairs are removed and the parapet openings closed; no step-free link to the commons or the promenade remains (stairs only); 19,980 triangles; stairs-only links CONFIRMED by the director 2026-12-04 ("Yes, stairs only"). **r2b ACCEPTED by the director 2026-12-04 (section 13.10):** the grey Stage A stair rail blocks that poked through the gold-coped stair cheek walls were removed, and the cheek walls kept; 19,892 triangles. **r2c ACCEPTED by the director 2026-12-04 (13.11):** stair-head newel piers at the four cheek and parapet junctions.
- **Nexus-wide staircase finalization r1 (section 14): ACCEPTED by the director 2026-12-04 ("Accept r1").** the director said "okay make the staircase changes with every staircase" and "Remove ramps too".
  - The Arrival treatment is applied to MER, CLS, POR, GLD, PTY, TRN and FRG (13 flights): ramps removed, grey rail blocks stripped, gold-coped cheek walls added, ramp-head parapet openings closed, newel piers at every stair head.
  - 8,522 triangles; no new unprotected drop; 0 true coplanar overlaps.
  - No step-free route to any district remains. The Portal stair-side question is resolved, and its ramp-head fix is moot.
  - The pre-existing CLS/GLD platform-base ground slit is reported for a separate pass (open).
- **NEX-C05 The Ascendant Sanctum (Awakening Hall) r1b (section 15): submitted 2026-12-04, not accepted.**
  - **Brief:** the director asked to replace the former Class Sanctuary with the Awakening Hall from the NEX-C05 concept (`docs/concept-art/NEX-C05_Ascendant_Sanctum.webp`).
  - **Director answers:** placement "take up the space needed for it"; the Orrery "Hide it"; the entry "Flush floor".
  - **Correction before submission:** "not proportionate to the concept ... remove the walkways ... remove the placeholder buildings for now enlarge it and put it in the middle".
  - **r1b result:**
    - The hall is centred in the Class district and enlarged (plan ×1.5, height ×1.25).
    - The avenue, cross street, placeholder buildings, avenue lamps, shrines and Orrery are hidden; every one can be restored.
    - The district entry arch, parapets, stairs and bridges are kept.
  - **Building:** octagonal Gothic hall with towers, portal and double doors, halo, one apex crystal, a 16-rib vault, and the gold Awakening monument on a 3-tier platform.
  - **Locked interaction:** placeholder only, with no unlock values and no class selection.
  - **Checks:** clean; flush step-free entry. About 17.8k triangles.
  - **Decisions requested:** accept or correct; the later Class district layout. The entry-arch question is answered by section 16.
  - **r1c (15.6):** director: "push it back towards the back a little bit". Centre u 260 → 272; checks pass again. **ACCEPTED by the director 2026-12-04 ("Accept both")** as the NEX-C05 architecture baseline.
- **Shared Nexus PBR material library NEXL r1 (section 18): submitted 2026-12-04, not accepted.**
  - **Director:** develop the shared PBR library from the D06 palette and test it on the Portal Sanctuary only. Validate UVs, density, tiling and Roblox compatibility. Preserve existing geometry. No full Stage C.
  - **Result:**
    - 11 materials, as 1024² tiles at 64 px/stud.
    - All 46 maps pass.
    - UV texel density 99.8 % within 2 %.
    - Geometry hash unchanged.
  - **Proposed:** facade gable roofing (18.3); spinning vortex portal (18.4b) **ACCEPTED 2026-12-04 ("Accept vortex")**.
  - **Rule:** one wall parapet per corner (18.4).
  - **r2 (18.4c):** gates and all permanent structures textured; placeholders untouched (director: "continue the texturing to the gate and all permanent structures").
  - **r2b (18.4d), ACCEPTED by the director 2026-12-04 ("Accept r2b"):** shape-following UVs (director: "the side textures are not straight ... the circle the textures should go in one direction but they should go in a circle"). Rings, arcs, bridges and round parts follow their shape; bridge side courses run parallel to the deck. Revision 2 (director on the inner ring and plaza render: "the textures in this one are not set properly"): sloped copings and wide level arcs now follow the circle, inlays follow their strips, no face is mirrored or folded; density 99.5 % within 5 %. Revision 3 (submitted after acceptance; director: "theres texture issues here and the walkway doesnt connect, make it connect"): one radius per paving ring, continuous radial walkways, darker plaza cells use a tinted Polished Stone (proposal). Then (director: "there is substandtial z clipping going on" / "also make every single pointed facade golden like the one shown"): hidden foundation slab dropped under the plaza, avenue layers re-spaced; gold spikes and collar bands on every stone pointed cap. Then: all stone caps turned gold ("i want the point stone caps to be gold") and reverted ("actually i don want all caps gold"); pointed-cap texture audit ("make sure that their textures properly lineup throuhghout the entire object"): 83 caps remapped from their own outline, course step 0; bridge landings raised over the avenue crossings ("fix this as well"); district cross streets rebuilt as arcs ending flush with the walkways ("the walkway should be connected using a clean l intersection not going passed the intersection"); Arrival end of Arrival–Forge walkway trimmed to the district wall line with L corners ("the x area should be removed the L's are the part i want integrated ...", 2026-12-05).
  - **Open:** acceptance; 2048 vs 1024; trim sheets and the curved-surface UV approach.
- **Circular side walkways r1 (section 17): submitted 2026-12-04, not accepted.**
  - **Director:** "the side walkways should be circular to match the circular center axis".
  - **Change:** the eight district-to-district bridges are bent onto circular arcs concentric with the Central Axis (r 252–272); cross-section, slope and landings are kept; the straight originals are hidden (reversible).
  - **Checks:** same as the originals.
  - **r1b:** the Arrival–Forge arc corrected; all eight arcs are exactly concentric with the Central Axis.
  - **r1c:** junctions fitted to the district platforms and parapets (section 17.2c).
  - **r1d:** all bridge junctions made true geometric L corners (section 17.2d; director: "make sure that all bridge connections have a geometric l intersection").
  - **Open:** whether the district cross streets should also become circular.
- **District entrance gate rollout r1 (section 16): ACCEPTED by the director 2026-12-04 ("Accept both").** Open questions remain: gate size on the diagonal flights; whether the hidden placeholders stay hidden.
  - **Director:** "i need those entrance gates from the other two districts on all districts".
  - **Change:** the accepted NEX-G01 gate (Portal, Arrival) is placed, as linked duplicates, at the MER, CLS, GLD, PTY, TRN and FRG entrances (r 189.5, at platform level). The Stage A entry arches and the clashing placeholder buildings are hidden; this can be undone.
  - **Checks:** clean; the walk-through passes, clear width 59.
  - **Decisions requested:** accept; gate size on the diagonal flights; whether the hidden placeholders stay hidden.
  - **r1 returned, r2 submitted (section 12.8):** director: "it does not match the concept". r2 follows the NEX-C04 views: steep gabled frontispiece (three receding orders, 24-clear door, diamond crystal), slender banner towers, crossing spire to h 82 with crystal finial to h 96.5 and a halo ring r 35, oval arrival court with deep curved colonnades and straight wings with end towers, NEX-G01 as the court gate; terraces L2/R2 hidden (decision requested); 21,248 triangles. Not accepted.
  - **Status:** submitted on PR #108; not accepted. See `design/NEXUS_NEX-001.md` section 9.11.

## ARM-001 Rev 1.5 rounded-head helmet — submitted for Director review (2026-12-03)

Helmet-only revalidation of ARM-001 on the EVN-RIG-R15-r2 rounded head, made on a non-destructive copy (Rev 1.4 preserved and hash-verified).

**Director direction during the revision:**
- Helmet face openings must give ample room for the face.
- They must not obstruct the eyes or mouth.
- This applies to all future headwear.

**Rev 1.5 helmet:**
- Liner refitted (clearance ≥ 0.020 to r2 and the live head.mesh) with a jaw taper.
- Face opening raised by 0.38; eyes and mouth 100% visible from five views. Rev 1.4 covered the eyes completely on the rounded head.
- 1,174 tris; set 5,502 / 6,000. Mount and metadata unchanged.
- `EVN_HairMode = Hide` remains mandatory.
- Rounded head only.

**Deferred and open items:**
- Head nod and turn contacts are up to 0.024 deeper; deferred to production animation.
- UV clean-up is required before export.
- Live rig `EVN_RigVersion` still r1 (Development).

**Three-slot manifest (proposed):**
- Helmet / Chest (chest, pauldrons, bracers, glove-look texture) / Legs (legs, boots).
- Independent meshes.
- Three icon previews.
- Stage D five-item package archived as a locked checkpoint.
- Hands / Gloves retention (#52) reconciliation is open for the Director and Development.

**Not authorized:** export, upload, Studio edits, gameplay integration, ARM-002 / Guardian work, Void Reaver work.

## ARM-001 Rev 1.5 and three-slot grouping — director approved (2026-12-03)

**Approved:**
- ARM-001 Rev 1.5: the rounded-head helmet, including the raised face opening and the silhouette change.
- The three-slot equipment grouping, Helmet / Chest / Legs.

**Superseded:** the Hands / Gloves retention amendment (2026-12-02, #52).
- Bracers belong to Chest.
- Boots belong to Legs.
- The glove look stays an equipment-controlled body texture.
- No separate Gloves or Hands equipment slot.

**Development:** reconcile the schema, item catalogue, icons and persistence mapping under #52 before registration.

**Still not authorized:** export, the UV clean-up pass, final icons, upload, Studio edits, gameplay integration.

Rev 1.4 is preserved and locked as the blocky-head checkpoint.

## ARM-001 Rev 1.5 UV clean-up and three-slot export — completed for Director review (2026-12-03)

Director authorized the helmet UV clean-up pass and the three-slot export. Both were completed (implementer-reported).

**UV clean-up:**
- Helmet re-unwrapped with the Stage C recipe at the set density into atlas texels no other mesh uses.
- Only its texels were rebaked from the unchanged procedural author material, into a Rev 1.5 copy of the shared atlas. The pipeline was first proven by rebaking the approved Rev 1.4 helmet against the locked texels.
- Density outliers fell from 226 triangles to 1. Palette and PBR are in range.

**Three-slot export (new Stage D revision package):**
- Helmet 1 / Chest 18 / Legs 14 meshes, 5,502 tris, Mount empties, 1024 maps, Stage D FBX convention.
- Reimport is exact. The 32 unchanged meshes are identical to the locked Stage D export.
- The five-item Stage D package remains the locked archived checkpoint; WPN-001 is unchanged there.

**Integrity:** all locked sources unchanged.

**Still not authorized:** final icons, upload, Studio import, registration, integration. Development still owns the schema / catalogue / persistence mapping under #52.

## ARM-001 Rev 1.5 final three-slot icons — completed for Director review (2026-12-03)

Director authorized the final three-slot icons. Completed (implementer-reported).
- Helmet / Chest / Legs, one icon per approved inventory item, to EVN-ICON-r1 with no settings changed.
- Rendered from the approved meshes on the Rev 1.5 atlas through object-linked material slots; no mesh, UV or material edited. Mannequin-supported presentation; the helmet is shown on the EVN-RIG-R15-r2 rounded head.
- The Chest icon now carries the bracers and the Legs icon the boots, following the approved grouping.
- Highlight clipping is measured with the same metric as the approved five icons (which it reproduces) and is within the range the Director accepted for them; the light rig was not tuned.
- Locked files and the approved Rev 1.5 sources were hashed before and after: unchanged.
- Added to the three-slot Stage D Rev 1.5 package for Director review.

**Still not authorized:** icon upload, registration, Studio import, integration. Development still owns the schema / catalogue / icon / persistence mapping under #52.

**Director approval (2026-12-03):** the three final icons are approved as delivered, including their highlight clipping. Upload and registration still need authorization.

## ARM-001 Stage D Rev 1.5 final verification and CGA-04 handoff — submitted for Director approval (2026-12-03)

Director assignment: verify the complete three-slot package and prepare the Development handoff; verification only.
- **Result: PASS with findings** (implementer-reported).
- **Package, checked from the delivered files:** FBX reimport identical to the approved sources; 33 meshes and 5,502 tris; mounts on their body-part centres and matching the manifest; sizes, 1024 maps, the three approved icons and all package hashes consistent; all locked files unchanged. WPN-001 stays in its approved package, unchanged and compatible.
- **Rounded head:** minimum clearance met; eyes and mouth fully visible; hair hidden by metadata; core poses unchanged; the delivered helmet behaves identically to the approved source in every pose case.
- **Findings:**
  - Extreme overhead arm raises (150–170°) press the lower-arm pieces into the taller cheek guards more than the submission evidence showed. Recorded as a new deferred animation item alongside the head-nod / turn contacts. No geometry change.
  - The live rig still reports r1; Development must reconcile it.
- **Manifest:** the approved three-slot manifest's outdated icon statement is superseded by a status addendum; the manifest itself is unchanged.
- **Handoff:** one consolidated Development handoff covers paths, files, icons, ownership, mounts, the rounded-head dependency, hair, the three-slot architecture, WPN-001, underarmour ownership under three slots, defects, #52 dependencies and an import / runtime validation sequence.
- **Readiness:** asset-ready only. Upload, Studio import, registration and integration are not authorized; registration stays blocked on #52.

**Director approval (2026-12-03):** the complete Stage D Rev 1.5 package and the CGA-04 Development handoff are approved. The package is asset-ready for Development. Upload, Studio import, registration and integration still need separate authorization; registration stays blocked on #52, and the live rig version must move to r2 during integration.

## ARM-001 Rev 1.6 belt coverage correction — submitted for Director review (2026-12-03)

Director directive: the CGA-04 runtime armour coverage defect (belt visible only at the front and back) originates in the Blender model. Correct it in a separate Rev 1.6 working copy, audit the whole set, and set a permanent standard.
- **Defect (implementer-reported):** the belt was a front band and a back band, each ending flat just short of the lower-torso corners. It had no corner wrap, unlike every other band, and the lower-torso body appearance had no belt band. The sides therefore read as gambeson.
- **Correction:**
  - geometry corner-wrapped to just short of the torso contact planes, with no new triangles; buckle, thickness, material, colour and UVs unchanged;
  - a Chest-owned leather band in the lower-torso body appearance over the belt's height.
  Together they give continuous 360° coverage. Physical side straps are ruled out because the arms rest on the torso sides.
- **Validation:**
  - rest clearance kept, with no vertices inside the arms or hands;
  - strict T-pose, neutral, idle and combat stance unchanged;
  - triangle budgets and three-slot architecture unchanged.
  - Existing hand contacts in torso-twist and extreme test animations deepen by at most the wrap distance. Deferred to production animation, like the earlier lower-torso-corner items.
- **Audit:** no other encircling component (arm bands, bracers, straps, sleeves, boot shafts, trousers) has an uncovered face. Two minor corner gaps already completed by body textures (boot inner face, tunic corners) are reported, not modified.
- **Preserved:** Rev 1.5 sources, the approved Stage D Rev 1.5 package and all locked files are unchanged. The helmet is untouched; its fit issue stays open. WPN-001 untouched.
- **Standard (permanent, all future sets):** every component encircling a body segment gives continuous 360° coverage. Geometry wraps to the corners, and equipment-controlled body textures complete the contact faces. A per-face coverage audit is required before export.
- **Stopped for Director review** before final export, icon updates and Studio integration. In game, the side band depends on Development's body-appearance implementation.

**Director approval (2026-12-03):** the Rev 1.6 belt correction is approved: geometry, lower-torso leather band, deferral of the deepened hand contacts, and the two minor corner gaps as reported only. Export, icon updates and Studio integration still need authorization. The Director then directed a Rev 1.6 helmet refit: the helmet is still too large and does not hug the rounded head, with noticeable gaps, especially at the front.
## ARM-001 Rev 1.6 rounded helmet — submitted for Director review (2026-12-03)

Director direction (2026-12-03): the helmet is still too big and does not hug the head, with noticeable gaps, especially at the front. Make it rounded to follow the head; if the proper fix is to rebuild the rounded shell, do so. Then: bring the visor down a bit; the bottom does not have to hug the head.

- **Cause:** Rev 1.5 moved only the liner onto the rounded head. The outer shell, brow band and cheek guards kept their cube-head size: gaps up to about 0.34 (corners) and 0.29 (front), crown about 0.45 above the head.
- **Method:** a warp of the existing helmet was tried and rejected. The helmet is rebuilt as a rounded shell on the rounded head profile (24 segments, 0.03 off the head, 0.06 thick), with the same open-face design: brow band with centre notch, cheek guards, crest and rim trim. Same transform and mount as Rev 1.5.
- **Result (implementer-reported):**
  - gaps about 0.033 all round; clearance 0.030 / 0.029 (Blender / live head);
  - visor lowered (eye-top margin 0.106); straight skirt;
  - 1,096 triangles (set 5,424 / 6,000); eyes and mouth 100 % visible; manifold, no self-intersections.
- **Texture:** the approved Rev 1.5 pipeline, into Rev 1.6 atlas copies; every other island unchanged.
- **Movement:** rest and core poses clean. Small head-tilt / look-up contacts with the chest plates and the existing overhead-arm extremes are deferred to production animation. Hair hiding stays mandatory.
- Rev 1.5 sources, the approved package and locked files unchanged.
- **Stopped for Director review** before final export, the Helmet icon re-render, package revision and Studio integration.

**Director approval (2026-12-03):** the Rev 1.6 rounded helmet is approved: rounded shell, visor height, straight skirt, and deferral of the small head-motion contacts to production animation. Final export, the Helmet icon re-render, package revision and Studio integration still need authorization.

## ARM-001 Stage D Rev 1.6 package — exported for Director review (2026-12-03)

After approving the Rev 1.6 helmet, the Director authorized the Helmet icon re-render and the Rev 1.6 export.
- **Icon:** Helmet re-rendered to the unchanged icon standard; the setup reproduces the approved Rev 1.5 icon. Chest and Legs icons kept (the belt change alters 0.07 % of the Chest icon).
- **Package (implementer-reported):** three FBX files, 33 MeshParts, 5,424 / 6,000 triangles; Rev 1.6 texture maps; manifest with the two replaced MeshParts and the Chest-owned lower-torso belt band.
- **Checks:** reimport exact. Legs identical to Rev 1.5; Chest identical except the belt; mount positions unchanged. Texture changes confined to the new helmet's atlas area.
- Rev 1.5 package, Rev 1.5 sources and locked files unchanged. The Rev 1.5 package stays current until this one is approved.
- **Stopped for Director review.** Final verification, CGA-04 handoff revision, import, upload and registration not authorized.

**Director approval (2026-12-03):** the Rev 1.6 Helmet icon and the Stage D Rev 1.6 package are approved. The Rev 1.6 package is now the current ARM-001 package; Rev 1.5 is kept as an archived checkpoint. Final verification, the CGA-04 handoff revision, import, upload and registration still need authorization.

## ARM-001 Stage D Rev 1.6 final verification and CGA-04 handoff revision — submitted for Director review (2026-12-03)

Director authorization (2026-12-03): run the final package verification and write the updated Development handoff.
- **Result (implementer-reported): PASS with findings.**
  - Delivered FBX match the manifest and approved sources exactly (33 MeshParts, 5,424 triangles; vertices, mounts and sizes).
  - Helmet clearance and full eye / mouth visibility on the rounded and live heads; hair-hide metadata present.
  - Pose suite on the delivered helmet identical to the source; core poses have no helmet contact; weapon-to-helmet contact in the Swordsman diagonal improves.
- **Findings, deferred:** overhead arm extremes and small head-motion contacts (D-R16-06); live rig version still r1.
- **Handoff revision:** supersedes the Rev 1.5 handoff. It adds the replaced helmet and belt MeshParts, the Rev 1.6 texture maps, the straight skirt, mandatory hair hiding, and the Chest-owned lower-torso belt band, which is required for the 360° belt in game.
- Protected files, Rev 1.5 sources and the archived Rev 1.5 package unchanged.
- **Stopped for Director review.** Import, upload, registration and integration not authorized.

**Director approval (2026-12-03):** the final verification and the revised CGA-04 handoff are approved. ARM-001 Rev 1.6 (Stage D Rev 1.6 package) is asset-ready and not integrated; import, upload, registration and integration each still need authorization.

## ARM-001 Rev 1.7 Valorbound Helmet — Stage A plan submitted for Director approval (2026-12-04)

Director directive (2026-12-04): begin production of the Valorbound Helmet (an ARM-001 helmet redesign) from the Director's concept sheet.
- Official rounded-head R15 rig.
- Match the concept's geometry, curvature, proportions and materials.
- Complete side, rear and interior coverage, with no floating geometry or excessive gaps.
- Preserve facial visibility and neck articulation.
- At most 1,200 triangles.
- Preserve approved assets in a separate revision.
- Helmet only. Stage A planning, then stop before modelling.

**Stage A (implementer-reported):**
- **Revision:** Rev 1.7 folder created. The concept is kept locally (public repository: not copied). Rev 1.6 sources and the Rev 1.6 package are hash-baselined and unchanged. Stage A measurements used a read-only background Blender process; another workstream's open Blender file was not touched.
- **Concept components:**
  - dome with a broad crest ridge;
  - raised brow band with gold trim;
  - gold V crest whose point descends between the eyes and whose arms become forward temple fins;
  - rectangular cheek guards to about chin level;
  - continuous side and rear wall;
  - flared rear neck guard;
  - leather interior.
  The sheet's cloth neck interface is the existing Chest scarf.
- **Decisions requested:**
  - **D1:** the r2 head leaves only about 0.26 studs from the eye top to the head top, where the concept's band + dome need about 0.6. Recommended hybrid: front, sides and back hug at 0.03; only the crown is lifted about 0.12.
  - **D2:** the chest pieces reach z 4.45–4.49 around the neck, so the rear neck guard stays at or above 4.50 with a limited flare. True below-head neck coverage would collide at rest.
  - **D3:** gold trim (concept) vs the approved silver set trim on a Common starter item (EQP-09 restraint awaiting confirmation).
  - **D4:** the "Valorbound" name is not in the canonical documents; the item id stays ARM-001_HELMET.
  - **D5:** material IDs as separate face regions in one atlas, under one SurfaceAppearance.
  - **D6:** keep the approved set steel tone or use the concept's darker steel.
  - **D7:** about 1,000 triangles planned (the concept notes 600–900; cap 1,200).
- **Construction rule:** every plate seated on the shell, with no offset gap (EVN-EQP-STD-002).
- **Gates:** clearance ≥ 0.020 (target 0.030), 0 inside; eyes and mouth 100 % visible; manifold; core poses with no helmet contact; head motion no worse than Rev 1.6, or reported; concept-view and T-pose renders.
- **Stopped for Director approval** before modelling. No Studio, upload or integration.

**Director decision (2026-12-04):** Stage A approved and Stage B authorized, with every recommendation:
- D1 hybrid;
- D2 as stated;
- D3 gold;
- D4 display name "Valorbound Helmet", with any set rename decided separately;
- D5 regions in one atlas;
- D6 the concept's steel;
- D7 about 1,000 triangles.

**Stage B (implementer-reported, submitted for Director review 2026-12-04):**
- **Construction:** surface of revolution on the r2 head.
  - The wall is 0.03 off the head and 0.06 thick.
  - The brow band is a 0.03 step in the profile, z 5.49–5.65.
  - Elliptical dome: outer apex 5.87; the crown is lifted 0.14.
  - The face opening is ±40°.
  - The cheek guards are extruded from the shell itself.
  - The rear flare is 0.055.
  - The crest ridge, V crest, temple fins and rear arrowhead are seated 0.003 above the shell's facet planes.
  - Face regions: steel, dark steel, gold, leather.
- **Results:**
  - 1,036 triangles; manifold; 0 self-intersections;
  - clearance 0.031 / 0.029; eyes and mouth 100 % visible in five views on both heads;
  - core poses with no helmet contact;
  - head motion vs Rev 1.6: nod against the plates 0.044 → 0.009, tilt 0.051 → 0.014, look-up 0.026 → 0.031;
  - hair hide stays mandatory;
  - set total 5,364.
- **Proposed deferrals:**
  - D-R17-01: overhead-arm extremes reach the fins and band; same family as D-R15-11 / D-R16-06.
  - D-R17-02: look-up +0.005; strap contacts of about 0.004.
- **Concept differences noted for review:**
  - lower dome (the approved hybrid);
  - a straight wall;
  - the V kept within the band;
  - flat fins.
- Stages C and D need authorization.

**Director decision (2026-12-04): "Approve as is."**
- The Stage B geometry is approved.
- The concept differences are kept.
- D-R17-01 and D-R17-02 are deferred to production animation.
- Stage C (UVs, materials, atlas) is not yet authorized.
- The Rev 1.6 helmet stays the approved, shipping-ready helmet until a Rev 1.7 package is approved.

## ARM-001 Rev 1.8 Valorbound Chestplate — Stage A Director-approved (2026-12-04)

Director directive (2026-12-04): begin production of the Valorbound Chestplate (an ARM-001 redesign) from the Director's concept sheet.
- Official R15 rig in strict T-pose; match the approved Valorbound style.
- The Chest slot includes the chestplate, backplate, pauldrons, bracers, glove appearance and belt.
- Continuous 360° belt; fitted shoulder armour; independent meshes; clean joint clearance.
- No hanging waist cloth or tabards. Target 2,200 triangles.
- Preserve approved assets. Start from scratch (no existing chest assets reused).
- Stage A, then stop.

**Stage A (implementer-reported):**
- **Preservation:** the concept is kept locally (public repository: not copied). The approved helmet Stage B is hash-baselined (14 files) and its working file frozen; the chest gets its own working file.
- **Measurement:** the R15 rig at rest and in strict T-pose, measured read-only in a separate Blender instance.
  - At rest, the arms hang flush against the torso sides, down to the hands beside the LowerTorso.
  - In T-pose, the upper arms' inner ends come to |x| 0.80 beside the head.
- **Concept components:**
  - breastplate with a raised gold emblem;
  - backplate with leather Y-straps;
  - navy collar;
  - three-lame gold-edged pauldrons;
  - upper-arm bands;
  - bracers;
  - leather belt with a steel buckle;
  - navy undersuit.
  The tassets and lower tunic are excluded by the directive, although the sheet lists tassets.
- **Plan:** 9 MeshParts, about 2,000 triangles; set about 4,470–4,670.
- **Decisions requested (C1–C9):**
  - **C1:** revision placement.
  - **C2:** belt geometry front, back and corners, plus a Chest-owned leather side band in the body appearance (zero-clearance rule).
  - **C3:** the plates end at the torso corners; the sides are appearance.
  - **C4:** a low collar at or below about 4.47.
  - **C5:** upper-arm bands as pauldron mounts (EVN-EQP-STD-002).
  - **C6:** new leather glove and navy sleeve appearance.
  - **C7:** the helmet palette plus navy and slate cloth, with gold extended to the chest.
  - **C8:** "Valorbound Chestplate" (the id stays ARM-001_CHEST).
  - **C9:** pauldrons inside the T-pose envelope, at least 0.02 from the helmet.
- **Stopped for Director approval** before modelling. No Studio, upload or integration.

**Director decision (2026-12-04):** "keep the 360 degree standard, all plates will follow the 360 degree standard; do not keep the chest in 1.7; approve the rest."
- **C1:** a separate revision, Rev 1.8. The chest work was moved out of Rev 1.7, which holds only the approved helmet.
- **C2 / C3:** every plate (belt, breastplate, backplate, pauldron mounting bands, bracers) follows the encircling-component 360° standard:
  - geometry wraps every face it can occupy, at constant thickness, to the corners;
  - it stops just short of the faces the arms rest on, with flat end caps;
  - the remaining arc is completed by Chest-owned body appearance in the component's own material, colour and height band;
  - a per-face coverage audit and six-view renders gate export.
- **C4–C9:** approved as recommended.
- **Stage B (geometry):** Director-approved 2026-12-04 ("we can approve"); see the next entry.

## ARM-001 Rev 1.8 Valorbound Chestplate — Stage B Director-approved, side plates added (2026-12-04)

**Stage B (implementer-reported):**
- **Build:** 8 MeshParts built from scratch: breastplate, backplate, collar, two pauldrons, two bracers, belt. 2,596 triangles at approval, over the 2,200 target (Director decision pending, D-R18-03).
- **Director feedback, two rounds:**
  - a more pronounced emblem, top straps and more plate definition;
  - plates curving in towards the neck, and a top strap continuing the 360° wrap (leather shoulder straps across the torso top).
- **Static validation:** geometry clean, seating 0.0016–0.004, no uncovered face.
- **Approval:** the Director approved Stage B on 2026-12-04 ("we can approve").

**After approval (Director-directed):**
- **Clean-up:** the older armour was removed from the chest working file, keeping the Valorbound Helmet. Every approved revision keeps its own files.
- **Side plates:** "the chest plate side of the bodies still doesnt have anything". The Director chose real side plates and asked to "make them connect on all sides".
  - Steel side plates with gold trims sit on the torso sides, joined to the breastplate and backplate. The bracer and mounting-band ends moved out to clear them.
  - Chest item 2,700 triangles.
  - At rest they pass up to 0.031 studs into the arms, which rest flush on the torso. The Director accepted this (D-R18-05). **The side plates were Director-approved on 2026-12-04 ("Approve both").**
- **Pose validation:** the full sweep was not re-run, per Director instruction (D-R18-04).

## ARM-001 Rev 1.9 Valorbound Greaves — Stage A and B, Stage B Director-approved (2026-12-04)

Director directive (2026-12-04): begin production of the Valorbound Greaves (an ARM-001 redesign) from the Director's concept sheet.
- Official R15 rig in strict T-pose; match the Valorbound helmet and chestplate.
- Thigh guards, knee guards, greaves and boots, all under the Legs slot.
- Continuous 360° strap coverage; independent meshes with knee and ankle clearance.
- No inner-thigh armour or hanging cloth; at most 1,800 triangles; preserve approved assets.
- "When you get to plan a for grieves go to plan b too": Stage B was authorized straight after Stage A.

**Stage A decisions (G1–G8, applied as recommended, open to Director change):**
- **G1:** a separate revision, Rev 1.9.
- **G2:** one Legs item that includes the boots, following the three-slot structure.
- **G3:** the knee guard belongs to the LowerLeg.
- **G4:** no geometry on the inner-leg contact faces. The inner arcs are Legs-owned appearance in each component's own material.
- **G5:** trousers and hip panels as appearance.
- **G6:** the Valorbound palette.
- **G7:** "Valorbound Greaves".
- **G8:** the boot belongs to the Foot. Amended in Stage B: no shaft cuff; the greave's lower edge sits over the boot.

**Stage B (implementer-reported):**
- **Build:** 6 MeshParts, 1,400 triangles. Per leg:
  - an outer thigh plate with a 360° strap (136);
  - a greave with a 360° knee strap, a pointed knee cop with gold star ridges, a calf strap and a buckle (476);
  - a boot with a square toe and raised sole (88).
- **Validation:** geometry clean; nothing inside any body at rest.
  - Knee (0–150°), ankle (±45°) and hip (−110° to +30°) rigid flexion are body-level.
  - The exception is the greave vs thigh at 75° knee flexion, 0.002 over the margin (D-R19-01).
  - The full pose sweep was not run (D-R19-02).
- **Open by design:** inner-arc appearance (D-R19-03) and hip panels (D-R19-04), both for Stage C.
- **Integrity:** every protected and approved baseline is unchanged. The chest baseline was re-taken after the Director-directed side plates.
- **Stopped for Director review.** Stage C and D are not authorized. No Studio, upload or integration.

**Director decision (2026-12-04):** "Approve both": the Greaves Stage B geometry and the chest side plates are approved. G1–G8 stand as applied, including the amended G8. Stage C (materials, UVs, appearance maps) needs explicit authorization.

## ARM-001 Rev 2.0 Valorbound set — Stage C and Stage D for all three items (2026-12-04)

Director directive (2026-12-04): "continue all stages now for all gear", authorizing Stage C (materials, UVs, appearance) and Stage D (export) for the Valorbound Helmet, Chestplate and Greaves.

**How the work was done:**
- A new Rev 2.0 working file copies the approved Rev 1.9 file, so the Rev 1.7–1.9 files stay frozen. The geometry is unchanged (vertex deviation 0).

**Stage C (implementer-reported):**
- One shared atlas at 85 px/stud (1024) and 170 px/stud (2048 master). The right-side pieces share the left-side texels.
- A procedural Valorbound material keyed on the Stage B region attribute, baked to BaseColor, Normal, Roughness and Metalness.
- QA: texel density 0.84–1.04 of the set; 0 overlapping texels; palette ΔE ≤ 0.9; PBR ranges ≥ 99 %.
- Body appearance (inner arcs, navy under-layer, torso side completions) and the concept's hip panels delivered as a manifest specification. D-R19-03 and D-R19-04 are closed as "spec delivered".

**Stage D (implementer-reported):**
- A three-slot package: 15 MeshParts, 5,136 triangles; three FBX with mounts, three icons, a manifest and hashes.
- The reimport is identical, and the file check passes.
- Every protected and approved set is unchanged.

**Open:**
- The full QA pose sweep was not run, per Director instruction (D-R18-04 / D-R19-02); D-R19-01 remains.
- The Rev 1.6 package stays current until approval.

**Director decision (2026-12-04):** "Approve Rev 2.0": the textures, icons, hip-panel appearance and the package are approved. The Rev 2.0 package is now the current ARM-001 package and supersedes Rev 1.6, which is kept as an archived checkpoint. The pose sweep finding stays open. A CGA-04 handoff revision is next. No Studio, import, upload, registration or integration.

## ARM-001 Rev 2.1 Valorbound starting-armour package (2026-12-04)

Director requests after the Rev 2.0 approval: a real 360° belt ("Real 360° belt", accepting about 0.03 overlap with the resting arms); the blue under-armour delivered as body textures ("Body texture maps"); and all checks plus a handoff so ARM-001 can replace the old starting armour.

**Implementer-reported:**
- A copy of the approved Rev 2.0 file; Rev 2.0 stays frozen.
- The belt is one closed loop (set 5,216 triangles); the other 14 meshes are unchanged.
- Shirt / Pants templates carry the under-armour, inner arcs and hip panels.
- The atlas was re-baked at the same density; all texture checks pass.
- The full QA pose sweep ran, closing D-R18-04 / D-R19-02; the large-motion findings go to production animation.
- Package with body templates and a CGA-04 handoff for replacing the starting armour; reimport identical; protected sets unchanged.

**Director decision (2026-12-04):** "Approve Rev 2.1": the package and the CGA-04 handoff are approved. The Rev 2.1 package is now the current ARM-001 package and the approved replacement for the starting armour; Rev 2.0 is kept as an archived checkpoint. No Studio, import, upload, registration or integration.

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
