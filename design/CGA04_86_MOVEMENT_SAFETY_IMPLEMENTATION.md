# CGA-04 Stage 2: #86 movement safety (EVN-CGA04-b01 r6)

**Status:** submitted for director review. Pending. Implementer-reported; no independent verification.
**Date:** 2026-12-04. **Author:** Main Development (Claude).
**Assignment:** "EVERNIGHT — CGA-04 Execution Continuation", Stage 2 (director authorization in the PR #125 review and issue #86).
**Checkpoint:** Studio **v340**, fingerprint **`88fcf068`**, 162 scripts (164 authored source containers). Switches saved off; not published; no uploads; no live DataStore writes.
**Separate checkpoints:** MP migration r5 = v328 / `8ee8abe0` (PR #126). Original recovery checkpoint r4 = v319 / `90549568` (unchanged).
**Blade Rush:** still **BLOCKED** for normal gameplay. BR-01–BR-13 were run only through a Studio + Development Grounds test override. Stopped for director review before activation.

## 1. Summary

| Item | Result |
|---|---|
| C2-07b (#86 residual) | **Root cause isolated and fixed.** C2-07b passes (strict); 20-run repeat: maximum rise **0.00** in every run |
| Shared movement resolver | `Shared.MovementResolver` (EVN-MOVE-RESOLVER-r1), used by attack advances and the Blade Rush dash |
| Piercing Fang / Astral advances | Planned through the resolver; per-frame client probe with dead stop |
| Astral hyperarmor | Corrected to the director rule: posture accumulates; break is held and resolved at expiry |
| BR-01–BR-13 | All pass except **BR-09** (needs a second client; not run). BR-10 passed under 150 ms simulated latency |
| Moving-enemy / physics regression | New suite `MovementSafetyTests` (35 checks), plus CombatCP2 C2-07b |
| Dodge i-frames | Preserved (unchanged server rule; dodge suites pass) |
| Full regression | **688 / 688** in one fresh playtest (both switches on) |

## 2. #86 root cause (measured)

Instrumented C2-07b (shortened dodge toward a charging Thornwolf) with a client probe sampling every frame (rise, vertical speed, floor contact, capsule gap to enemy roots, Humanoid states).

- Thornwolf: only the HumanoidRootPart collides (2.4 × 2.4 × 4.6 studs; HipHeight 1.3). The lunge sets the root velocity (forward speed plus +6 Y).
- **Lifting trials:** while the wolf was in its windup / lunge, its root ended **0.47–0.8 studs inside the player's capsule**. The physics solver resolved the overlap by ejecting the player **upward** (vertical speed ≈ 46.5 studs/s); the player then stood on the wolf's root / torso for about 0.3 s. Measured rise 3.72–3.84 studs.
- **Non-lifting trials:** root contact at 2.9–3.9 studs; rise 0–1.22.
- Conclusion: the lift is **physical contact resolution between an enemy body and the character**, triggered by enemy approach velocity driving the enemy root into the capsule. It is not a dodge-path or animation defect (the earlier dodge fixes for stationary bodies stand). This confirms and sharpens the §4.3.3 hypothesis of EVN-SWD-ABL-001: "enemy bodies never push or lift players".

## 3. Fix

1. **No physical contact between enemies and characters.** Collision groups `EVN_Enemies` and `EVN_Characters` are registered and set non-collidable with each other (both still collide with the world). Enemy models and characters are tagged on spawn / CharacterAdded (descendants included). Body blocking is now resolved by code, never by the physics solver.
2. **Server separation hold** (`EnemyService`, every `PreSimulation`): for each living, unanchored enemy within 12 studs whose root overlaps the player's vertical band:
   - inside contact + look-ahead, the enemy's approach velocity toward that player is removed (and Chase / Wander / Return stops its MoveTo). Look-ahead = max(0.5, approach speed × dt × 2) studs, so a lunge cannot cross the margin in one step;
   - inside the capsule, the **enemy** is moved out horizontally. The player is never moved by the server.
3. **Client push-out** (`MovementController`, `PreSimulation` and `PostSimulation`): if the owned capsule overlaps a living enemy root (replicated position vs locally predicted movement), the character is moved out **horizontally only**, limited by a world spherecast, and velocity into the enemy is removed. Running it after the step makes the rendered position always resolved.
4. **Shared movement resolver** (`ReplicatedStorage.Evernight.Shared.MovementResolver`):
   - `PlanPath(root, dir, maxDist, opts)`: 1-stud samples with a ground ray per sample; step limit `Config.Movement.StepStuds` (2.5); a drop above 2.5 is a ledge; walkable ground normal.Y ≥ 0.6 (the existing dodge rule); three-height capsule sweep (−1.6 / 0 / +1.2 from the root) against bodies (all enemies and all other characters) and walls; path end = first obstruction minus clearance; destination occupancy with exact geometry (`GetPartsInPart`), stepping back sample by sample. Reasons: clear, body, wall, step, ledge, slope, noground, occupied.
   - `Sweep`, `Ground`, `PointAt`, `Separation`, `BoxPush`, `BodyRadius`, `CharacterBand`.
   - Advances keep the existing radius 1.1 and clearance 1.2.
5. **The enemy lunge itself (+6 Y) is unchanged**: with no physical contact it cannot lift a player.

**Engineering margins (not gameplay values; listed for review):** resolver skin 0.1 stud; server hold look-ahead minimum 0.5 stud; dash latency shift capped at 2 × LatencyGrace (0.3 s).

## 4. Attack advances and the Blade Rush dash

**Short advances (Piercing Fang 1.5, Astral 1.0, basic attacks):** `CombatService.allowedAdvance` now returns `min(want, PlanPath(...).Distance)`. The client (`CombatController.applyAdvance`) sweeps every frame and dead-stops on a hit (unsafe assumptions U-A / U-B / U-C of §4.1 removed).

**Blade Rush test action** (built from the r2 §3.3 baseline; normal gameplay still refuses `blocked`):
- Windup 0.20; dash 0.20–0.50, up to 10 studs; strikes 0.50–0.56, 0.65–0.71, 0.80–0.86; coefficient 0.70; posture 6 per strike; defensive cancel in the windup only; cooldown 14 s (baseline).
- Reachable only through `AbilityService.SetBlockedTestOverride` (Studio and `EVN_DevGrounds` only; cleared on leave). `D.Action("ABL_SWD_BLADE_RUSH")` still returns nil unless an active override asks for the test action (SW-08 contract).
- Server: `PlanPath` at commit; under 1 stud, the strikes play in place; movement grant along the plan; the polyline is sent to the client.
- Client: moves along the authorized polyline only, per-frame probe with dead stop, vertical velocity zero, Climbing / Jumping disabled until 0.5 s after the strikes.
- Server reconciliation (§4.3.4): each frame the replicated root is projected on the polyline: lateral ≤ 1.0, vertical ≤ 0.5, ahead ≤ planned speed × LatencyGrace + skin. The expected timeline is shifted by the player's measured round-trip time (capped at 0.3 s), because the client starts the dash when the result arrives and its positions replicate back one round trip later. Violation: snap back to the last valid point, end the dash, notify the client. Validation continues until the server sees the plan end or the action ends.
- Strikes originate from `PointAt(plan, server-valid progress)`. Inside the reconciliation window, the scheduled progress is accepted only within the same tolerance the watch enforces; afterwards only the validated progress. Each strike has its own hit set (one hit per target per strike).
- Stun or death mid-dash: action discarded, no strikes; cooldown kept.

## 5. Astral hyperarmor (director rule)

> "Posture may accumulate normally during hyperarmor; suppress ordinary posture-break interruption only, and resolve pending break safely at expiry."

`PlayerStateService.AddPosture` always accumulates. If the threshold is reached during hyperarmor, the break is held as `PendingPostureBreak` (posture decay paused). At expiry, or at once if hyperarmor ends early, `ResolvePendingBreak` applies it only if the character is alive, not protected and not already broken. Death / respawn (`ClearCombatState`) discards it. SA-45 was updated from "posture immunity" to the accumulate-and-hold rule.

## 6. Tests

### MovementSafetyTests (new, 35 checks; isolated platform 150 studs above the hub)

All 35 pass in the final regression (MS-02 / MS-03 values below are from it); BR values are from the final latency run on the same build; other values are representative measurements from this stage's runs of the same checks.

| Id | Scenario | Measured |
|---|---|---|
| MS-01 | Collision model | Groups non-collidable; enemies still collide with the world |
| MS-02 | C2-07b pattern × 20 (2.2 s windows) | max rise **0.00** in all 20; never on the enemy |
| MS-03 | Capsule overlap during the C2-07b pattern | 0 of 2,661 frames overlapped; raw min gap +0.10 |
| MS-04 | Standing player attacked repeatedly, 4 s | rise 0.00; gap ≥ 0.69 |
| MS-05 | Lateral charging enemy | rise 0.00 |
| MS-06 | Pinned against a wall | rise 0.00; not pushed into the wall |
| MS-07 | On a walkable slope | rise 0.00 |
| MS-08 | Server separation hold active | holds and push-outs recorded |
| MS-09 | Walking into a stationary enemy | blocked horizontally; never inside or past it |
| MS-10 | Piercing Fang into a charging wolf (repeated) | rise 0.00; never on or inside |
| MS-11 | Fang toward a wall | planned advance shortened; never inside the wall |
| MS-12 | Body moved into the Fang path after commit | client probe dead stop; gap 1.38 |
| MS-13 | Astral advance near a body | shortened (0.72); never inside |
| HA-01–05 | Hyperarmor rule, incl. a live Astral cast | accumulate, hold, resolve at expiry (1.05 s), early end, death discard |
| BR-00 | Blocked in gameplay; override refused without Development Grounds | pass |
| BR-01 | Stationary enemy ahead | ends 1.38 before the body; rise 0.00 |
| BR-02 | Charging enemy into the path × 20 | ended early in 20 / 20; max rise **0.00** for 1.5 s after; never on the enemy |
| BR-03 | Enemy crossing laterally mid-dash | dead stop (moved 3.18); gap 1.32 |
| BR-04 | Walls 0°, 30°, 60° | no penetration; clearances 1.37 / 1.14 / 0.84 |
| BR-05 | Thin wall (0.2) | no penetration |
| BR-06 | Walkable slope up / down | ground deviation 0.01 / 0.04 (limit 0.2) |
| BR-07 | Steep slope / 3.0 step (limit 2.5) / 6-stud ledge | stops at the boundary; no launch, no fall |
| BR-08 | Destination inside a pillar | ends at the last free point |
| BR-09 | Another player in the path | **NOT RUN**: needs a second client (two-client validation deferred by the director with CGA-10). Other characters are in the resolver's body set |
| BR-10 | 150 ms RTT ± 10 ms jitter (measured ping ≈ 160 ms) | 0 corrections; validated progress 10.0 of 10.0; 3 hits |
| BR-11 | Client over-moves (test hook) | server snap-back, dash ended, strikes from the clamped position (also under latency) |
| BR-12 | No damage during the dash; one hit per strike | hits at 0.52 / 0.67 / 0.82 s; 1 / 1 / 1 |
| BR-13 | Stun / death mid-dash | no strikes; cooldown kept (12.5 s; 10.0 s after a 4.0 s respawn) |
| BR-14 | Cleanup | override removed; `blocked` again |

Defects found and fixed while testing: occupancy used bounding boxes (a walkable wedge read as occupied); the test action had no cooldown on the override path; the first strike resolved from a lagging position; the dash watch closed before the latency-shifted positions arrived (found by the latency pass); a one-frame lunge overshoot into the capsule; walking re-entering a body inside the physics step.

### Regression

**688 / 688** in one fresh playtest: Char03B 30, Cga04 28, ItemSystemLive 47, Mana 41, SwordsmanAbility 58, Swordsman 30, Combat 54, CombatLive 50, **CombatCP2 25 / 25 (C2-07b passes)**, MovementSafety 35, Character 38, CharacterFramework 71, ItemSystem 95, Persistence 26, DOMAssembly 34, Audio 14, Char01CP2 12. Two-client suites not run (deferred). Before this stage: 652 / 653 (C2-07b failing; maxRise 0.67 and 4.80 in the last two runs).

## 7. Deviations and decisions for review

> **Decided (director, 2026-12-04; PR #127 review, reaffirmed in the PR #128 review and the r7 acceptance):** 1 always-on separation **accepted**; 2 owner-client horizontal push-out **accepted** as horizontal, bounded, wall-limited and **server checked** (server check added in r8, `design/CGA04_R8_SWORDSMAN_PLAYTEST.md`); 3 RTT cap 0.3 s **accepted provisionally** (network margin, not a combat constant). #86 stays **open** pending multiplayer and independent QA; BR-09 unrun.

1. **Always-on separation instead of "during movement actions + 0.5 s"** (§4.3.3 proposed the narrower window). The root cause showed the lift can happen whenever an enemy drives into a capsule, so the separation is permanent and physical enemy–character contact is removed entirely.
2. **The client may move its own character horizontally out of an enemy's replicated body** (never up). This is the owner-side half of body blocking now that physics no longer blocks; the server never moves the player.
3. **Latency compensation:** the dash watch's expected timeline is shifted by the player's measured RTT, capped at 0.3 s (engineering margin; above that, a fast client is corrected conservatively).
4. **BR-09 not run** (second client). **#86 stays open** until the director reviews; the fix is not independently verified.
5. Blade Rush remains blocked in r6. **Superseded:** the director approved activation on 2026-12-04 (review of PR #127); implemented in r7 v343 / `f7c3ffd0` (`design/CGA04_BLADE_RUSH_ACTIVATION.md`).

## 8. Script manifest (EVN-CGA04-b01 r6, v340)

Hash: h31 over the raw source (the same method as earlier manifests).

| Script | Length | h31 | Change |
|---|---|---|---|
| ReplicatedStorage.Evernight.Shared.MovementResolver | 12437 | `f838ce7e` | new |
| ServerStorage.Evernight.Tests.MovementSafetyTests | 37991 | `a5934fdd` | new |
| ServerScriptService.Evernight.Services.EnemyService | 31419 | `4d8a187e` | collision tags, separation hold, test-body removal |
| ServerScriptService.Evernight.Services.CombatService | 41194 | `27cf77db` | resolver advances, dash plan / watch / strikes |
| ServerScriptService.Evernight.Services.PlayerStateService | 49299 | `01ebde8f` | hyperarmor pending break |
| ServerScriptService.Evernight.Services.AbilityService | 16982 | `c5bda636` | Studio test override |
| ReplicatedStorage.Evernight.Combat.AbilityDefs | 17234 | `c99504dd` | Blade Rush test action |
| ReplicatedStorage.Evernight.Combat.CombatDefs | 19508 | `720f9dfd` | test action only on request |
| StarterPlayer…Controllers.MovementController | 21443 | `485d3672` | push-out, probes |
| StarterPlayer…Controllers.CombatController | 24671 | `9a876e5e` | probed advance, dash execution |
| ServerStorage.Evernight.Tests.SwordsmanAbilityTests | 37123 | `e6d09170` | SA-04, SA-45 |
| ServerStorage.Evernight.Tests.CombatCP2Tests | 19025 | `ebfd94a0` | C2-07b strict |
| ReplicatedStorage.Evernight.Shared.Build (excluded from the fingerprint) | 19037 | `8c03ff39` | r6 |

Unchanged check: `Controllers.Sound` 891 / `da30287c`.
