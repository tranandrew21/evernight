# CGA-04 r3: Swordsman reference class

**Status:** **submitted for director review. Pending.** Implementer-reported; not independently verified.
**Date:** 2026-12-04. **Author:** Main Development (Claude).
**Authorization:** director "CGA-04 — Continuation Assignment: Swordsman Reference Class".
**Build:** EVN-CGA04-b01 **r3**, Studio **v312**, fingerprint **`8fe2b460`** (156 scripts). Development switches saved off. Not published. **No uploads.**
**Recovery checkpoint:** r2 v308 / `05f17ea0` (audio framework). Earlier: r1 v304 / `8f07b030` (working equipment and locomotion baseline).

Detailed evidence (per-script hashes, screenshots, test transcripts) stays in the local CGA-04 report. This page is the public summary.

## 1. Approved-specification audit (preflight)

The approved sources are the Combat Design Bible Rev 2.1 (Ch07, Ch08), the Game Design Bible §4–§8, and the Game Balance Studio dataset (draft; it holds no ability data). No VFX Bible exists; only registry entries name it.

| Swordsman element | Approved value | Source | Implemented as |
|---|---|---|---|
| Weapon family | Two-handed longsword (WPN-001) | Bible Ch07, GDB §4 | Abilities need a `longsword` main hand |
| Class resource | Resolve, maximum 5; gained from completed chains, finishers and ripostes | Bible Ch07 | Existing CGA-03 generator (+1 per finisher or riposte hit; the rate is a labelled fixture) |
| Branches | Blade Mastery, Duelist, Spellblade | Bible Ch08 | Names only; membership unspecified |
| Signature abilities | Piercing Fang, Crescent Edge, Blade Rush, Swordmaster's Focus | Bible Ch08 | Stable ids; **refused at runtime as `unspecified`** |
| Loadout | 4 actives, 4 selectable passives, 1 ultimate; no global cooldown | Bible Ch08 | 4 slots + ultimate; individual cooldowns; passive slots exist and stay empty |
| Unlocks | Class level 3 (slot 1), slots 2–4 at 5 / 8 / 12, skill tree 10, ultimate 15 | Bible Ch08 | Enforced on the server (see assumption A-1) |
| Ultimate | Astral Severance: 75 s cooldown, consumes the full class resource | Bible Ch07 / Ch08 | Cost and cooldown in data; **effect unspecified, refused** |
| Offensive stamina | 0 (locked) | Bible Ch03 / Ch06 | Asserted at commit for every ability action |
| Cooldown reduction cap | 30 % (provisional) | Bible Ch08 | Not applied (no CDR source exists yet) |
| Awakening | Phase 7 roadmap direction; no automatic awakening | GDB §3 | Contract stub only |

**Missing or unapproved values (not invented):**
- the four signature abilities: effect, coefficient, cost, cooldown, range, movement, duration, branch, ranks;
- Swordsman passives (none are named);
- Astral Severance effect, coefficient, area and phase timing;
- Awakening mechanics;
- skill-tree contents and point economy (tree unlock level 10 is known);
- ability VFX and SFX (no VFX Bible) and ability animations (AN-SWD-001 on hold);
- starting class equipment kit (class acquisition is the Chapter 1 quest);
- WPN-001 and ARM-001 statistics (unchanged gap).

## 2. What was implemented

All work reuses the CGA-03 combat engine. Nothing is duplicated.

