# CGA-04: Blade Rush activation (EVN-CGA04-b01 r7)

**Status:** **conditionally accepted by the director (2026-12-04, PR #128 review) as the current Swordsman development baseline.** Conditional development activation, multiplayer BR-09 pending. Implementer-reported; not independently verified. Superseded as the current baseline by r8 v350 / `c5f76440` (conditionally approved 2026-12-04 as the Swordsman functional development baseline, a playtest-ready checkpoint; r7 stays a recovery checkpoint). Follow-up: r8 playtest build (`design/CGA04_R8_SWORDSMAN_PLAYTEST.md`).
**Date:** 2026-12-04. **Author:** Main Development.
**Authorization:** director, review of PR #127: "Approve activation" (Blade Rush for normal gameplay). This approval does not cover the three r6 review decisions (always-on separation, owner-side horizontal push-out, RTT cap 0.3 s), which stay pending, and it does not close #86.
**Checkpoint:** Studio **v343 / `f7c3ffd0`** (162 scripts; switches saved off; not published; no uploads; no live DataStore writes). Separate from r6 v340 / `88fcf068` (#86 movement safety) and r5 v328 / `8ee8abe0` (MP). **Original recovery checkpoint: r4 v319 / `90549568`**, unchanged.

## 1. What changed

Blade Rush (`SWD_BLADE_RUSH`) is now an ordinary BASELINE ability. The r6 test action becomes the real action, with the EVN-SWD-ABL-001 r2 §3.3 baseline and the §4 movement design unchanged:

| Field | Value | Source |
|---|---|---|
| Learn level | 8 | r2 §3.3 / §8 [DD] |
| Cost | 20 MP | EVN-MP-001 (director-approved, PR #125) |
| Cooldown | 14 s | r2 §3.3 |
| Phases | windup 0.20 s, active 0.66 s, recovery 0.34 s | r2 §3.3 |
| Strikes | 3 × 70 % at 0.50, 0.65 and 0.80 s, posture 6 each | r2 §3.3 |
| Dash | 0.20–0.50 s, up to 10 studs, server path plan (`Shared.MovementResolver`) | r2 §3.3 / §4 |
| Strike volume | standard melee volume (`CombatDefs.MeleeVolume`) | r2 §3.3 "standard melee volume" |
| Cancel | dodge-cancel before 0.20 s | r2 §3.3 |
| Animation | placeholder (shared slot 1) | production animation not authorized |

- The movement machinery is the r6 code, unchanged: path plan, RTT-shifted dash watch, snap-back correction, strikes from server-valid positions.
- The Studio test-override infrastructure stays in place for future blocked abilities, with no test actions registered. The override now refuses with `no-test-action`, and normal gameplay never uses it.
- The ability validator accepts `StandardVolume = true` in place of explicit geometry.
- **HUD (data provider):** at level 8, slot 3 reports Available, cost 20 MP. The generic "blocked" text remains for any future blocked ability.
- **Studio bridge:** a client `UseAbility` hook lets tests press the ability through the real client path.

## 2. Tests (fingerprint `f7c3ffd0`)

- **Full regression 688 / 688** in one fresh playtest, same order as r6.
- **SwordsmanAbilityTests:**
  - SA-04 asserts the Blade Rush baseline action;
  - SA-14 checks the gate (level 8, slot 3);
  - SA-15 is a live cast at level 15: action committed, 20 MP spent, 14 s cooldown.
- **SwordsmanTests:**
  - SW-05: every ability is BASELINE;
  - SW-08: the Blade Rush action resolves with a dash;
  - SW-16 is updated.
- **MovementSafetyTests 35 / 35 in normal gameplay**, with no override:
  - BR-00: ability check ok, override refused with `no-test-action`;
  - BR-12: hits at 0.50, 0.65 and 0.80 s;
  - BR-14 (new): real client input moved 9.12 studs, 3 hits, rise 0.00, 20 MP spent.
- **Latency pass** (150 ms RTT ± 10 ms, BR section, 10 runs): **18 / 18**.
  - BR-10: lag 0.16 s, valid progress 10.00 of 10.00, 0 corrections, 3 hits.
  - BR-11 corrected.
  - BR-12: hits at 0.52, 0.67 and 0.81 s.
  - BR-14: moved 9.12, completed, 3 hits.
  - BR-02: rise 0.00 in 10 of 10 runs.
- **Not run:** BR-09, which needs a second client (CGA-10).

## 3. Still open

- r6 decisions 1–3: **accepted 2026-12-04** (separation; push-out with a server check, added in r8; RTT cap 0.3 s provisional).
- **#86 stays open** until the director closes it.
- BR-09 and multiplayer movement need two clients.
- Production animation, VFX and audio for Blade Rush need separate authorization; the placeholder animation is in use.
- Not merged, published or uploaded; live persistence not activated; Chapter 1 not started.

## 4. Script manifest (r7, v343)

Hash: h31 over the raw source, as in earlier manifests.

| Script | Length | h31 | Change |
|---|---|---|---|
| ReplicatedStorage.Evernight.Combat.AbilityDefs | 17286 | `7c42cc36` | Blade Rush BASELINE action; StandardVolume validator rule |
| ServerScriptService.Evernight.Services.AbilityService | 17017 | `3dbe9ff7` | comments |
| ServerScriptService.Evernight.Services.CombatService | 41182 | `d7f1f4bf` | comments |
| StarterPlayer…Controllers.CombatController | 24922 | `1c0e34ea` | `UseAbility` Studio bridge |
| StarterPlayer…Controllers.CombatHudProviders | 7558 | `d7630bd1` | generic blocked text |
| ServerStorage.Evernight.Tests.SwordsmanAbilityTests | 37682 | `1e7e9bac` | SA-04, SA-14, SA-15 |
| ServerStorage.Evernight.Tests.SwordsmanTests | 17493 | `17b7f487` | SW-05, SW-08, SW-16 |
| ServerStorage.Evernight.Tests.ManaTests | 28950 | `d1b1f1a7` | MP-03 label |
| ServerStorage.Evernight.Tests.MovementSafetyTests | 38943 | `6c1792ad` | BR-00, BR-13, BR-14 in normal gameplay |
| ReplicatedStorage.Evernight.Shared.Build (excluded from the fingerprint) | 19205 | `8d2de2ae` | r7 |

Unchanged checks:
- `Combat.CombatDefs` 19508 / `720f9dfd`;
- `Controllers.MovementController` 21443 / `485d3672`;
- `Controllers.Sound` 891 / `da30287c`.
