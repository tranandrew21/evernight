# CGA-04 Swordsman Ability Implementation, Batch 1 (EVN-CGA04-b01 r4)

**Status:** **submitted for director review. Pending.** Implementer-reported; not independently verified (D-13).
**Date:** 2026-12-04. **Author:** Main Development (Claude).
**Authorization:** director assignment "CGA-04 — Swordsman Ability Implementation, Batch 1". The director accepted the revised Swordsman ability design (EVN-SWD-ABL-001 r2, `design/SWD_ABILITY_DESIGN_SPEC_PROPOSAL.md`) as the **development implementation baseline**. Every numerical value is an **initial PvE tuning value**, subject to later balancing. Approved requirements and deferred items stay as the specification records them.

**Stop point:** Director review is required before Blade Rush integration, production asset uploads, PR merges, publishing or Chapter 1 implementation. None of those were started.

## 1. Build

| Item | Value |
|---|---|
| Build | **EVN-CGA04-b01 r4** |
| Studio | **v319** (Team Create save) |
| Source fingerprint | **`90549568`**, 159 scripts (161 authored containers including Build and BuildFingerprint) |
| Recovery checkpoint | r3 **v312 / `8fe2b460`** (conditionally accepted working ability-system checkpoint) |
| Development switches | `EVN_DevGrounds` and `EVN_DevMemoryPersistence` saved **false**. Not published |
| Uploads | **None.** The animation and audio upload holds are unchanged. Presentation is placeholder only |
| Live persistence | **Not activated** |
| System Menu and camera settings | **Unchanged** (UI hold respected) |

## 2. What is implemented, tested, deferred and blocked

### 2.1 Implemented and tested (Studio playtest, Development Grounds, in-memory profiles)

| Area | Implemented | Evidence |
|---|---|---|
| **Piercing Fang** | Learn level 3. 8 s cooldown. Phases 0.22 / 0.08 / 0.30. 200 % ATK, 25 posture. 1.5-stud advance. Line hitbox 10 × 3 that hits the **first valid target only**. +1 Resolve when the strike breaks posture | SA-02, SA-14, SA-18–SA-24 |
| **Crescent Edge** | Learn level 5. 10 s cooldown. Phases 0.30 / 0.15 / 0.40. 160 % ATK, 12 posture. 240° frontal arc, radius 9, melee height band, line of sight. Up to 8 targets. No Resolve | SA-03, SA-14, SA-25–SA-29 |
| **Swordmaster's Focus** | Learn level 12. 20 s cooldown. Costs 2 Resolve. Phases 0.25 / 0.05 / 0.10, no strike. At 0.25 s it applies an 8 s status: +15 % crit chance, +20 % posture from basic attacks (light / heavy / sprint). The status is not applied if the action is cancelled, the player is stunned or the player dies before 0.25 s; cost and cooldown stay spent | SA-05, SA-37–SA-43 |
| **Astral Severance** | Learn level 15. 75 s cooldown. Costs the full Resolve (5). Phases 0.90 / 0.15 / 0.75. 400 % ATK, 40 posture, +50 % against posture-broken targets. Box hitbox 14 × 8. 1.0-stud advance. **Hyperarmor 0–1.05 s:** posture immunity while damage still applies. Cancellable only in the first 0.30 s; no late-recovery cancel | SA-06, SA-07, SA-44–SA-48 |
| **Astral Studio showcase** | `AbilityService.SetShowcase`: Studio + Development Grounds only (refused otherwise). Kit loadout, full Resolve, level gate bypassed. Uses its **own isolated cooldown map** that is discarded on exit. **Never writes the profile.** Camera treatment **deferred** (no camera change; System Menu untouched) | SA-49, SA-50 |
| **Blade Rush** | **Blocked** (see 2.3) | SA-04, SA-15, SW-05, SW-16 |
| **Resolve generation** | +1 for: an L4 chain finisher that validly hits; a heavy-branch finisher (LH / LLH / LLLH); a riposte on the bound target; a Fang posture break. **Cap +1 per strike token** (one ledger entry per strike; second targets and replays are duplicates). Nothing for misses, dead / invulnerable / non-damageable targets, or dummies outside a training area. **No decay.** Server-only | SA-09, SA-23, SA-30–SA-35; CombatLiveTests CL-26 / CL-35 |
| **Resolve resets** | 0 on death / respawn and on character change. Unchanged by loadout, slot, preset and equipment swaps and by out-of-combat time. Spent atomically at commit with no refund (SWD-U1 as current behaviour). Reconnect starts at 0 by construction (session combat state, not saved) | SA-35, SA-36, SA-56 |
| **Status scheduler** | New `StatusService` (EVN-STATUS-r1). Timed statuses keyed by id; re-application **replaces, never stacks**. Cleared on death, respawn, class change, character change and leave. Modifiers summed by the combat engine. Replicated read-only in the `StatusEffects` player attribute | SA-38, SA-42, SA-43, SA-56 |
| **Per-character cooldowns** | Keyed by character id + ability id (never slot). Stored as UTC epoch end times. Survive respawn, slot / loadout / equipment changes and character switching | SA-21, SA-53, SA-56; SwordsmanTests SW-22 / SW-28 |
| **Profile schema and migration (Studio dev / test only)** | `Lib.AbilityProfileOps` (EVN-ABILITY-PROFILE-r1) record `Character.Extensions.Abilities = { Version = 1, Cooldowns = { [abilityId] = end } }`, ends rounded **up**. Migration: missing → new v1; v1 → sanitised; a **future version is preserved and never overwritten**. Load ignores expired entries. Written on commit, on leave and on profile save, **only when the server runs in Studio**. Live servers keep cooldowns in server memory | SA-10, SA-11, SA-51–SA-55 |
| **Server authority** | Damage, coefficient, targets, cooldown, cost and Resolve are server-computed. Forged payload fields are ignored | SA-19 |
| **Unlock and equipment gates** | Unlock = max(slot gate, learn level). Class level = character level (recorded assumption). A non-longsword main hand refuses every Swordsman ability (`weapon`) without touching Resolve | SA-08, SA-14, SA-16 |
| **HUD state (data providers only)** | Locked ("unlocks at level N"), Available, Cooldown (total and end time), **Unavailable** for Blade Rush with the #86 reason, **Insufficient** ("needs N Resolve") for Focus and Astral, and the status row from `StatusEffects`. Verified from the client data model at level 1 and at level 15 | SA-57 plus a client provider check |