| Component | Role |
|---|---|
| `Combat.AbilityDefs` (new, EVN-ABILITY-DEFS-r1) | Data. Swordsman kit: stable ids, Bible names, unlock levels, ultimate cost and cooldown, `Spec = "UNSPECIFIED"` with a list of the missing fields, and placeholder presentation keys. Includes the two Studio-only pipeline fixtures (`DEV_ABILITY_STRIKE`, `DEV_ULTIMATE_STRIKE`, `Spec = "DEV_FIXTURE"`) and a static validator |
| `Services.AbilityService` (new, EVN-ABILITY-r1) | Server ability rules: class kit, slot unlock by level, specification gate, class weapon family, per-ability cooldowns (server clock, kept through death and respawn), full-resource cost. Replicates `AbilityLoadout` and `AbilityCooldowns` player attributes |
| `Services.CombatService` | New intent `"Ability" { Seq, Slot }`. Same pipeline as attacks: sequence and replay check → lifecycle, stance, weapon, stun, dodge, stance-busy → ability rules → atomic commit (action, cost, cooldown) → windup / active / recovery → swept melee volume → server damage, posture and resource → replication. Abilities take the heavy hit-weight. Riposte resolution is skipped for abilities |
| `Combat.CombatDefs` | `D.Action` also resolves ability actions (`ABL_<id>`) |
| `Controllers.CombatController` | `UseAbility(slot)`. Not predicted: the client sends the intent and the server's accepted action plays through the normal reconciliation path. `AbilityResult` event; Deny sound on refusal |
| `Controllers.CombatHudProviders` | Live HUD Abilities provider (UI-I HUD-08 contract, no layout change). Slot states Locked / Unavailable (specification pending) / Available / Cooldown / Insufficient / UltimateReady are computed from server attributes. Keys 1–4 and R activate through it |
| `Controllers.VFXController` | Handler for the server-confirmed `CombatEvent "Ability"`: placeholder ring and burst, `Ability.Cast` audio |
| `Shared.AudioCatalog` | `Ability.Cast` bound to an existing engine-bundled placeholder; `Ability.Impact` stays reserved, unbound and confirmed-only |
| `Shared.ClassRegistry` (v2) | Swordsman `Resource`, `Abilities` (5 ids) and `Progression` references filled from the Bible. No other class changed. `StartingEquipment` stays empty |
| `Tests.SwordsmanTests` (new) | 30 checks (10 deterministic, 20 live) |

**Behaviour today:** a level-15 Swordsman with WPN-001 sees all five slots as *Unavailable — specification pending*. Pressing a key is refused by the server as `unspecified`, so no ability runs on invented mechanics. The whole pipeline is proven with the Studio-only fixtures. When the director approves an ability, its entry gains an action block, `Spec = "APPROVED"`, and a cost and cooldown. No engine code changes.

**Assumption A-1 (for the director):** the Bible's "class level" is treated as **character level** (the `Level` attribute) until a separate class level exists.

## 3. Validation

**SwordsmanTests 30 / 30** in a Studio playtest (Development Grounds, in-memory profiles, Swordsman test character, Dummy_1):

| Area | Checks |
|---|---|
| Definitions | Validator clean; Bible names, resource and weapon; unlock baseline; Astral Severance cost and cooldown; no invented values on the signature abilities; no passives; fixtures are Studio-only; engine resolves ability actions with zero stamina; ClassRegistry consistent; Ranger and Mage untouched |
| Equipment compatibility | WPN-001 equipped and drawn; a non-longsword main hand (starter sword) refuses Swordsman abilities (`weapon`) |
| Unlocks | Level 1: slot 1 and ultimate locked. Level 4: slot 1 open, slot 2 locked. Level 15: all five refused as `unspecified` |
| Execution | A fixture ability commits through the shared engine; exactly one server-side hit lands inside the active window; accepted at 0 stamina |
| Cooldowns | Enforced on the server, replicated, recast possible after expiry; the ultimate's 75 s cooldown survives death and respawn |
| Cost | Ultimate refused below 5 / 5 Resolve; accepted at 5 / 5, then Resolve is 0 |
| Cancellation | Cancelled in windup: no hit; the cooldown stays spent (atomic commit) |
| Transitions | Ability during another action: rejected or buffered, never parallel; sheathed: rejected; dead: rejected; malformed slots: rejected |
| Death and respawn | Pipeline works after respawn with the weapon re-equipped |

**Client path (live, real key presses):**
- key 1 → server commit → HUD slot changes to Cooldown;
- placeholder VFX spawns, and `Ability.Cast` plus swing audio play;
- R at 5 / 5 Resolve → ultimate accepted, Resolve shows 0 / 5, HUD shows the 75 s countdown.

**Regression 552 / 553:**

