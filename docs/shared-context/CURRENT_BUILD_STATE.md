# Current build state

**Last updated:** 2026-12-04. Roblox universe 10780128562, place 107134714408974. **The game has never been published.**

Every implementer report below is *implementer-reported*. Director acceptance is stated where it was given; independent verification is not established unless stated.


## Director clarification — rounded R15 head (2026-12-03)
The Director confirms the character head changed from blocky to rounded. The rounded classic R15 head is the authoritative target for future asset fitting, not the obsolete blocky head proxy. This is a geometry change as well as the previously reported CGA-03B face/hair correction (r3 v267, fingerprint 43aead40). Development reports unchanged head dimensions, attachments, wrap cage, body proportions, joints and animation contracts; exact rounded mesh and Blender parity are not independently verified. Development must supply the current authoritative head/rig reference to Asset and Animation Production, with revision identification and fit evidence. Revalidate ARM-001 and ARM-002 helmets on non-destructive copies; use the rounded reference for ARM-003–006 hoods, masks and helmets. Hold new headwear fitting until reference synchronization; no automatic remodelling, source unlock, Guardian hold release, Studio edits or export authorized. Preserve prior checkpoints and record fit defects separately. CGA-03B r3 acceptance is separately recorded in PROJECT_CONTEXT and merged PR #96.

## Director decision — UI development hold (2026-12-03)

The director accepted **EVN-UID2-b01 r3 / v296 / `9d5eba38`** as the **working System Menu development baseline** and paused further UI development to prioritize core gameplay. This is **not** UI-D Rev 2.0 Checkpoint 1 and **not** Production Ready.

| Item | Value |
|---|---|
| Latest saved Studio build | **v296** (Team Create save), EVN-UID2-b01 r3 |
| Script fingerprint | **`9d5eba38`** (147 scripts; 149 authored source containers) |
| Asset manifest | Local `UID-R2-ASSETS-r3` (asset IDs kept local, not in this public repository). No uploads in r3's final pass; floor-circle and aura artwork removed from the interface but kept registered |
| Recovery points | r2 v285 / `a5018bb0`; r1 v273 / `3cc51772`; CGA-03B r3 v267 / `43aead40` (director-accepted) |
| State | Development switches saved off. Not published |
| Studio | **Released by UI Development to Main Development** (see `ACTIVE_DEVELOPMENT_LOCK.md`) |

All implemented UI functionality, artwork, animations, source and recovery checkpoints are preserved. The approved gameplay HUD baseline (UI-I Checkpoint 1, below) is unchanged.

## Current Swordsman development baseline

**EVN-CGA04-b01 r8 / v350 / `c5f76440`** (163 scripts; switches saved off; not published; no uploads; no live DataStore writes). **Conditionally approved by the director (2026-12-04) as the Swordsman functional development baseline**: a playtest-ready development checkpoint only, NOT final Swordsman completion, production readiness or merge approval; the Swordsman is not complete until the director's personal real-input playtest findings are reconciled (PR #129 director review). Outstanding: production animation, VFX and SFX; balancing (CGA-11); independent QA; **CGA-10 network-authority security gate** (>300 / 400 ms RTT, jitter / loss, two clients, adverse collision / strikes, server path and correction telemetry independently validated; the 400 ms BR-11 classification miss is tracked, not waived); **BR-09 second client = hard release gate**; **#86 open**. Development-only Blade Rush suppression on non-Studio servers is an intentional hold. CI checks other than Vercel are implementer-reported. Record: `design/CGA04_R8_SWORDSMAN_PLAYTEST.md`.

**EVN-CYCLE-02 Core Gameplay Expansion (director, 2026-12-04): at the consolidated acceptance gate.** Latest Studio checkpoint **EVN-CYCLE02-b01 c10 / v392 / 03487d50 (195 scripts)**, the acceptance candidate after the PR #138 review corrections (c09 v387 / `7d951328` kept as recovery; 27-suite regression **972/972** in one clean session, Cycle02CorrectionTests 23/23 (995/995 combined)); switches saved off; not published; no uploads; no live DataStore writes. Built on c08 v382 / `9da9a4a0` (CGA-08 enemy and boss framework, structure only; EVN-ENM-001 enemy stat dataset missing) and c07 v377 / `bf792bc0` (CGA-07 progression; EVN-PRG-001 r2 approved P1-P14 + PR #135 safeguards; values `evernight-balance.json` v0.3.0). c09 adds the quest framework EVN-QUEST-FW-r1 (registry, QuestOps, QuestService, WorldService, DungeonService; Chapter 1 ids reserved, no content) and the integrated server-authoritative loop. Cga09QuestTests 32/32, IntegrationLoopTests 11/11, consolidated regression 970/972 (E4-32/38 order-dependent only); implementer-reported. Records `design/CGA07_CHECKPOINT.md`, `design/CGA08_CHECKPOINT.md`, `design/CGA09_CHECKPOINT.md`; playtest `design/EVN_CYCLE02_PLAYTEST_CHECKLIST.md`. **CGA-10 not started**; the BR-09, #86, CGA-10 network-authority and 400 ms gates stay open.