### 2.2 Engine correction found during testing

**Chain-end race (pre-existing, CGA-03 engine).** Any query that found an action past its end cleared it before the delayed end callback ran. When a next input landed between an action's end and that callback, the chain end was never recorded. The combo then timed out and restarted at L1, so an L4 or branch finisher could silently become an ordinary hit with no Resolve. The same path could also drop a buffered input.
- **Fix:** an action that runs to its natural end is marked expired and records the chain end itself; the end callback still handles it once.
- **Evidence:** SA-30 and SA-32 had each failed once, intermittently, before the fix. After it, the full regression passes them.
- Independent verification of the fix is pending (D-13).

### 2.3 Still blocked

- **Blade Rush.** It stays BLOCKED: no executable action, the server refuses it (`blocked`), and the HUD shows it as Unavailable with the #86 reason.
  - **Unblocking condition:** issue #86 resolved **and** all movement acceptance tests BR-01–BR-13 (specification §4) passing.
  - The defect is **not waived**. C2-07b **still fails** in this build, so **#86 stays open**.
  - Blade Rush's baseline numbers are kept as data only.

### 2.4 Deferred (not in Batch 1)

- **Astral camera integration:** deferred. It needs the System Menu "Ultimate camera" setting (D-7) while UI Development is on hold. The showcase uses no camera treatment.
- **Shared movement resolver (specification §4.3):** deferred with Blade Rush (D-1). See the deviation in §3.
- **Production presentation:** placeholder VFX only (cast parts, a cyan status light on the weapon), plus the existing `Ability.Cast` placeholder audio. Production VFX and audio (D-11) and ability animations (D-8) are not authorized. Animation and audio upload holds are unchanged.
- **Live persistence (CGA-10):** cooldown reconnect survival across servers is not active outside Studio.
- **Passives, skill tree, point economy, respec, Awakening, the Riposte Instinct modifier:** post-Alpha, per the specification.
- **Chapter 1 integration (MQ03–MQ05, D-10):** not started. The Chapter 1 training-grounds dummy rule is implemented as an attribute (`EVN_ResolveTraining`), which only Development Grounds dummies carry today.
- **Balance:** all values are initial PvE tuning (D-12).
- **Independent verification:** D-13.
- **Two-client tests:** deferred by director instruction until multiplayer exists.

