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

## Void Reaver combined Stage A+B — ARM-203 and WPN-203 submitted (2026-12-02, pending director review)
**Director authorization (2026-12-02):** simultaneous production of ARM-203 Void Reaver Set and WPN-203 Void Reaver Dagger (Assassin, Transcendent, dual wield) as one collection, combined Stage A + B, from the approved concept artwork. Stop before Stage C. EVN-EQP-STD-002 is binding (already registered by PR #93).

**Asset Team report (implementer-reported; measured on a diagnostic instance of EVN-RIG-R15-r1):**
- Rig: the official file was used through a strict T-pose modelling instance and a separate diagnostic instance; all 15 part sizes matched the rig data exactly; the source was never modified.
- ARM-203: 16 meshes, 7,536 / 9,500 tris (largest: helmet 1,732 / 1,800), all manifold.
  - Hood: rigid pointed cowl with a recessed enclosed face, seated Y visor, and a silver face lip and brow crest following the shell.
  - Pauldrons: three stacked lames on a fitted mounting strap, with an upper-arm band.
  - Supports are modelled throughout (straps, bands, backing plates, crystal housings).
  - No inner-thigh geometry; 0 left/right leg contacts in 59 diagnostic poses.
  - Strict T-pose: no helmet contact.
  - Clean or near-clean: rest, head yaw, shoulder flexion, elbow to 90°, wrist rotation, hip extension, knee to 110°.
- WPN-203: one mesh, 1,410 tris per dagger; 4.000 / 1.200 / 2.800, width 0.820, thickness 0.258 (verified).
  - Attachments (mesh-local): Grip (0, 0.875, 0) orientation (0, 90, −180) derived from the R15 hand frame; TrailBase (0, −0.42, 0); TrailTip (0, −2.80, 0).
  - The same mesh and Grip serve both hands, with no mirroring.
- Combined: daggers clear of armour and body in 50 of 59 poses; equipped total 10,356 / 15,500 tris.
- **R15 lesson:** in the strict T-pose the upper-arm end face sits at x 0.80, 0.21 from the head's side. Helmet half-width must stay below it, and nothing on the arm may rise above its rest top.

**Open:**
- **D-1:** the approved 1.20 handle section cannot clear the 1.07-deep R15 hand in the forward grip; with the guard 0.05 clear, the pommel sits 0.135 inside the hand.
- **D-2:** forward grip versus a reverse-grip variant.
- Concept-fidelity compromises forced by the R15 constraints (hood width, pauldron coverage).
- Articulation records (hip tassets, elbow beyond 105°, extreme wrist poses).
- Development dependencies: `dual_daggers` weapon type, off-hand mounting, attachment creation, underarmour delivery (CHAR-01).

**Status: pending director review; Stage C not started.** No export, upload, Studio or integration. Assets, renders and detailed reports remain local.

## ARM-203 Stage B revision r2 + 360° equipment design continuity (2026-12-02, pending director review)
**Director decisions (2026-12-02):**
- ARM-203 Stage B r1 **not approved**. A geometry-only revision was ordered: continuous arm energy bands; torso side armour connecting front and rear; leg bands around the leg components with developed side and rear surfaces; sculpted, angular, layered pauldron upper surfaces; hood rebuilt without the conical peak (natural swept-back silhouette); a distinct fitted mask; no trim clipping or burying; concept fidelity through geometry. Budgets and source revisions preserved. Stop before Stage C.
- New permanent **360° equipment design continuity** extension of EVN-EQP-STD-002 for all future equipment (`design/EVN-EQP-STD-002.md` Rev 1.1). Existing violations are deferred revisions only.

**Asset Team report (implementer-reported; diagnostic instance of EVN-RIG-R15-r1):**
- r2 geometry: 17 meshes (new separate fitted mask), 9,396 / 9,500 tris, all manifold.
  - Hood: a real front opening with an integral raised rim; swept-back crown.
  - Bands and channels: continuous round the front, outer face and back, with finished caps at the zero-clearance faces.
  - Torso: corner wraps.
  - Legs: outer shin, calf and rear thigh plates.
  - Pauldrons: keeled lames with a chevron upper cap.
- Results: rest clean; strict T-pose with no helmet contact; elbow improved; knee clean to 90° (110° graze −0.065); 0 cross-leg contacts; WPN-203 clear in 50 of 59 poses. r1 preserved unchanged.

**Open (stricter reading followed):**
- **C-1:** torso side plates versus the approved zero-clearance rule (arms touch the torso sides at 0.000).
- **C-2:** leg bands end at the inner face (EQP-04; legs 0.0049 apart).
- **C-3:** the pauldron upper surface can rise only about 0.05 under the strict T-pose / helmet rule.
- WPN-203 D-1 and D-2 remain open.

**Status: pending director review; Stage C not started.** No export, upload or Studio. Assets and reports remain local.

## ARM-203 Stage B corrective revision r3 (2026-12-03, pending director review)
**Director decisions (2026-12-03):** ARM-203 Stage B r2 **rejected**. Geometry corrections ordered:
- **Hood:** discard and rebuild from the concept (pointed crown, sloping contours, no cylinder or rear bulge, angular opening, integrated brow ornament, angular fitted mask, violet Y kept).
- **Arms:** complete fitted shells with front, rear, upper and underside construction.
- **Pauldrons:** sculpted and tapered.
- **Torso:** actual fitted side armour; corner wraps are not enough under 360° continuity. This is an explicit exception to the zero-clearance rule.
- **Legs:** clean, level circumferential bands.
- Visual concept fidelity must be judged independently of numerical tests. Stop before Stage C.

**Asset Team report (implementer-reported; diagnostic instance of EVN-RIG-R15-r1):**
- r3: 17 meshes, 8,464 / 9,500 tris, all manifold.
- Hood rebuilt (teardrop pointed crown, brow overhang, angular opening, crest projected onto the shell); angular fitted mask.
- Arm shells wrap all four faces; one tapered pauldron cap; fitted torso side plates; level leg bands.
- Exception overlaps at rest are concealed between arm and torso (≤ 0.031) and recorded.
- Rest otherwise clean; strict T-pose with no helmet contact; elbow and knee clean to 90°; 0 cross-leg contacts; WPN-203 clear in 50 of 59 poses.
- **Not reported as passed:** the hood's side and rear silhouette still read rounder than the concept, and the pauldron is limited in height. Both are driven by the strict T-pose helmet-clearance rule and the R15 head size.
- r1 and r2 preserved.

**Open:** C-2 (inner-leg band caps), C-3 (T-pose clearance versus hood flare and pauldron height), D-1, D-2.

**Status: pending director review; Stage C not started.**

## ARM-203 Stage B r3.1 — hood and mask refit to EVN-RIG-R15-r2 (2026-12-03, pending director review)
**Director decision (2026-12-03):** after approving EVN-RIG-R15-r2 as the authoritative rig, the director approved refitting the ARM-203 mask and narrowing the hood crown against the rounded gameplay head.

**Asset Team report (implementer-reported):**
- The working rig instances now carry the r2 head.
- **Hood:** rounder, narrower teardrop sections with a sharper pointed crown. From the rear it now reads as a pointed teardrop, the main r3 shortfall. Minimum clearance to the head 0.032.
- **Mask:** refitted onto the outermost head surface (gap 0.025–0.124, nothing inside); it sits 0.023 inside the hood.
- Other pieces are unchanged; 8,464 tris.
- **Head poses:** rest, strict T-pose and yaw ±70 clean for the hood; nod grazes are the same as r3. WPN-203 is clear in 50 of 59 poses.
- r3 is preserved. Crown faceting is left for Stage C smoothing.

**Status: r3 + r3.1 pending director review; Stage C not started.**

## ARM-203 Stage B r4 — geometry refinement (2026-12-03, pending director review)
**Director decision (2026-12-03):** r3 / r3.1 called "a significant improvement". The director asked for a targeted refinement on the approved rounded-head rig, refining rather than rebuilding:
- hood: closer fit, pointed silhouette kept, tapered rear instead of a cylinder, a transition into the breastplate and collar without restricting head articulation;
- mask: a complete shell connected to the hood, Y kept;
- pauldrons: layered upper surfaces with more vertical depth;
- arms: thinner, uniform, symmetric energy strips.

**Asset Team report (implementer-reported):**
- **Mask:** now a full fitted head shell; the head is fully covered.
- **Hood:** seated on the mask with a smaller brow; the rear tapers to a flared, hollow base.
- **Torso:** a rear hood mantle (Backplate) and a front gorget (Chestplate) stay below the hood base. Head yaw is clean; the head-nod grazes grow slightly.
- **Pauldrons:** three stepped, keeled lames (offset ≤ 0.30) plus a layered top kept at 4.44.
- **Arms:** 0.030 strips and 0.035 borders at constant height, mirrored left and right.
- 9,440 / 9,500 tris. WPN-203 clear in 50 of 59 poses (unchanged).
- Rear transition width and the rest-pose pauldron top are reported as **partial**: the strict T-pose clearance rule (C-3) limits both.
- r3.1 is preserved.

**Status: r4 pending director review; Stage C not started.**

## ARM-203 Stage B r5 — breastplate reconstruction + EVN-EQP-STD-002 Rev 1.2 (2026-12-03, pending director review)
**Director decision (2026-12-03):** the ARM-203 breastplate is to be rebuilt as one continuous, connected armour shell round the torso, replacing the separate front, rear and side foundation plates. Requirements:
- the existing angular design is carried round the torso with continuous metallic trim;
- the chest crystal and the design identity are kept;
- decorative layers are built on the shell;
- upper / lower torso articulation is preserved;
- joining the existing objects does not count.

**New permanent standard (Director-mandated):** EVN-EQP-STD-002 Rev 1.2, **Unified Armor Shell Construction**:
- primary armour shells (breastplates, helmets, vambraces, greaves and similar) use continuous fitted geometry round their body region, never disconnected front / rear / side panels;
- decoration is supported by the shell;
- the shell has consistent thickness, clean corners and full coverage;
- joining meshes does not satisfy the rule;
- independently articulating regions stay separate.

Existing violations are recorded without reopening anything: ARM-001 (front + back plates), ARM-002 Rev 2.0 (held), and the ARM-203 belt and leg guards.

**Asset Team report (implementer-reported):**
- The UpperTorso armour is now one closed shell (24 points round the torso, 1 connected component, constant 0.030, true corner arcs, continuous silver top border and rim edges).
- Pectorals, V plates, trims, crystal, gorget, back plates and hood mantle are rebuilt seated on the shell.
- The 3.62 / 3.12 silver lines are carried continuously front → side → back; they are flush on the arm-contact side face.
- The Backplate object is merged (16 meshes).
- 9,480 / 9,500 tris. WPN-203 50/59 unchanged.
- Against the r4 plates in the same poses:
  - belt contacts improve (−0.027 → −0.018);
  - the slash upper-arm contact (−0.373) is gone;
  - resting arm overlap −0.033 (was −0.031);
  - head-up hood contact −0.066 (was −0.056);
  - shoulder flexion 170 −0.031 (was −0.022).
- Pauldron topology was trimmed for budget with zero surface change.
- r4 is preserved.

**Status: r5 pending director review; Stage C not started.**

## ARM-203 Stage B r6 — final geometry refinement (2026-12-03, pending director review)
**Director decision (2026-12-03):** targeted corrections of r5:
- arms: the front energy pattern is the master, continued uniformly round the sides and rear, with the upper channel entirely below the pauldron;
- breastplate: the unified shell is completed across the torso top (no flat platform), integrated with the front / side / rear, and the rear corners are recontoured;
- hood: slightly deeper forward overhang at the face only;
- visor: the Y stem extended downward;
- shoulder, neck and waist articulation preserved.

**Asset Team report (implementer-reported):**
- **Arms:** one master pattern (silver 0.035 / violet 0.030 / silver 0.020) on every face of both arm shells. The upper-arm group is level at 4.02–4.105, and the pauldron lames are raised (lowest edge 4.13) so the channel sits below them.
- **Breastplate:** the shell now rolls over the torso top (chamfered silver edge, top at 4.503 under the hood base at 4.51, oval neck opening 0.53 × 0.505); still one connected component. The rear plates sit inside the corner arcs and the mantle is recontoured.
- **Hood:** face overhang +0.029 (brow 0.13, lip 0.06); width unchanged.
- **Visor:** Y stem to 4.72, seated on the panel.
- 9,456 / 9,500 tris. Head yaw clean; head-up improves (−0.047). WPN-203 50/59 unchanged.
- **Reported trade-off:** covering the shoulder corners adds the shell thickness to the R15 rig's own T-pose / shoulder-raise overlap (T-pose −0.241, landing −0.138, slash −0.118, ART-ARMOUR). Stopping the top at |x| 0.78 would restore the r5 shoulder results; that is a director decision.
- r5 is preserved.

**Status: r6 pending director review; Stage C not started.**

## ARM-203 Stage B r7 — belt attached to the breastplate, one Chest item (2026-12-03, pending director review)
**Director decision (2026-12-03):** the belt attaches to the chestplate with a 360-degree wrap; the two will eventually be one item.

**Implementation (implementer-reported):**
- **Item structure:** one Chest-slot item made of two rigid parts: the breastplate (UpperTorso) and the belt (LowerTorso). The waist is an articulating joint, so the meshes are not fused (EVN-EQP-STD-001; EVN-EQP-STD-002 Rev 1.2).
- **Belt:** rebuilt as a continuous 360-degree shell (same rounded footprint and 0.030 thickness as the breastplate) with buckle, keepers and gems seated on it. This clears its Rev 1.2 violation.
- **Attachment:** the breastplate shell continues into a skirt that flares over the belt top on front / back (flush on the arm-contact sides), with a 0.010 articulation seam hidden by the flare.
- **Waist articulation:** breastplate ↔ belt in torso lean −0.020 (r6 −0.018); no torso-twist contact. Belt ↔ resting forearm −0.031 under C-1.
- 9,496 / 9,500 tris. WPN-203 50/59 unchanged. r6 is preserved.

**Status: r7 pending director review; Stage C not started.**

## ARM-203 Stage B r8 — ridged shoulder cap wrapped to the breastplate (2026-12-03, pending director review)
**Director decision (2026-12-03):** the pauldrons are wrapped round the shoulder so they look continuous with the breastplate, the flat black slab on top is removed, and the shoulder design continues a little upward.

**Implementation (implementer-reported):**
- **Cap:** the flat top plate and chevron slab are removed. The top lame continues into an angular ridged cap (silver ridge) rising to 4.525 toward the outside.
- **Connection:** the cap reaches inward to x 1.045, meeting the breastplate's roll edge. The shoulder articulates, so the pauldron stays a separate rigid part and the connection is visual.
- **T-pose:** the ridge height follows the strict T-pose hood-clearance curve; no helmet contact.
- **Arm raise:** grazes with the breastplate up to 0.042 (abduction 30, landing, slashes), the cost of the inward wrap.
- 9,444 / 9,500 tris. WPN-203 50/59 unchanged. r7 is preserved.

**Status: r8 pending director review; Stage C not started.**

## ARM-203 Stage B r9 — level arm bands, pauldron wrapped front and back (2026-12-03, pending director review)
**Director decisions (2026-12-03):**
- the pauldron front and back sections should wrap round;
- both arm bands should keep the front's size and shape all round;
- the top band's larger black area under the energy stripe should run all round;
- if it clips the elbow, shorten it all round.

**Implementation (implementer-reported):**
- **Pauldron:** lames and the ridged cap start at x 1.045 on the front and back (wrapping to the breastplate), thinning toward their inner ends (no torso contact in the dodge-roll tuck).
- **Upper-arm band:** level all round, with the stripe group just under the pauldron (4.05–4.135) and a black band below to 3.95. It was shortened from 3.62, which clipped the forearm at elbow 90 (−0.309).
- **Forearm band:** level all round at the front's size (2.72–2.88); vambrace plate removed.
- **Elbow:** clean to 90 degrees; deep flexion (105+) touches more than r8.
- 9,244 / 9,500 tris. WPN-203 50/59 unchanged. r8 is preserved.

**Status: r9 pending director review; Stage C not started.**

## ARM-203 Stage B r10 — pauldron layers wrapped all the way round (2026-12-03, pending director review)
**Director decisions (2026-12-03):**
- revert the raised-pauldron / inner-shoulder-plate attempt;
- the sides of the pauldron should wrap around with the energy band beneath them (the cut-off ends looked unfinished).

**Implementation (implementer-reported):**
- The attempt is fully reverted (pauldron and breastplate as r9).
- The pauldron's three stepped layers are now closed rings round the upper arm, like the energy band: front, outer, back and a thin (0.024) inner face against the torso, concealed under C-1.
- The inner-face wrap moves into the torso in arm abduction (−0.11 / −0.18) and the dodge-roll tuck (−0.30). It is hidden inside the body and recorded.
- 9,452 / 9,500 tris. WPN-203 50/59 unchanged. r9 is preserved.

**Status: r10 pending director review; Stage C not started.**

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

## Void Reaver collection — director development hold (2026-12-03)
**Director decisions (2026-12-03):**
- ARM-203 Stage B r10 is accepted as the current development baseline, with deferred revisions (#106). This is not release acceptance, independent QA or permission to merge PR #94.
- The entire Void Reaver collection (ARM-203 + WPN-203) is on indefinite development hold.
- Do not begin Stage C, further geometry revisions, exports or integration.
- Production priority moves to the Swordsman, Ranger and Mage release requirements of the Christmas Alpha roadmap (Assassin is deferred post-launch).

**Preserved:** all source files, checkpoints r3.1–r10 and review evidence (local, not in this public repository).
**Backlog (kept open):** #106 pauldron inner-wrap articulation polish (abduction −0.11 / −0.18, dodge-roll −0.30, rest −0.014); r6 shoulder-corner top cover (T-pose −0.241); deep elbow flexion −0.145; head-nod grazes; leg guards rebuild to EVN-EQP-STD-002 Rev 1.2; C-2, C-3; WPN-203 D-1 / D-2.
**Resume:** only by explicit director authorization.