| Suite | Result |
|---|---|
| Combat | 53 / 53 |
| CombatLive | 50 / 50 |
| CombatCP2 | 24 / 25 (C2-07b, below) |
| Character | 38 / 38 |
| CharacterFramework | 71 / 71 |
| ItemSystem | 95 / 95 |
| ItemSystemLive | 47 / 47 |
| Persistence | 26 / 26 |
| DOMAssembly | 34 / 34 |
| Audio | 14 / 14 |
| Char01CP2 | 12 / 12 |
| Char03B | 30 / 30 |
| Cga04 | 28 / 28 |
| Swordsman | 30 / 30 |

- The only failure is the known intermittent **C2-07b (#86 residual)**. #86 stays open.
- Char03B and Cga04 depend on profile state, so they were run in a fresh playtest. In a long shared session they fail on slots-full and leftover development items, not on CGA-04 changes.
- AudioTests AU-05 and AU-13 were updated: `Ability.Cast` now has a placeholder binding, and the reserved-event checks moved to `Ability.Impact`.

Not covered: multiplayer replication of ability presentation (two-client tests deferred to CGA-10); mobile and controller input (deferred platforms).

## 4. Placeholder registry

Every entry has a stable key. Assets are replaceable without code changes.

| Key | Kind | Current placeholder | Replace with |
|---|---|---|---|
| `SWD_PIERCING_FANG`, `SWD_CRESCENT_EDGE`, `SWD_BLADE_RUSH`, `SWD_SWORDMASTERS_FOCUS`, `SWD_ASTRAL_SEVERANCE` → `Presentation.Icon` | Ability icon | Shared `Combat` UI glyph | Model-derived or illustrated ability icons (UI / Asset) |
| same → `Presentation.Anim` | Combat animation | Procedural Animator swing index (4, 5, 1, 3, 5) | AN-SWD ability clips (Animation) |
| same → `Presentation.Vfx` = `Placeholder.<id>` | VFX | Generic ring and burst in `VFXController` | VFX per §5.2 |
| `Ability.Cast` | SFX event | Engine-bundled lunge sound | Production cast sounds |
| `Ability.Impact` | SFX event (confirmed-only) | Unbound (silent); hits use `Combat.Hit` | Production impact sounds |
| `DEV_ABILITY_STRIKE`, `DEV_ULTIMATE_STRIKE` | Test fixtures | Studio-only, refused outside Studio | Removed or kept as test fixtures only |

No approved animation source, equipment geometry or visual asset was modified. The held locomotion animations were not uploaded.

## 5. Department handoff requirements

Requirements only. No other department's production was started.

### 5.1 Animation
- **Replacement 14 studs/s run:** parallel dependency. The director has superseded the AN-LOC-002 jog for runtime use, and a redesigned run is in review (PR #120). It is **not exported and not integrated**.
  - The imported jog (PR #112 package) stays as a **temporary placeholder** only.
  - When the run arrives as a new package revision (after director acceptance and export authorization), Development imports it into the same 14 studs/s locomotion slot and validates its markers on the real clip.
  - The run's footstep frames are `Footstep_R` 10 and `Footstep_L` 33 of 46. The jog's 9 / 30 (PR #116 export r2) do not apply to it. The audio framework reads marker names, not frames, so no code change is expected.
  - Animation's suggested fades, to check at integration: run ↔ sprint 0.15–0.25 s with phase carry-over; walk or idle ↔ run 0.25–0.35 s.
  - Walk, idle and sprint, their markers and the speeds 2.8 / 14 / 24 are unchanged.
- **Swordsman combat set (AN-SWD-001, on hold):**
  - light chain L1–L4;
  - heavy and the three branch heavies (LH, LLH, LLLH);
  - sprint attack, riposte, guard raise / hold / lower, parry, guard break, hit react;
  - draw and sheathe (two-handed longsword, stow mount per EVN-EQP-ATT-r2).
- **Ability set:** one clip per signature ability and one for Astral Severance, **after** their mechanics are approved (duration and phases come from the approved spec).
- **Marker contract per combat clip** (names to be fixed in EVN-ANIM-EVT-001):
  - `Windup_End`, `Active_Start`, `Active_End`, `Recovery_End`: timing reference only, because the server owns the phases;
  - `Trail_On` / `Trail_Off`;
  - `Swing` for audio;
  - `Footstep_L` / `Footstep_R` where feet plant.
  Clips must fit the server phase totals (opening slash 0.45 s; the other actions are prototype fixtures).
- Rig: EVN-RIG-R15-r2, WPN-001 two-hand grip (Grip / GripOffhand attachments).

### 5.2 VFX (no VFX Bible exists; it is needed first)
| Effect | Trigger | Attachment |
|---|---|---|
| Ability cast, one per signature ability | Server `CombatEvent "Ability"` | Character root; weapon `TrailBase` / `TrailTip` for blade effects |
| Ability impact | Server-confirmed hit (existing `EnemyHit`, weight heavy) | Hit position on the target |
| Astral Severance cast and impact | Same, slot `Ultimate` | Root plus area (area unspecified) |
| Resolve gain and full Resolve | `ClassResource` attribute change | HUD row and character aura (optional) |
| Ultimate ready | HUD `UltimateReady` state | HUD slot |
| Draw and sheathe | `CombatEvent "Stance"` | Weapon |

Requirements: replaceable by stable key (`Presentation.Vfx`); confirmed-only for impacts; budget per effect and other-player scaling (`CombatDefs.Presentation`).

### 5.3 Audio
| Event | Kind | Trigger |
|---|---|---|
| `Ability.Cast` (per ability variant) | Server-confirmed | `CombatEvent "Ability"` |
| `Ability.Impact` | **Confirmed-only** | Server-confirmed ability hit |
| `Combat.Swing` / `Combat.HeavySwing` | Animation-driven | `Swing` marker (today: phase timer) |
| Resolve gain, ultimate ready | UI | Attribute change |
| Draw and sheathe foley (longsword) | Server-confirmed | `CombatEvent "Stance"` |
| Footsteps per surface; armour foley (ARM-001 Legs = armoured) | Animation-driven | Footstep markers (framework ready) |

Production sounds need approved assets and upload authorization.

### 5.4 Map 1 (GBX-04 / Chapter 1)
- **Class acquisition (MQ03, LD-5 A / U-01 B):** the server already has a one-time class grant. MQ03 needs a quest contract: assessment interaction id, choice event, server grant call, and failure and resume rules.
- **Starter weapon (MQ04, LD-6 A):** the longsword display gives WPN-001 through the inventory grant API (idempotent transaction id).
- **Training (MQ05):** the Swordsman melee station needs training dummies compatible with the Development Grounds dummy (DummyHits counters), plus ability practice once the abilities are approved (slot 1 unlocks at level 3).
- **Encounters E1–E3:** enemy ids `Thornwolf` / `Mossling` (existing EnemyService types). Mossling values and compositions are still null.
- **Stable ids:** quest logic binds to the 55 immutable story marker ids and the GBX-04 NPC, hook and encounter reservation ids, never to names or positions.

## 6. Outstanding design decisions

| Id | Decision needed |
|---|---|
| SWD-D1 | Effects, coefficients, costs, cooldowns and ranges of Piercing Fang, Crescent Edge, Blade Rush and Swordmaster's Focus; their branch membership and ranks |
| SWD-D2 | Astral Severance effect, coefficient, area and phases |
| SWD-D3 | Swordsman passives (4 selectable slots exist) |
| SWD-D4 | "Class level" versus character level (A-1) |
| SWD-D5 | Default slot order for the loadout (today the Bible listing order) and how players assign abilities to slots |
| SWD-D6 | Skill tree (unlock at 10): nodes and point economy |
| SWD-D7 | Resolve generation rate (fixture +1) and whether completed chains also generate |
| SWD-D8 | Whether ability cooldowns reset on character switch (today they are per player session and survive respawn) |
| SWD-D9 | Awakening mechanics (Phase 7) |
| SWD-D10 | Swordsman starting kit granted at class acquisition (WPN-001 only, or the full ARM-001 set) |

## 7. Stop point

Work stops here for director review. Not done, by instruction: Chapter 1 implementation, merges, publishing, Robux spending, held animation uploads, Ranger or Mage implementation, permanent world changes. The Chapter 1 dependency inventory (planning only) is in `design/CHAPTER1_DEPENDENCY_INVENTORY.md`.