## 3. Deviations and decisions for director review

1. **Advances use the existing collision-aware advance path, not the §4.3 resolver.**
   - Fang (1.5 studs) and Astral (1.0 stud) use the existing path: a server spherecast at commit, then a client-side advance. Both distances are within the range this path already carries: basic attacks advance 0.45–1.25 studs and the sprint attack 3.0.
   - The specification routes them through the new resolver, but that resolver is part of the Blade Rush / #86 work (D-1).
   - The known weakness of the existing path (no per-frame probe) matters for long moves; it is why Blade Rush stays blocked. **Decision requested:** accept the short advances on the existing path until D-1, or require the resolver first.
2. **Hyperarmor is implemented as posture immunity.**
   - Players have no ordinary hit-stun; posture break is the only player interrupt.
   - So "no stagger" means no posture gain during 0–1.05 s. Damage still applies; it is not invulnerability. A cancel clears it.
3. **Cooldown end time** is UTC epoch from the server clock (`DateTime`), stored rounded up. This matches the specification's `os.time` intent at higher resolution.
4. **Profile writes are limited to Studio** (development and test environments, as directed). Live servers never write `Extensions.Abilities` in this build.
5. **SWD-U1 (no refund after commit)** is implemented as the current behaviour. The decision itself remains open.

## 4. Test evidence

- **New suite `SwordsmanAbilityTests` (SA-01–SA-58): 58 / 58.**
  - It covers each ability's unlock, equipment gate, phases, damage (exact server value at a fixed roll), posture, cooldown, resource consumption, cancellation, server authority, respawn and HUD state.
  - It also covers the Resolve rules, the status scheduler, the showcase, per-character cooldowns and profile migration.
- **`SwordsmanTests` 30 / 30.** SW-04, SW-05, SW-08, SW-15 and SW-16 were updated from the r3 "unspecified" contract to the r2 baseline (abilities executable, Blade Rush blocked).
- **`CombatTests` 53 / 53.** CT-R07 now expects the r2 BASELINE Resolve generator instead of the r3 PROTOTYPE_FIXTURE label.
- **Full regression: 610 / 611.** One fresh playtest, both development switches on, profile-sensitive suites first:

  | Suite | Result |
  |---|---|
  | Char03B | 30 / 30 |
  | Cga04 | 28 / 28 |
  | ItemSystemLive | 47 / 47 |
  | SwordsmanAbility | 58 / 58 |
  | Swordsman | 30 / 30 |
  | Combat | 53 / 53 (CT-R07 re-run after the label update) |
  | CombatLive | 50 / 50 |
  | **CombatCP2** | **24 / 25** (C2-07b, #86 residual, expected; #86 open) |
  | Character | 38 / 38 |
  | CharacterFramework | 71 / 71 |
  | ItemSystem | 95 / 95 |
  | Persistence | 26 / 26 |
  | DOMAssembly | 34 / 34 |
  | Audio | 14 / 14 |
  | Char01CP2 | 12 / 12 |

  These cover the existing combat, inventory, character creation and audio regressions.
- **Test methodology note.** On every accepted action the client turns the character to the camera's forward direction or the lock target, by design. Server-driven tests therefore place targets along the playtest camera's forward axis. The first test draft placed some targets off-axis and produced false failures, which are not product faults.

## 5. Records and issues

- **#86 stays open.** C2-07b still fails; there is no independent passing evidence.
- Every other deferred defect is unchanged.
- No merge, publish, Robux spend, asset or animation upload, Chapter 1 work, Ranger or Mage work, System Menu or camera change, or permanent-world edit.