**Sequencing (director, 2026-12-04):** the Swordsman is the only class authorized for implementation. **CGA-05 Ranger and Mage deferred** (planned, not authorized). **CGA-06 Loot, Economy and Crafting prioritized**: design EVN-ECO-001 r1 **approved as proposed** (D1–D11, 2026-12-04; `design/CGA06_LOOT_ECONOMY_CRAFTING_PROPOSAL.md`); implementation authorized in stages E1–E4. Values: `evernight-balance.json` v0.2.0. **Latest Studio checkpoint: CGA-06 E4, EVN-CGA06-b01 e4 / v369 / `4deb09c8`, 179 scripts, APPROVED by the director (2026-12-04) after the functional economy playtest; CGA-06 implementation complete** (outstanding: final balancing CGA-11, production item assets, multiplayer security and persistence validation CGA-10) (Swordsman B1-B3 equipment, bad-luck protection, chests, inventory expansion, Reclaim page, F8 economy tools; Cga06E4Tests 39/39, regression 849/849; implementer-reported; `design/CGA06_E4_CHECKPOINT.md`; playtest checklist `design/CGA06_PLAYTEST_CHECKLIST.md`). E1 v355 / `de864070`, E2 v359 / `f95eafc8`, E3 v362 / `4c918638` and E4 v369 / `4deb09c8` approved by the director (2026-12-04); all are recovery checkpoints. **CGA-07 progression: design phase** (EVN-PRG-001 r2 for review after the PR #135 design review: private Alpha level cap 5, development cap 15, data cap 30; Chapter 1 validated with canonical quest XP; DEX / VIT alternatives; migration, allocation, ranks, respec and kill-transaction XP specified; decisions P1-P14; no implementation authorized). Open decisions: E3-D1 alchemy bench world placement; E4-D1 item names / art; E4-D2 Chapter 1 chests; E4-D3 bad-luck reading. **Christmas Alpha scope (D10):** Swordsman-only private Alpha target Dec 23–24; three-class public Alpha in January.

Previous baseline: **EVN-CGA04-b01 r7 / v343 / `f7c3ffd0`** was **conditionally accepted by the director on 2026-12-04** as the current Swordsman development baseline (not independent verification, release readiness or class completion). Always-on enemy separation, server-validated horizontal push-out and the provisional 0.3 s rtt cap accepted (director 2026-12-04). **#86 stays open** pending multiplayer and independent QA. Blade Rush: conditional development activation, multiplayer BR-09 pending. Recovery checkpoints: r6 v340 / `88fcf068`, r5 v328 / `8ee8abe0`, **original r4 v319 / `90549568`** (historical; Resolve not to return to gameplay).

## Latest approved build

| Item | Value |
|---|---|
| Build | **EVN-UII-b01 r3** (UI-I Gameplay HUD, Checkpoint 1: Visual Revision 1.2 plus the mandatory layout corrections) |
| Studio version | **v204** |
| Script fingerprint | **`fac50648`** (128 scripts) |
| Asset manifest | v2 `57516d18` (unchanged; no uploads) |
| Recovery checkpoint | UI-I r2 / v200 / `1ff29908`; r1 / v195 / `73266298`. Previous approved baseline: CGA-02 r2 / v187 / `c95115d0` |
| Approval | **Director-approved 2026-12-02 (UI-I Checkpoint 1). Approved development baseline.** Development switches saved off. Not published |

Implementer-reported UI-I summary (approved Checkpoint 1):
- **Reference:** director Revision 1.2 image, [`../concept-art/UI-I_REVISION_1.2_REFERENCE.webp`](../concept-art/UI-I_REVISION_1.2_REFERENCE.webp), over Visual Revision 1.0 and the twelve implementation decisions as amended (spec: [`../ui-ux/UI-I_GAMEPLAY_HUD_SPEC.md`](../ui-ux/UI-I_GAMEPLAY_HUD_SPEC.md)).
- **Live:**
  - portrait, name, level, class line, health, stamina;
  - compass, minimap, region, quest tracker;
  - General chat;
  - Z / C consumables (server-authoritative use, session-only assignments);
  - thin XP bar (implemented development values, not approved balance);
  - minimal aiming dot.
- **Placeholders** (provider contracts, no invented values):
  - 4 ability slots (1–4) and the Ultimate (R);
  - class-resource row (hidden until authoritative state exists);
  - X weapon-stance indicator (inactive);
  - status effects, Awakening crest;
  - Guild / Party tabs;
  - consumable cooldowns.
- **Permanent standards** (spec amendments; apply to all future HUD work):
  - **Spacing:** decorative elements may cross only their own frame borders and never obstruct functional elements, icons, text or resource indicators. Intersections are corrected in the layout geometry, never with ZIndex. Validation uses rendered bounds; `HUD.HudLayoutAudit` runs through the Studio test hook.
  - **Responsive layout:** reference 1920 × 1080; scale clamp(min(vx / 1920, vy / 1080), 0.75, 1.5); anchored to the usable safe area. Verified at the required desktop resolutions and during continuous resizing.
- **Tests:**
  - rendered-bounds audit 80 / 80 (10 states × 8 resolutions) and a 128-size resize sweep;
  - regression 311 / 311;
  - real keyboard input in Studio (r2);
  - Studio client 60 FPS.
- **Unverified (Checkpoint 2):** see "UI-I Checkpoint 2 (outstanding)" below.

Previous approved baseline (CGA-02 r2, v187 / `c95115d0`):
- **Item systems:** server-authoritative item registry, six-tier rarity, per-character inventory (40 slots, development configuration), equipment (7 slots + 2 accessories), per-character Gold with transaction ledger.
- **Not yet applied:** equipment stats are displayed, not applied to combat (CGA-03).
- **Unverified:** live persistence, live migration, live text filtering, real devices, independent audit.

## Pending approval

**EVN-CGA04-b01 r8 / v350 / `c5f76440`: Swordsman playtest build.** **Conditionally approved 2026-12-04 as the Swordsman functional development baseline** (playtest-ready checkpoint; see above). Implementer-reported, not independently verified. Studio **v350 / `c5f76440`** (163 scripts: + `Tests.PushGuardTests`; switches saved off; not published; no uploads; no live DataStore writes). Record and playtest checklist: `design/CGA04_R8_SWORDSMAN_PLAYTEST.md`.
- **Push-out server check** (director condition): a client displacement over a 0.5 s window beyond the locomotion envelope + 2 studs (no latency carry), a wall skip or a wall crossing, an enemy body crossing, or staying inside an enemy body core > 0.35 s is corrected at once. Limit: displacement inside the locomotion envelope equals walking (input-level checks are CGA-10).
- **Blade Rush development-only gate:** `DevOnly`; refused (`devonly`) and shown Unavailable on any non-Studio server.
- **Playtest tooling (F8, Studio + mock persistence only):** one-click level 15 Swordsman with WPN-001 and ARM-001, level 1 / 3 / 5 / 8 / 12 / 15, MP refill, cooldown reset, Thornwolf / pack of 3 / Mossling spawns, arena and production-world teleports.
- **Tests:** PushGuardTests 12 / 12; regression 700 / 700; latency matrix 0 / 80 / 150 / 300 / 400 ms RTT with jitter and loss: zero corrections in legitimate play at every level; all checks pass up to 300 ms; at 400 ms (beyond the 0.3 s cap) BR-11's forged dash over-move was not flagged as a dash correction in 2 of 3 runs (final position stayed on the plan). BR-09 not run.

**EVN-CGA04-b01 r7 / v343 / `f7c3ffd0`: Blade Rush activation.** **Conditionally accepted by the director (2026-12-04) as the current Swordsman development baseline** (see above). Implementer-reported, not independently verified. Studio **v343 / `f7c3ffd0`** (162 scripts; switches saved off; not published; no uploads; no live DataStore writes). Separate from r6 v340 / `88fcf068` and r5 v328 / `8ee8abe0`; **original recovery checkpoint r4 v319 / `90549568`**. Record: `design/CGA04_BLADE_RUSH_ACTIVATION.md`.
- **Blade Rush:** BASELINE for normal gameplay. r2 §3.3: level 8, 20 MP, 14 s cooldown, 3 × 70 % at 0.50 / 0.65 / 0.80 s, dash up to 10 studs (0.20–0.50 s) through the r6 server path plan, standard melee volume; placeholder animation. HUD data provider: Available at level 8, cost 20.
- **Tests:** regression **688 / 688**; MovementSafetyTests 35 / 35 with no override (BR-14 real client input: 9.12 studs, 3 hits, rise 0.00); latency pass 150 ms RTT **18 / 18**. **BR-09 not run** (second client).
- **Decided 2026-12-04:** r6 decisions 1–3 accepted (push-out server check added in r8). **#86 stays open** pending multiplayer and independent QA; production animation / VFX / audio need separate authorization.

**EVN-CGA04-b01 r6 / v340 / `88fcf068`: #86 movement safety (Stage 2 of the CGA-04 Execution Continuation).** **Submitted for director review (2026-12-04). Pending.** Implementer-reported, not independently verified. Studio **v340 / `88fcf068`** (162 scripts: + `Shared.MovementResolver`, + `Tests.MovementSafetyTests`; switches saved off; not published; no uploads; no live DataStore writes). Separate from the MP checkpoint r5 v328 / `8ee8abe0`; **original recovery checkpoint r4 v319 / `90549568`**. Record: `design/CGA04_86_MOVEMENT_SAFETY_IMPLEMENTATION.md`.
- **Root cause (measured):** in lifting C2-07b trials the charging Thornwolf's root (its only colliding part) ended 0.47–0.8 studs inside the player's capsule; physics contact resolution ejected the player upward (≈ 46.5 studs/s) onto the wolf (rise 3.7–3.8).
- **Fix:** enemy and character collision groups no longer collide (bodies never push or lift players); server separation hold before each physics step (approach velocity removed with a speed-aware look-ahead; enemies moved out, never the player); client horizontal push-out limited by walls; `Shared.MovementResolver` path plan (ground-following samples, step 2.5, walkable normal 0.6, three-height body / wall sweep, exact destination occupancy) used by attack advances and the dash; per-frame client probe with dead stop.
- **Astral hyperarmor (director rule):** posture accumulates; a break reached during hyperarmor is held and resolved safely at expiry (at once if hyperarmor ends early; discarded on death).
- **Blade Rush:** still BLOCKED (`blocked`). A test action from the r2 §3.3 baseline runs only through a Studio + Development Grounds override: server path plan, RTT-shifted reconciliation (lateral 1.0 / vertical 0.5 / ahead speed × LatencyGrace), snap-back correction, strikes from server-valid positions.
- **Tests:** MovementSafetyTests **35 / 35** (MS-01–13 moving enemies, walls, slopes, lateral, post-contact, walking, Fang / Astral advances; HA-01–05; BR-00–14). C2-07b × 20: max rise 0.00; BR-02 × 20: max rise 0.00. **BR-09 not run** (needs a second client). BR-10 passed at 150 ms RTT (measured ping ≈ 160 ms). **Regression 688 / 688** (C2-07b passes).
- **For review:** always-on separation instead of a movement-action window; owner-side horizontal push-out; RTT cap 0.3 s (engineering). #86 stays open until director review. **Superseded in part:** Blade Rush activation approved 2026-12-04 and implemented in r7 (above).

**EVN-CGA04-b01 r5: EVN-MP-001 Universal Mana migration (Stage 1 of the CGA-04 Execution Continuation).** **Submitted for director review (2026-12-04). Pending.** Implementer-reported, not independently verified. Studio **v328 / `8ee8abe0`** (160 scripts: + `Tests.ManaTests`; switches saved off; not published; no uploads; no live DataStore writes). **Original recovery checkpoint: r4 v319 / `90549568`** (Resolve). Record: `design/EVN_MP_001_IMPLEMENTATION.md`.
- **Implemented (MP-D0 to MP-D13 as decided in the director review of PR #125):** Resolve and every class spend resource retired; universal MP (server-owned `Mana` / `MaxMana`); regeneration 3 % / 8 % of max MP per second, no suppression, no post-spend delay, none while dead; Swordsman MaxMP 100 flat; costs Fang 10, Crescent 15, Blade Rush 20 (data only), Focus 25, Astral 50 (castable at 50); reject = no change, commit = MP + cooldown atomic, no refund; no MP from hits, posture breaks, finishers or ripostes (strike-token hit deduplication kept); Fang posture-break bonus deleted; equipment keys `MaxMana`, `ManaRegenPct`, `ManaCostPct` (no values); `DEV-CON-003` Test Mana Tonic fixture (25 %, 45 s per character, DevOnly); HUD class-resource provider shows the MP bar and "needs N MP" (data provider only).
- **Resets (MP-D4 / D5):** full MP on a genuine death (server-applied lethal damage within 0.5 s of death) and on transfer to a different server. A player reset, relog or character switch never refills: the same-server per-character snapshot is restored with bounded elapsed regeneration (combat time carried). Profile-failure sessions are bounded by the user's latest same-server character snapshot. **Reconciliation for review:** the Roblox reset is not disabled, so a reset is treated as a non-genuine death and keeps MP.
- **Tests:** ManaTests **41 / 41** (MP-T01–T15 plus character reset, same-server relog, rapid relog, teleport, profile failure, equipment swapping, double-spend, potion cooldown / stacking / cross-character / clamp, genuine-death boundary); client HUD provider check passed. Resolve tests retargeted to MP (SwordsmanAbility 58, Swordsman 30, Combat 54, CombatLive 50, CombatCP2 C2-16, CombatMultiplayer CM-02 / 13 / 14, Char03B K3-19). **Regression 652 / 653**; the only failure is C2-07b (#86).
- **Documents:** Combat Bible Ch06 / Ch07 / Ch08 / Ch15 amended in `index.html` and its Markdown mirror; balance dataset 0.1.1 adds `directorAuthorizedDevelopmentBaselines` (parity OK); Swordsman and MP specifications record the decisions.
- **Next:** Stage 2 (#86 movement safety) saved separately as r6 v340 / `88fcf068` (above); Blade Rush stays blocked.

**EVN-MP-001 r1: Universal Mana System (design reconciliation and architecture plan; documentation only).** **Director-reviewed 2026-12-04: decisions MP-D0 to MP-D13 recorded and implementation authorized (implemented in r5 above).** Original submission:
- **Director decision (approved direction):** universal Mana Points (MP) replace the Swordsman's Resolve; all six classes use MP as the primary ability resource. Requirements: HP = health; stamina = movement and defence; basic and heavy attacks cost neither; ultimates need no full resource; atomic MP + cooldown commit; rejected actions cost nothing; no refunds after commit; passive regeneration, mana consumables, equipment modifiers and progression scaling supported; server authority and no restoration exploits.
- **Proposed (not approved):** Swordsman base MP 100; Fang 10, Crescent 15, Blade Rush 20, Focus 25, Astral 50 MP; regeneration 1 % / 5 % of max per second (the Bible base is 3 % / 8 %, MP-D1). Damage, timings, cooldowns, geometry and unlocks unchanged.
- **Records:** spec `design/UNIVERSAL_MANA_SYSTEM_SPEC_PROPOSAL.md` (model, server rules, resets and exploit table, Resolve retirement inventory, affected-system inventory from a read-only audit of v319, migration plan M0–M8 with test set MP-T01–T15, Bible amendment set, decisions MP-D0–D13); proposed numbers `docs/game-balance-studio/proposals/EVN-MP-001-r1.json` (canonical dataset unchanged); EVN-SWD-ABL-001 supersession notes; GDB §6.
- **Build:** unchanged. **v319 / `90549568` is preserved as the recovery checkpoint** and still runs Resolve until MP is approved and implemented. No Studio edit. Blade Rush blocked (#86). Upload, merge, publishing, live-persistence and UI holds unchanged.

**EVN-CGA04-b01 r4: CGA-04 Swordsman Ability Implementation, Batch 1.** **Submitted for director review (2026-12-04). Pending.** Implementer-reported, not independently verified. Studio **v319 / `90549568`** (159 scripts; switches saved off; not published; **no uploads**; live persistence not activated; System Menu and camera settings unchanged). Recovery: r3 v312 / `8fe2b460`. Record: `design/CGA04_BATCH1_SWORDSMAN_ABILITIES.md`. Basis: the director accepted EVN-SWD-ABL-001 r2 as the development implementation baseline (values = initial PvE tuning).
- **Implemented and tested:**
  - Piercing Fang (line, first target only, +1 Resolve on posture break) and Crescent Edge (240° arc, up to 8 targets);
  - Swordmaster's Focus (2 Resolve; 8 s +15 % crit / +20 % basic posture) on the new `StatusService` scheduler (replace-not-stack; cleared on death, respawn and character change);
  - Astral Severance (full Resolve, 75 s, +50 % vs broken, hyperarmor 0–1.05 s as posture immunity, early cancel ≤ 0.30 s);
  - a Studio-only Astral showcase (Development Grounds only, isolated cooldowns, no profile writes, camera deferred);
  - Resolve generation (+1 per qualifying strike token, duplicates refused, no decay; reset on death and character change; unchanged by swaps);
  - per-character cooldowns by ability id with a versioned profile record and migration (`Extensions.Abilities` v1, future-safe), written in Studio only.
- **Still blocked:** **Blade Rush** (server `blocked`, HUD Unavailable) until #86 is resolved and BR-01–BR-13 pass. Not waived. **#86 stays open** (C2-07b still fails).
- **Deferred:**
  - Astral camera (needs the System Menu setting; UI on hold);
  - the §4.3 movement resolver (with Blade Rush; Fang and Astral use the existing short-advance path, a deviation for review);
  - production VFX, audio and animations (placeholders; upload holds unchanged);
  - live persistence (CGA-10);
  - passives and tree, Awakening, Chapter 1 integration, balance, independent verification.
- **Engine fix:** a pre-existing chain-end race could reset a combo when the next input arrived in the frame after an action ended, so finishers could miss their Resolve. Fixed in CombatService.
- **Tests:** SwordsmanAbilityTests **58 / 58** (new); SwordsmanTests 30 / 30 and CombatTests 53 / 53 (updated to the r2 contract). **Regression 610 / 611**; the only failure is C2-07b (#86).

**EVN-CGA04-b01 r3: CGA-04 Swordsman reference class.** **Conditionally director-accepted (2026-12-04) as the working Swordsman ability-system development checkpoint; not class completion, ability approval, production readiness or merge authorization.** r2 v308 / `05f17ea0` is preserved as the recovery checkpoint.
- **Design reconciliation:** the Swordsman Ability Design Specification EVN-SWD-ABL-001 (`design/SWD_ABILITY_DESIGN_SPEC_PROPOSAL.md`). r1 direction accepted for refinement (Director Review r1). **r2 director-accepted (2026-12-04) as the development implementation baseline** (values = initial PvE tuning); implemented in Batch 1 (r4, above). Contents: director-direction values tagged [DD] as initial PvE tuning baselines; Blade Rush collision design against #86; Resolve reset rules; per-character cooldown persistence; Chapter 1 MQ03–MQ05 sequencing; decision matrix; Alpha scope; implementation dependency report. The missing VFX D01–D09 records are an archival gap (approved VFX direction preserved; no record manufactured).

r3 as submitted: Implementer-reported, not independently verified. v312 / `8fe2b460` (156 scripts; switches off; not published; **no uploads**). Recovery: r2 v308 / `05f17ea0`. Record: `design/CGA04_SWORDSMAN_REFERENCE_CLASS.md`.
- **Ability system on the shared engine:** `Combat.AbilityDefs` (data), `Services.AbilityService` (rules), CombatService intent `"Ability"` (same validate → commit → phases → swept strike → replicate pipeline), live HUD Abilities provider (keys 1–4, R), placeholder VFX, `Ability.Cast` placeholder audio.
- **Bible values only:** Swordsman kit ids (Piercing Fang, Crescent Edge, Blade Rush, Swordmaster's Focus, Astral Severance), unlocks 3 / 5 / 8 / 12 / ultimate 15, Astral Severance 75 s + full Resolve, Resolve 5, longsword only, zero offensive stamina.
- **Signature-ability and ultimate effects are unspecified:** the server refuses them (`unspecified`) and the HUD shows "specification pending". The pipeline is proven with Studio-only fixtures. Assumption: class level = character level.
- **Tests:** SwordsmanTests 30 / 30 (unlocks, weapon family, cooldowns surviving respawn, full-resource ultimate, windup cancellation, server-only damage). Live key presses confirmed HUD, VFX and audio. **Regression 552 / 553**; the only failure is C2-07b (#86, open).
- **Planning only:** department handoffs and `design/CHAPTER1_DEPENDENCY_INVENTORY.md`. Chapter 1 implementation not started.

**EVN-CGA04-b01 r2: CGA-04 runtime audio event framework.** **Basis of the director's continuation assignment (2026-12-04); recovery checkpoint for r3.** Implementer-reported, not independently verified. v308 / `05f17ea0` (153 scripts; switches off; not published; **no uploads, no new audio assets**). Recovery: r1 v304 / `8f07b030`.
- **Framework:** `Shared.AudioCatalog` (data), `Shared.AudioCore` (pure logic), `Controllers.AudioEvents` (client runtime); `Controllers.Sound` is now a façade over it.
- **Capabilities:**
  - animation marker listeners (draft EVN-ANIM-EVT-001 `Footstep_L` / `Footstep_R` accepted);
  - surface-dependent footsteps;
  - spatial audio;
  - equipment-dependent selection;
  - variation and SoundGroup volume controls;
  - blend-safe duplicate prevention (dominant-weight marker plus a per-foot window);
  - safe skipping of unknown, unbound or failed assets (preload detects non-playable files);
  - reserved ability and environment events.
- **Combat:** hit, parry, block and guard break audio is confirmed-only, playing from server `CombatEvent` handlers.
- **Bindings:** placeholders only (engine-bundled sounds plus the ids already in the CGA-03 build).
- **Tests:** AudioTests 14 / 14. Live checks with synthetic marker clips: time-0 marker fires on first play and every loop; 0 doubled footsteps in cross-fades; missing asset skipped; combat audio routed. **Regression 522 / 523**; the only failure is the intermittent #86 test C2-07b.
- **Test fix:** CombatLiveTests reused request ids across runs; it now passes 50 / 50 three times in a row.
- **#86** reopened: it had been closed while C2-07b still fails.
- **Next, on approval of the revised exports (PR #116):** import, validate markers on the real clips, enable marker footsteps, then upload with separate approval.

**EVN-CGA04-b01 r1: CGA-04 Swordsman equipment integration (with the locomotion scope amendment).** **Conditionally director-accepted (2026-12-04) as the working equipment and locomotion development baseline; not full CGA-04 completion or production readiness.** Animation uploads held until the revised audio-marker exports. Implementer-reported, not independently verified. Built on the UI-D Rev 2.0 r3 working baseline v296 / `9d5eba38` (recovery checkpoint).

| Item | Value |
|---|---|
| Studio version | **v304** |
| Script fingerprint | **`8f07b030`** (149 scripts: + `Tests.Cga04Tests`, + `Controllers.Locomotion`) |
| Assets | 17 free uploads under the CGA-04 authorization (4 models: WPN-001, ARM-001 Helmet / Chest / Legs; 13 images: 8 PBR maps, 3 icons, 2 underarmour templates); WPN-001 icon reused. Asset ids in the local registration manifest, not in this public repository. Asset manifest v2 `57516d18` unchanged |
| Recovery | v296 / `9d5eba38` |
| State | Development switches saved off. Not published. No live persistence |

Implementer-reported summary:
- **Three-slot standard (#52 reconciled):** armour slots are Helmet / Chest / Legs. Bracers belong to Chest, gloves are a body texture, and boots belong to Legs. The Gloves and Boots slots and the ARM-001 Hands / Boots items are retired.
- **Migration:** backward-compatible, idempotent load migration. Retired items become their absorbing item (absorbed, not duplicated, when already owned); retired-slot equipment moves to Chest / Legs when it fits, otherwise it is unequipped and kept. No saved data referenced the retired items.
- **Registered:** WPN-001 Ashbound Longsword (two-handed, Swordsman) and ARM-001 Rev 1.5 Helmet / Chest / Legs.
  - Built from the approved packages after hash pre-flight: 33 armour MeshParts, 5,502 tris, sizes matching the manifest, EVN-EQP-ATT-r2 mounts, shared 1024 PBR set.
  - **No item statistics** (none approved; balance dataset is DRAFT). Rarity Common is provisional.
- **Runtime rig:** synchronized to **EVN-RIG-R15-r2** (`EVN_RigVersion` r2 on every rig; D-R15-09 resolved). Live rounded head; helmet leaves eyes and mouth fully visible.
- **Appearance:** equipment-driven underarmour and glove look from the approved Stage C Shirt / Pants templates (Chest → gambeson, sleeves, glove; Legs → trousers, boots). Restored on unequip; never saved. The helmet hides hair (mandatory Hide) and restores it on unequip.
- **Locomotion (amendment; CGA-L1 / L2 / L3):**
  - The four approved unarmed clips were imported from `.rbxmx` (Loop, Core) and replace the default idle / walk / run.
  - Clip chosen by actual speed; rate = speed ÷ authored speed; the walk is never stretched into a jog; handoff fade times; jump / fall / climb / swim stay default.
  - Validated with real keyboard input, unarmoured and armoured: jog 1.000 at 14, sprint 1.000 at 24, block-walk 2.5 at 7, dodge holds, jump hands off.
  - **Clips are registered locally (Studio); upload is not yet approved**, so live servers fall back to the default animations.
- **Tests:** **508 / 509** in one session (new Cga04Tests 28 / 28). The one failure is the intermittent #86 test C2-07b; #86 stays open.
- **Open:**
  - item statistics;
  - animation upload approval;
  - Character page left column after the slot retirement (UI follow-up);
  - WPN-001 E-2 pommel-margin mesh check;
  - Pants layer covering the LowerTorso;
  - r2 reference head vs live head mesh (FID-001 parity, report only);
  - deferred animation and equipment defects;
  - multiplayer replication (CGA-10).

**EVN-UID2-b01 r3: UI-D Rev 2.0 arcane visual refinement + proportion & arcane effect refinement** (System Menu framework + Character page; issue #100). Submitted for director visual review on 2026-12-03, then **director-accepted the same day as the working System Menu development baseline under the UI development hold** (see the decision above). **Not Checkpoint 1; not Production Ready.** Implementer-reported, not independently verified.

| Item | Value |
|---|---|
| Studio version | **v296** |
| Script fingerprint | **`9d5eba38`** (147 scripts; no new scripts) |
| Assets | No new uploads in this pass. The director's floor-circle and aura artwork are removed from the interface (procedural replacements) but stay registered for possible future use. Asset IDs are in the local manifest, not in this public repository |
| Recovery | r2 v285 / `a5018bb0`; r1 v273 / `3cc51772` |
| State | Development switches saved off. Not published |

Implementer-reported summary:
- **Proportions:** the shell is 66 × 80 % of the viewport (was 72 × 76 %). Space is reallocated, not shrunk: Character Overview columns 29 / 40 / 31 %, with text and navigation sizes unchanged.
- **Outer frame:** the director's section-frame artwork, nine-sliced at the panels' SliceScale, so lines and ornamental corners match. The old strokes, corner ornaments, corner circles and animated bars are removed.
- **Orbiting border energy:** one small luminous head with a fading trail travels clockwise along the frame's traced outer line, corners included, at constant speed (10 s per orbit). It fades out before the SYSTEM crest and the close button.
- **Procedural summoning system:**
  - the rear rune ring and a new perspective floor circle are built from one rune specification (lines, 24 marks, small diamonds);
  - they share spin and one travelling illumination (measured 0.000° apart);
  - soft spiralling sparks, motes and a feet glow replace the vertical light streaks;
  - there is no static PNG and no large diamond.
- **Preview:** about 10 % smaller (camera distance only). Feet sit on the floor-circle centre and the body is centred in the rear ring. The camera stays constant through equip / unequip and rotation. The missing model in the earlier baseline screenshot was a temporary Studio render failure, not a preview defect.
- **Close button:** +25 %, anchored to the frame interior.
- **Fixes:** Detailed Stats is no longer clipped. Sub-tab widths now follow the shell on resize; before, shrinking the window after opening Inventory overflowed into the close button.
- **Tests:**
  - layout audit 168 / 168 in two orders (24 sub-pages × 7 resolutions), 41-step resize sweep, full orbit laps at three resolutions;
  - reduced motion is static and resumes live; open/close × 10 with 0 leftovers; 60 FPS;
  - regression 478 / 480. The two failures are known: ItemSystemLiveTests P3 (order-dependent) and C2-07b (#86 residual).
- **Not verified:** physical controller, mobile and real devices. The remaining pages are not redesigned.
- **Evidence:** local `Development/Phase Reports/UI-D Rev 2.0 Arcane Manifestation/`; not published to this public repository.

Superseded by r3, kept for the record:

**EVN-UID2-b01 r2: UI-D Rev 2.0 consolidated visual correction + navigation & summoning circle refinement** (System Menu framework + Character page; issue #100). **Submitted for director visual review on 2026-12-03. Not approved; not Checkpoint 1.** Implementer-reported, not independently verified.

| Item | Value |
|---|---|
| Studio version | **v285** |
| Script fingerprint | **`a5018bb0`** (147 scripts; no new scripts) |
| Assets | Director-supplied artwork imported under the director's controlled-import authorization: section frame, arcane background, aura, navigation bar, summoning circle. Validated (real alpha, no baked background), palette-corrected onto the approved tokens where needed, registered in `UI.Theme.Assets.SystemMenu`. Asset IDs are recorded in the local asset manifest, not in this public repository |
| Recovery | r1 v273 / `3cc51772`; CGA-03B r3 v267 / `43aead40` |
| State | Development switches saved off. Not published |

Implementer-reported summary:
- **Navigation bar:** director artwork as the container for the six sigils.
  - It is drawn in five pieces (end caps and centre ornament uniform; only the plain runs stretch), so its 825 × 142 size has no distortion.
  - Diamonds +35 %, icons +46 %, labels at the original size. Equal spacing; only the selected sigil glows.
  - The sigils sit inside the bar's inner field, clear of the frame and corner ornaments.
- **Footer:** the old separator and floating diamond were replaced by a thin arcane divider. Divider clearance is 17.5 px at 1920 × 1080 (minimum 16). The navigation area is reserved on every page.
- **Character page:**
  - transparent section frames from the director artwork, with no panel backgrounds or centre diamonds;
  - the director summoning circle replaces the procedural floor ring. It is static, anchored at the feet and centred;
  - separate animated layers: circle illumination, feet light, rising streaks, motes, rune highlights. These sit beside the rear rune ring and aura, with no ViewportFrame particles;
  - crest diamonds anchored (0.00 px);
  - the animated outer border uses overlays only.
- **Preview scaling fixed:** framing comes from body dimensions only. Camera distance and FOV stay constant through equip and unequip; rotation leaves the circle and camera unchanged.
- **Reduced motion:** static at once, and resumes live when turned off. Animation stops when the menu closes.
- **Tests:**
  - rendered-bounds audit 168 / 168 (24 sub-pages × 7 resolutions) and a 41-step resize sweep;
  - open/close × 10 with 0 leftovers; 60 FPS in Studio;
  - regression 479 / 480 in one combined run. The single order-dependent failure (ItemSystemLiveTests P3) passes 47 / 47 alone.
- **Out of scope / not verified:** the remaining pages are not redesigned (Inventory text is small at 1280 × 720, pre-existing). Physical controller, mobile and real devices are not verified.
- **Evidence:** local `Development/Phase Reports/UI-D Rev 2.0 Arcane Manifestation/` (report, screenshots, animation recording); not published to this public repository.

Superseded by r2, kept for the record:

**EVN-UID2-b01 r1: UI-D Rev 2.0 Arcane Manifestation, initial visual review** (shared System Menu framework + Character page; issue #100). **Submitted for director visual review. Not Checkpoint 1.** Implementer-reported, not independently verified.

| Item | Value |
|---|---|
| Studio version | **v273** |
| Script fingerprint | **`3cc51772`** (147 scripts: 3 new: `SystemMenu.ArcaneStyle`, `SystemMenu.MenuAudit`, `Pages.DetailedStatsPage`) |
| Asset manifest | v2 `57516d18` (unchanged; no uploads: the UIA PNG files were not received) |
| Recovery | v267 / `43aead40` (CGA-03B r3, director-accepted) |
| State | Development switches saved off. Not published |

Implementer-reported summary:
- **Shell:** centred, 72 % × 76 % of the viewport (grows instead of shrinking text below a minimum size). Arcane frame with corner ornaments. **SYSTEM crest centred within 0.00 px** at every size (director amendment). No logo. No CanvasGroup (a blur source at fractional scale).
- **Navigation:** six diamond sigils (Character, Inventory, Map, Quests, Social, Settings); only the selected one glows. Sub-pages per category; every UI-D v1 page is relocated (the Inventory, Map, Quests, Social and Settings content is unchanged until framework approval).
- **Character page:**
  - CHARACTER information (live data; "No class" until earned);
  - live projection with rune ring, summoning circle, rising particles and pulse (reduced motion respected);
  - EQUIPMENT: nine slots around a silhouette (Ring I / Ring II labels; D9 positions provisional);
  - Detailed Stats sub-page.
- **Fixes:** BUG-UI-002 (level and XP now read the HUD's live source). Text clipping is replaced by truncation in shared rows.
- **Tests:**
  - rendered-bounds audit 168 / 168 (24 sub-pages × 7 resolutions) and a 53-size resize sweep;
  - real-key input (Tab, Backspace, P; 0.00 studs of movement while open);
  - reduced motion;
  - leak test (10 cycles, 0 leftovers);
  - 60 FPS in Studio;
  - regression 480 / 481, matching the Main Development baseline (the one failure is the known #86 residual C2-07b).
- **Visual differences** from the concept come from missing assets (UIA-001 to UIA-014), Roblox limitations (no particles or bloom in ViewportFrames; fonts) and documented implementation choices (spec §9, D1–D15).
- **Not verified:** physical controller, mobile, real devices.
- **Evidence:** local `Development/Phase Reports/UI-D Rev 2.0 Arcane Manifestation/` (report, 9 screenshot sets, concept comparison); not published to this public repository.

**CGA-03B r3** (v267 / `43aead40`) was director-accepted on 2026-12-03; see `memory/PROJECT_CONTEXT.md`.

Earlier pending records:

**EVN-CGA03B-b01 r3: CGA-03B Character Creation & Selection (target L2 Visually Complete).** **Submitted for final director acceptance (2026-12-03). Pending.** Implementer-reported, not independently verified. Built on the conditionally accepted CGA-03 CP2 baseline v239 / `7d0a1c70`. r2 (v264 / `6d6f6ab0`) was conditionally director-accepted for continued development; r3 is the authorized face cleanup on it. r1 (v259 / `87738318`) is superseded.

| Item | Value |
|---|---|
| Studio version | **v267** |
| Script fingerprint | **`43aead40`** (144 scripts) |
| Asset manifest | v2 `57516d18` (unchanged; the curated hair library sits outside the manifest; no uploads) |
| Recovery | v264 (r2); v259 (r1); v243 (identical scripts to v239 / `7d0a1c70`) |
| State | Development switches saved off; entry flow on (`PlayerEntryEnabled`). Not published. No live persistence (session / mock only) |

Implementer-reported summary:
- **Flow:** the approved title screen and main menu are reused. Title → Main Menu → Character Selection → Character Creation (when the account has none) → World Entry. Built from the approved UI framework in the existing panel layout; no redesign.
- **Creator (simplified, CC-D01 revised):**
  - pages Name / Body (type A / B, 8 skin tones) / Hair (13 styles, 4 colours) / Face (default only);
  - interactive drag-to-rotate 3D preview;
  - server-validated names (format, duplicates, text filter).
- **No class at creation** (binding director correction, `memory/PROJECT_CONTEXT.md`):
  - the server rejects a class in the create request, and new characters start classless (`unassigned` in combat, no class resource);
  - existing characters keep their classes;
  - a one-time, server-only class-grant hook is in place for the future Chapter 1 quest. The quest is **not** implemented.
- **Curated free Roblox Marketplace hair** (delegated curation): 45 Roblox-created, free variants across 12 styles, plus None; layered accessories fitted to the rig's wrap cages (r2). **Faces (r3):** the engine default face only. The seven earlier Marketplace faces were off-sale Roblox classic faces with unverified licensing; no verified compatible alternative exists (Roblox no longer sells classic faces), so the director's default-face fallback applies. Retired face indices are reserved; stored values are repaired to the default.
- **r2 appearance correction** (director-requested investigation; director approved F1, 2026-12-03):
  - *Investigation result:* the player's avatar was not the cause. Only the classic shirt and pants ids are read, and no HumanoidDescription is applied at runtime.
  - *Root causes:*
    - the rig builder's blank description gave the engine's default **dynamic head**, whose painted face doubled every selected face;
    - r1 mounted the layered hairs rigidly, which put them inside the torso (invisible in play).
  - *Fix:* the standardized head is now the engine's classic R15 head mesh (same part size, attachments, joint and wrap cage; no painted texture or FaceControls; the non-forkable head-asset warning is gone), and the hair masters were restored as layered accessories.
  - *Unchanged:* body, joints, mount attachments, armour and animation contracts.
- **Clothing (CHAR-01):** original classic shirt and pants captured at creation and shown in previews and in the world. Default clothing is a fallback only. Incompatible accessories and body packages are not applied.
- **Saved-location restore:** the last valid standing position is restored on spawn (bounds, walkable ground and core-clearance checks); otherwise the normal spawn is used.
- **Session-only profiles:** when saving is unavailable, selection explains it and disables create / enter. A Studio-only development route remains.
- **Tests (r3):** **480 / 481** (character-creation suite 30 / 30, including the rig head contract and the default-face whitelist); the one failure is the intermittent #86 test C2-07b (#86 stays open in the combat backlog). r2: 479 / 480; r1: 478 / 478. Existing tests were updated for the classless rule (justified in the local report). The #86 residual failed in r3 and is intermittent; #86 stays open. Two-client suites not run (multiplayer deferred).
- **Performance (Studio client, simulated):** preview update 0.17 ms median.
- **Visual evidence:** re-shot with 3D rendering active in r2: creator, selection, world entry and helmet hair modes.
- **Limitations:** production helmet fit checks are deferred to CGA-04 (director, r3). There is no in-game route back to character selection in the approved UI. No approved Chapter 1 class-acquisition quest contract exists. Classless combat values are prototype fixtures.
- **Deferred by director:** cinematic creation, class preview animations, multiplayer validation, production equipment (CGA-04).

**EVN-CGA03-b02 r1: CGA-03 Shared Combat Engine, Checkpoint 2 (L2).** Conditionally director-accepted for development; not full L2 or final CGA-03 acceptance. Implementer-reported, not independently verified.

| Item | Value |
|---|---|
| Studio version | **v239** |
| Script fingerprint | **`7d0a1c70`** (141 scripts) |
| Asset manifest | v2 `57516d18` (unchanged; no uploads) |
| Recovery | v218 (identical scripts to CP1 v216 / `ffc907c0`) |
| State | Development switches saved off. Not published. No live persistence |

Implementer-reported summary:
- **#86 dodge rolls over enemies.**
  - Root causes: the dodge's collision probe excluded enemies, and the roll pose swept the rig through the floor (about 1.1-stud pop, also over enemies).
  - Fix: a body probe (always obstructs, shortens the roll), a dead stop, and a pose-only lift. I-frames unchanged.
  - Real input: the roll now stops about 3 studs short of a stationary enemy, with no rise (before: it ended inside the body).
  - **Open residual:** a charging Thornwolf can lift the stopped player 3–5 studs about 0.4 s after a shortened roll. Root cause not isolated; kept as a failing test.
- **#88 weaponless attacks.**
  - Root cause: presentation. The client only refused "Sheathed", and scheduled slash VFX, trail and audio survived rejection.
  - The server already rejected these requests. Its gap: a mid-swing unequip still dealt damage, now cancelled.
  - Real input: sheathed and unequipped clicks show no animation, VFX, trail or request.
- **#89 repeated overhead swing.** Mechanical and visual.
  - Mechanical: the riposte was chosen whenever any enemy offered one (out of reach or the wrong target) and was not consumed on a whiff.
  - Visual: client chain prediction never reset after a pause (a stray L4 overhead, then a snap back).
  - Fix: target-bound, single-use riposte; client chain reset; client riposte prediction.
  - Real input through a break: exactly one riposte, then a normal combo, with 0 corrections. The overhead animation was not replaced.
- **CHAR-01.**
  - A CP1 defect is fixed: armour kept showing the original layer while reporting it covered.
  - Default civilian fallback slot added (preservation contract unchanged).
  - Draft templates are with Asset Production. **Assets not approved or uploaded; covered layers still show body colour (not visually complete).**
- **Responsiveness and presentation (Ch12).**
  - Localized pose-only hitstop on the attacker's own confirmed hits.
  - Camera shake on confirmed hits only, reduced and globally scalable.
  - Reduced effects for other players' hits; riposte confirmation.
  - Timing contracts unchanged; offence costs 0 stamina. New values tagged `PROTOTYPE_FIXTURE`.
- **Tests:** 450 / 451. The 414 baseline is intact, and two new suites add 37 tests. The one failure is the visible #86 residual.
- **Production mode:** DEV-01 and the new Studio-only test bridge stay Studio-only.
- **Performance (Studio desktop):** 60 FPS in combat; server hit sampling 0.15 ms average.
- **Deferred by director (2026-12-02):** all two-client validation, until multiplayer functionality is implemented. This includes the riposte-disconnect retest and the three defects with two clients.

**EVN-CGA03-b01 r1: CGA-03 Shared Combat Engine, Checkpoint 1 (L1 Functional), including DEV-01 #69 and CHAR-01 #73.** **Conditionally director-accepted as L1 Functional** (2026-12-02); superseded as the working baseline by CP2 above. v216 / `ffc907c0` (138 scripts); recovery v213 / `24a09be8`. Full implementer summary: `memory/PROJECT_CONTEXT.md` → "CGA-03 Checkpoint 1 submitted for director review (2026-12-02)" (condensed here by EVN-STD-AI-001 to remove duplication; nothing removed from the record).

**Conditional acceptance follow-ups:** (1) physical MMB lock-on targeting; (2) CHAR-01 appearance on actual R15 at partial armor and equip/unequip, with approved underarmour/fallback assets; (3) two-client disconnect riposte-cleanup retest; (4) independent audit, including server security and zero-offensive-stamina invariants. No P0/P1 accepted and no waived test marked as passed.

## Current development phase

Core Gameplay Alpha (gameplay-first pivot, approved 2026-12-02). Sequence (`api/issues.js`): CGA-03 shared combat (CGA-03A Rev 2.1 approved; consolidated DEV-01 #69 and CHAR-01 #73 authorized), CGA-04 Swordsman, CGA-05 remaining classes, CGA-06 loot / economy, CGA-07 progression, CGA-08 enemies / bosses, CGA-09 quests / dungeons, CGA-10 multiplayer / persistence, CGA-11 Alpha QA, CGA-12 resume world production after approval. Permanent map production is paused.

## Active development — CGA-03B

Director authorized CGA-03B Character Creation & Selection (2026-12-02) on the CP2 baseline v239 / `7d0a1c70`, with the amendment (reuse title and menu) and the binding class correction (2026-12-03). **Submitted for director review** as EVN-CGA03B-b01 r1 / v259 / `87738318`, then corrected as r2 / v264 / `6d6f6ab0` after the director-requested appearance investigation (conditionally accepted for continued development), then **r3 / v267 / `43aead40`** (face cleanup), submitted for final director acceptance (see "Pending approval"). Main Development holds Studio; no further edits until the director decides.

## CGA-03 (conditionally accepted; open gates)

Director authorized 2026-12-02: Main Development owns Studio for the consolidated batch, from v204 / `fac50648`. **Checkpoint 1 (L1 Functional) received conditional director acceptance** as EVN-CGA03-b01 r1 / v216 / `ffc907c0`; **Checkpoint 2 (L2) was submitted for director review on 2026-12-02** as EVN-CGA03-b02 r1 / v239 / `7d0a1c70` (see "Pending approval"); director conditionally accepted the working checkpoint; no further Studio edits authorized. Final CGA-03 signoff requires real-input MMB targeting, real visual clothing coverage and approved fallback/underarmour, two-client riposte-disconnect retest (deferred by director instruction until multiplayer functionality is implemented), resolution of the #86 moving-enemy residual, and independent validation; no skipped test counts as passed. No production class animation, finished equipment import, publication or live persistence.

## UI development (on hold)

**UI-D Rev 2.0: Arcane Manifestation** (System Menu redesign; issue #100). The director authorized the initial implementation on 2026-12-03, subject to Studio ownership and the lock. **On hold since 2026-12-03** (director decision above): r3 is the working baseline and Studio is released to Main Development.
- **Status:** Studio transferred to UI Development on 2026-12-03. Initial visual review r1 (v273 / `3cc51772`) superseded. Consolidated visual correction r2 (v285 / `a5018bb0`) superseded. **Arcane visual refinement + proportion & arcane effect refinement submitted** (EVN-UID2-b01 r3 / v296 / `9d5eba38`; see Pending approval). Director-accepted as the working baseline; further UI development paused. No UI assignment is active.
- **Specification and plan:** [`../ui-ux/UI-D_REV2_ARCANE_MANIFESTATION.md`](../ui-ux/UI-D_REV2_ARCANE_MANIFESTATION.md).
- **First milestone:** initial visual review of the shared framework plus the Character page. This is not Checkpoint 1.
- **Open before implementation:**
  - the individual UIA PNG files;
  - director confirmation of the equipment-position mapping (D9);
  - confirmation that the concept art may be published;
  - upload authorization for textures.
- **Approved baseline:** UI-I Gameplay HUD Checkpoint 1 is unchanged (EVN-UII-b01 r3 / v204 / `fac50648`).

## UI-I Checkpoint 2 (outstanding)

These are preserved for a future director-scheduled UI-I Checkpoint 2; none has started.
- **Verification:**
  - mobile and touch layout, controller input;
  - real-device performance and memory;
  - two-client (multiplayer) chat;
  - kill-driven quest progress;
  - live persistence of HUD state.
- **Integrations waiting on gameplay systems** (designed in Combat Design Bible Rev 2.1 where noted; not implemented):
  - class abilities and the ultimate: slot states, cooldowns, unlock levels 3 / 5 / 8 / 12 / 15 (CGA-04 / CGA-05);
  - class-resource runtime state: Fortitude, Resolve, Momentum, Arcane Energy, Focus, Grace;
  - weapon draw / sheathe stance state for the X indicator (CGA-03);
  - status effects (types, durations, stacking);
  - Awakening state and the class crest;
  - consumable effects and cooldowns;
  - per-character consumable-assignment persistence;
  - Main / Side quest categories;
  - Guild and Party chat channels.
- **Data label:** the Mage "Proposed" flag in `HudConfig.ClassResources` was removed in CGA-03 Checkpoint 1 (pending review).
- **Theme:** the shared `UI.Theme` Crimson `#8B1E3F` vs the HUD `#9B1E3F` awaits a director decision.

## Backlog (deferred)

- **System Menu QoL and responsive layout pass** (issue #36: QOL-UI-001–005, BUG-UI-001, BUG-UI-002). **Folded into UI-D Rev 2.0 (#100):** QOL-UI-001 to 003, BUG-UI-001 and BUG-UI-002 are in the first milestone; QOL-UI-004 and 005 are in later Rev 2.0 phases. #83 (minimap) is tracked separately. Deferred by the director's priority correction; not started, and no Studio changes were made for it. It still covers the CGA-02 inventory responsive gaps (untested desktop sizes, live resizing, label truncation at ≤ 800 px). It needs a new director instruction to schedule.
- **BUG-UI-002: Character page level / XP out of sync** (deferred System Menu bug; observed during UI-I r2 testing, 2026-12-02). After server-granted XP, the server and HUD showed level 3 while the System Menu Character page showed level 1, XP 0 / 80. Not investigated or fixed. It belongs to the deferred System Menu pass (issue #36).

- **UI-D Rev 2.0 (on hold, #100).** Deferred UI-D Rev 2.0 work (preserved for resumption; each item needs a new director instruction):
  - **Remaining page redesigns:** Inventory (seven sub-pages; QOL-UI-004 sidebar and button sizing, QOL-UI-005 grid icon and slot sizes), Map (including the mouse-wheel camera-zoom bug), Quests, Social, Settings. These currently show the UI-D v1 content inside the Rev 2.0 framework.
  - **Aesthetic refinements:** any further frame, orbit, summoning-system, typography or animation polish; the D9 equipment-slot positions (still provisional); possible reuse of the registered but unused floor-circle and aura artwork.
  - **Mobile and device development:** touch layout, controller navigation, real-device performance and memory, phone and tablet aspect ratios.
  - **Outstanding defects and validation:**
    - Inventory text renders at 8.25 px at 1280 × 720 (pre-existing; fixed only with the Inventory redesign);
    - the Character list scrolls at 1280 × 720 (Gold below the fold; scrolling by design, to revisit with the page pass);
    - physical controller, mobile and real-device validation not done;
    - independent verification of r3 not established;
    - remaining #36 items not folded into the first milestone (UI-B title-screen subtitle);
    - known test residuals outside UI: ItemSystemLiveTests P3 (order-dependent; passes alone) and CombatCP2Tests C2-07b (#86).
  - **Resume point:** open Studio only after the lock records a transfer to UI Development; verify fingerprint `9d5eba38` (or a later recorded baseline) first; local evidence and the asset manifest (UID-R2-ASSETS-r3) are in the local project folder `Development/Phase Reports/UI-D Rev 2.0 Arcane Manifestation/` and `Assets/UI/SystemMenu_R2/`.

## Outstanding dependencies

See [`MISSING_DOCUMENTATION.md`](MISSING_DOCUMENTATION.md). The ones blocking active work:
- Class ability implementation, ultimate state and Awakening state: designed in Combat Design Bible Rev 2.1 but not implemented; UI-I shows placeholders until CGA-04 / CGA-05 supply them. Weapon stance and class-resource runtime infrastructure are in the pending CGA-03 Checkpoint 1.
- Status effects: block UI-I HUD-02.
- XP curve and level cap: progression (CGA-07).
- Consumable effects and cooldowns: UI-I HUD-09.

## Approved checkpoint history

| Build | Studio | Fingerprint | Approved |
|---|---|---|---|
| EVN-2.2.2-b03 (UI-A) | v125 | `f6647e50` | 2026-12-01, L1 Functional |
| EVN-2.2.2-b04 r3 (UI-B/C) | v136 | `f8a0f8e8` | 2026-12-01, L1 Functional |
| EVN-2.2.2-b05 (UI-D System Menu) | v143 | `1d1fa9a8` | 2026-12-02, L1 Functional |
| EVN-3A-b01 (Phase 3A persistence) | v146 | `f58d6c18` | 2026-12-02, L1 Functional |
| EVN-3A-b01 r2 (name format) | v148 | `364359c8` | 2026-12-02, L1 Functional |
| EVN-VB001-b01 r2 (Village Batch 001) | v157 | `6a088f78` | 2026-12-02 |
| EVN-CGA01-b01 r2 | v170 | `548938b0` | 2026-12-02 |
| EVN-CGA02-b01 r2 | v187 | `c95115d0` | 2026-12-02, Checkpoint 1 |
| EVN-UII-b01 r3 (UI-I Gameplay HUD) | v204 | `fac50648` | 2026-12-02, Checkpoint 1 |

**Detailed local record:** the Development team's full build log (`Shared Context/CURRENT_BUILD_STATE.md` in the local project folder) and the phase reports are **not yet in this repository** (see `MISSING_DOCUMENTATION.md` → Local-only documents). This file is the canonical summary.

## Director CP2 disposition
Director conditionally accepted CP2 as working development baseline v239 / 7d0a1c70 (141 scripts); not full L2 or final CGA-03 acceptance. #86 residual C2-07b remains failing; #88/#89 corrections accepted for development, independent verification pending; #69 F8 and MMB basic functionality director verified; #73 assets pending. Two-client tests deferred until CGA-10 multiplayer. All five issues remain open. No new Studio assignment authorized.

## Cross-team status reconciliation (2026-12-03)
CGA-03B r3 v267 / 43aead40 is the accepted gameplay handoff baseline. UI Development holds Studio; PR #104 reports initial visual review v273 / 3cc51772, pending acceptance. Main Development CGA-04 waits for transfer. See ROADMAP_STATUS.json for scoped approvals, open PRs, dependencies and deferred work. Historical latest approved HUD entry above is UI-specific, not the latest gameplay handoff. No Studio edits authorized by reconciliation.
