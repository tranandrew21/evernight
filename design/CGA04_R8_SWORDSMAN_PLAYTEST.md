# CGA-04 r8: Swordsman playtest build and the director playtest checklist

**Status:** **Conditionally approved by the director (2026-12-04) as the Swordsman functional development baseline**: a playtest-ready development checkpoint only, NOT final Swordsman completion, production readiness or merge approval; the Swordsman is not complete until the director's personal real-input playtest findings are reconciled (PR #129 director review). Outstanding: production animation, VFX and SFX; balancing (CGA-11); independent QA; **CGA-10 network-authority security gate** (>300 / 400 ms RTT, jitter / loss, two clients, adverse collision / strikes, server path and correction telemetry independently validated; the 400 ms BR-11 classification miss is tracked, not waived); **BR-09 second client = hard release gate**; **#86 open**. Development-only Blade Rush suppression on non-Studio servers is an intentional hold. CI checks other than Vercel are implementer-reported. Implementer-reported; not independently verified. **Sequencing (director, 2026-12-04):** CGA-05 deferred; CGA-06 prioritized (`design/CGA06_LOOT_ECONOMY_CRAFTING_PROPOSAL.md`).
**Date:** 2026-12-04. **Author:** Main Development.

**Authorization:** the director's instruction of 2026-12-04, which:
- conditionally accepts r7 (v343 / `f7c3ffd0`) as the current Swordsman development baseline;
- accepts always-on enemy separation, server-validated horizontal push-out and the provisional 0.3 s RTT cap;
- keeps #86 open pending multiplayer and independent QA;
- asks for the full Swordsman kit to be prepared for a personal playtest;
- excludes Ranger, Mage and Chapter 1.

It follows the director reviews recorded in PRs #123, #126, #127 and #128.

**Checkpoint:** see §6. Separate from:
- r7 v343 / `f7c3ffd0`, the conditionally accepted baseline;
- r6 v340 / `88fcf068`;
- r5 v328 / `8ee8abe0`.

**Original recovery checkpoint:** v319 / `90549568`, unchanged.

## 1. Checkpoint decisions reconciled

| Checkpoint | Director outcome (2026-12-04) | Where recorded |
|---|---|---|
| r4 v319 / `90549568` (Batch 1, Resolve) | Conditionally accepted as a historical development / **original recovery** baseline only. Resolve gates, posture immunity and movement deferrals superseded by r5–r7; not to return to gameplay | PR #123 review |
| r5 v328 / `8ee8abe0` (MP migration) | Conditionally accepted as a historical development / recovery baseline. Baseline costs and 3 % / 8 % regeneration approved for development; MP reset anti-refill rules need real-input validation | PR #126 review |
| r6 v340 / `88fcf068` (#86 movement safety) | Conditionally accepted as the working movement baseline; not independent verification. Engineering decisions provisionally approved (below). #86 conditionally accepted as fixed, **kept open** | PR #127 review |
| r7 v343 / `f7c3ffd0` (Blade Rush) | **Conditionally accepted as the current Swordsman development baseline.** Blade Rush = *conditional development activation, multiplayer BR-09 pending* (unpublished development / test builds only) | PR #128 review and the director instruction of 2026-12-04 |

**Engineering decisions (accepted, not open):**
1. **Always-on enemy separation: accepted.** Enemy and character bodies do not collide physically. Server separation plus server body blocking apply; see the push-out guard (§2).
2. **Owner-client horizontal push-out: accepted** on four conditions: horizontal only, bounded, wall-limited and server checked. The server check was added in r8 (§2).
3. **RTT offset cap 0.3 s: accepted provisionally.** It is a network engineering margin, not a combat design constant. Latency checks are in §3.

**Still open:** #86, pending multiplayer and independent QA. Release gates:
- BR-09 (second client);
- CGA-10 multiplayer, network authority and anti-cheat QA;
- independent and real-input QA;
- production animation, VFX and SFX;
- uploads, merges and publishing.

## 2. Server check on the client push-out (r8)

The director's condition was a server check. Before r8, the server's A002-03 movement envelope tolerated a client push-out of up to about 8 studs (its latency carry). A wall skip was a counted violation that was never corrected on its own. Walking through an enemy was not checked at all, because enemy roots are excluded from the movement probes.

**Measured:** the server interpolates a client-owned root. A forged 6-stud jump arrives over about 0.28 s, at no more than 0.56 studs per frame, so per-frame rules cannot see it.

r8 adds five rules in `PlayerStateService`. Each one corrects at once (conservative reconciliation):

| Rule | Trigger | Correction target |
|---|---|---|
| `push-bound` | Horizontal displacement over the last 0.5 s exceeds locomotion speed × 1.3 + **2 studs** + authorised moves (dodge, combat advance and dash grants, kept for the player's lag). No latency carry. | Position at the start of the window |
| `wall-skip` | The frame segment crosses a solid wall (two-way probe) | Last valid sample |
| `wall-cross` | The root centre enters solid geometry and leaves it on the other side of a wall (two-way probe between the entry and exit points). Merely touching or briefly entering geometry stays a counted A002-03 violation, as before r8: an immediate correction there caused false corrections in legitimate play (step-up and ceiling tests) | Last valid sample |
| `body-pass` | The root enters an enemy body core (60 % of its half-size) and leaves on the opposite side, or one server frame step cuts through a core (bursty or delayed updates) | Last server-observed position outside every core (entry side), if within 16 studs with no wall between; otherwise the last valid sample |
| `body-force` | The root stays inside an enemy body core for more than 0.35 s, as when a client skips its push-out | Last position outside every core |

**Limit (reported):** a forged displacement inside the ordinary locomotion envelope can't be told apart from walking. A 3-stud push in open space is accepted, as walking would be. Input-level anti-cheat is CGA-10 scope.

**Tests (`Tests.PushGuardTests`, new):** see §4.

## 3. Latency checks (director condition 3)

Studio network simulation: `settings().Network` minimum delay = RTT / 2 each way, plus jitter and loss. At each level the run covered:
- the MovementSafety Blade Rush section (`EVN_MSOnly = "BR"`, 5 runs);
- PushGuardTests (3 moving-wolf runs), including PG-05: 900°/s rapid turning during Blade Rush.

The network was restored to 0 afterwards.

| RTT | Jitter | Loss | MovementSafety BR | PushGuard | BR-10: dash corrections in a legitimate rush | PG-02: corrections under a moving wolf |
|---|---|---|---|---|---|---|
| 0 ms | 0 | 0 | 35 / 35 (full suite, regression) | 12 / 12 | 0 | 0 |
| 80 ms | 10 ms | 0 | 18 / 18 | 12 / 12 | 0 (lag 0.09 s) | 0 |
| 150 ms | 10 ms | 0.5 % | 18 / 18 | 12 / 12 | 0 (lag 0.16 s) | 0 |
| 300 ms | 20 ms | 0.5 % | 18 / 18 | 12 / 12 | 0 (lag 0.30 s, at the cap) | 0 |
| **400 ms** (> cap) | 20 ms | 0.5 % | **17 / 18** | 12 / 12 | 0 (lag clamped to 0.30 s) | 0 |

**Correction frequency (legitimate play):**
- No push-guard or envelope correction in a legitimate rush, under a moving wolf, during dodges or while turning, at any level.
- Over the full 700-test regression, the push guard recorded **0** corrections in all legitimate suites that ran before PushGuardTests (the "before this suite" counts).
- Every correction recorded during PushGuardTests came from its own forged cases.

**Beyond the cap (400 ms):** BR-11 (a test hook that forges a client over-move during Blade Rush) failed in 2 of 3 runs at 400 ms. It passed at every level up to 300 ms.
- In the failed runs the dash-watch snap-back was not flagged. The RTT offset is capped at 0.3 s, so the over-move falls outside the watch window.
- The server still kept the character on the planned path: final position at 10.00 of 10.00, never beyond the plan's clear distance. Strikes resolved from server-valid positions.
- So no disallowed movement was accepted, but the over-move was not attributed or corrected as a dash correction.
- This is the expected edge of the provisional 0.3 s cap. It is reported, not tuned (network margin owned by the director / CGA-10).

**No speculative strike origin:** in every BR-10 / BR-12 run, strikes resolved from server-valid positions (validT ≤ plan clear distance). Hits came at 0.52 / 0.67 / 0.82 s.

## 4. Results (fingerprint `c5f76440`)

**Full regression 700 / 700** in one fresh Studio playtest (688 r7 + 12 PushGuard):

| Suite | Result |
|---|---|
| Char03B | 30 |
| Cga04 | 28 |
| ItemSystemLive | 47 |
| Mana | 41 |
| SwordsmanAbility | 58 |
| Swordsman | 30 |
| Combat | 54 |
| CombatLive | 50 |
| CombatCP2 | 25 |
| MovementSafety | 35 |
| Character | 38 |
| CharacterFramework | 71 |
| ItemSystem | 95 |
| Persistence | 26 |
| DOMAssembly | 34 |
| Audio | 14 |
| Char01CP2 | 12 |
| **PushGuard (new)** | **12** |

**PushGuardTests** (forged moves use a Studio client bridge that moves the client's own root, as a modified client could):

| Id | Case | Result (0 ms run) |
|---|---|---|
| PG-01 | Legit: walk into an enemy body for 2.5 s | No correction |
| PG-02 | Legit: moving Thornwolf charging / attacking a standing player | No correction |
| PG-03 | Legit: three dodges | No correction |
| PG-04 | Legit: Blade Rush (real client input) toward a wolf | No correction |
| PG-05 | Rapid turning 900°/s during Blade Rush | Moved 10.00 (plan), no correction |
| PG-06 | **Teleport:** forged 12-stud push | push-bound, back within 2 studs |
| PG-07 | **Phasing:** forged push through a 0.4-stud wall | wall-cross, stays on the original side |
| PG-08 | **Phasing:** forged push through a 2.0-stud wall | wall-cross (or the A002-03 inside-geometry correction), stays on the original side |
| PG-09 | **Walking through enemies:** forged push through a body | body-pass, near side |
| PG-10 | **Walking through enemies:** client skips its push-out and walks through a body | body-pass, never ends beyond it |
| PG-11 | **Evading hits:** forged 12-stud sideways push while a wolf attacks | push-bound, back within 0.00 studs |
| PG-12 | DATA: forged 3-stud push in open space | Not corrected: the reported limit (equivalent to walking) |

**Iterations during r8** (all fixed before the checkpoint):
1. A per-frame push bound could not see interpolated forged moves. It was replaced by the 0.5 s window rule, which corrects to the start of the window.
2. An immediate correction for "inside geometry" fired in legitimate play: 35 false corrections, plus the CharacterFramework M4 armoured-ceiling failure. It was replaced by `wall-cross`, which corrects only a crossing to the other side of a wall.
3. Under latency, body-pass corrected to a sample already past the body (PG-10 at 80 ms). It now reconciles to the last server-observed position outside every body core.
4. Above the cap, a bursty update could cross a thin core in one server frame (PG-09 / PG-10 at 400 ms). A frame step that cuts through a core now also counts as body-pass.

**Playtest tooling:** verified through the real client remote (`DevConsoleRequest`).
- READY: level 15, Swordsman, WPN-001 and the three ARM-001 pieces equipped, MP 100, cooldowns reset.
- Spawn pack: 3 Thornwolves at ArenaNorth.
- Refill MP and reset cooldowns: ok.

## 5. Director playtest: setup and checklist

### 5.1 Starting the playtest (Studio)

1. Studio, Edit mode. In **ServerStorage → Evernight**, set the attributes `EVN_DevGrounds` = **true** and `EVN_DevMemoryPersistence` = **true** in the Properties window. Both are saved off, and nothing persists in this mode.
2. Press **Play**. The Development Grounds load and the character uses an in-memory test profile.
3. Press **F8** to open the developer console, which opens on the **Playtest** tab.
4. Click **READY: Swordsman level 15, full kit, full MP, cooldowns reset**. This:
   - creates or selects the test character, sets the class to Swordsman and the level to 15;
   - equips the WPN-001 Ashbound Longsword and the ARM-001 helm, cuirass and greaves;
   - restores HP, stamina and MP, and resets cooldowns.
5. Press **F8** to close the console. Press **X** if the sword is sheathed.
6. Before stopping, nothing needs undoing: the profile is in memory only. After the session, set both attributes back to **false** before any save.

**No grinding:** the Playtest tab has buttons that set the level to **1 / 3 / 5 / 8 / 12 / 15**, refill MP, reset ability cooldowns, restore HP and stamina, and reset combat state. It also spawns a **Thornwolf**, a **pack of 3 Thornwolves** or a **Mossling**, clears encounters, and teleports to the combat arena or to the production world (slopes, walls and ledges).

### 5.2 Controls

| Input | Action |
|---|---|
| **LMB** tap | Light chain: L1 → L2 → L3 → L4 (finisher) |
| **Hold LMB** (≥ 0.3 s) | Heavy. After 1 / 2 / 3 lights it branches into LH guard breaker / LLH sweep / LLLH power finisher; alone it is a standalone heavy; while sprinting it is a sprint attack |
| **RMB** or **F** (hold) | Guard. A press timed just before an enemy hit is a parry (0.05–0.17 s window), which opens a riposte for 0.8 s (attack to riposte) |
| **Q** | Dodge (invulnerable 0.08–0.32 s) |
| **Left Shift** | Sprint |
| **MMB** | Lock-on (range 45; breaks at 60) |
| **X** | Draw / sheathe |
| **1 / 2 / 3 / 4** | Piercing Fang / Crescent Edge / Blade Rush / Swordmaster's Focus |
| **R** | Astral Severance (ultimate) |
| **Z / C** | Consumable slots |
| **Left Alt** | Free cursor (camera) |
| **F8** | Developer console (Studio only) |

### 5.3 Ability reference (development baseline values, EVN-SWD-ABL-001 r2 + EVN-MP-001)

| Key | Ability | Unlock | MP | Cooldown | What to expect |
|---|---|---|---|---|---|
| 1 | Piercing Fang | 3 | 10 | 8 s | Fast thrust, 200 %, first target only, line 10 × 3, short advance (1.5), heavy posture (+25) |
| 2 | Crescent Edge | 5 | 15 | 10 s | 240° sweep, radius 9, up to 8 targets at 160 %, no movement |
| 3 | Blade Rush | 8 | 20 | 14 s | Dash up to 10 studs (stops at walls and bodies), then 3 strikes at 70 % each. Development builds only |
| 4 | Swordmaster's Focus | 12 | 25 | 20 s | 8 s buff: +15 pp critical chance, +20 % posture damage from basic and heavy attacks |
| R | Astral Severance | 15 | 50 (castable at ≥ 50) | 75 s | 0.9 s windup with hyperarmour (no posture break, damage still taken), 14 × 8 box at 400 % (+50 % against posture-broken enemies) |

MP: 100 maximum. It regenerates 3 % per second in combat and 8 % per second out of combat. Hits never generate MP, and a cast commits its cost and cooldown together.

Placeholder animation, VFX and SFX throughout: judge function and feel, not visuals.

### 5.4 Checklist (record pass, fail or notes)

**A. Unlock gates (Playtest tab level buttons)**
- [ ] Level 1: keys 1–4 and R do nothing; the HUD shows them as locked.
- [ ] Level 3: only **1** works. Level 5: **1–2**. Level 8: **1–3**. Level 12: **1–4**. Level 15: **R** also works.
- [ ] A locked key never spends MP or starts a cooldown.

**B. Each ability (level 15, arena, Thornwolf or dummies)**
- [ ] **1 Fang:** hits only the first target in line. The short advance never pushes you into or onto an enemy.
- [ ] **2 Crescent:** hits several dummies around you; no movement.
- [ ] **3 Blade Rush:**
  - closes the gap;
  - stops before walls and bodies (never passes through or climbs on them);
  - lands 3 hits;
  - can be cancelled by dodging only in the first 0.2 s.
- [ ] **4 Focus:** the buff icon shows for 8 s, and crits are visibly more frequent.
- [ ] **R Astral:**
  - a hit during the windup does not interrupt it;
  - you still take damage;
  - it hits the full box in front of you;
  - the camera is unchanged (deferred).

**C. MP and cooldown flow**
- [ ] Each cast spends the listed MP once. A cast with too little MP is refused with no cost ("needs N MP").
- [ ] Cooldowns show on the HUD, match the table, and survive death and respawn.
- [ ] MP refills faster out of combat (8 % per second) than in combat (3 % per second).
- [ ] Astral is castable at exactly 50 MP or more.

**D. Combos and defence**
- [ ] L1–L4 chain timing feels responsive. The combo resets after a pause.
- [ ] LH, LLH and LLLH heavy branches each trigger from the right point in the chain.
- [ ] Guard reduces damage and drains stamina. A timed parry staggers the wolf and allows a riposte.
- [ ] Dodge through a wolf lunge: invulnerability works and you are never launched upward.

**E. Movement and enemies (#86 area)**
- [ ] A moving or charging Thornwolf never lifts you, stands you on it, or lets you pass through it.
- [ ] Wolf pack (×3): no phasing through the crowd. Hits and enemy chasing stay sensible.
- [ ] Walls, slopes and ledges (production world teleport):
  - dodge and Blade Rush stop safely at walls;
  - they follow slopes;
  - they never carry you through geometry.
- [ ] Standing still while a wolf attacks: no jitter or rubber-banding.

**F. Deaths, resets and repeated fights**
- [ ] Die to enemies. After respawn, cooldowns are still running.
- [ ] Repeat a fight 5+ times: no growing lag, stuck states or leftover enemies after "Clear spawned enemies".
- [ ] Note any server correction (a visible snap-back) and what you were doing.

**G. Feel and performance**
- [ ] Input response of the attack, ability, dodge and guard keys (note any delay).
- [ ] Hit confirmation is readable even with placeholder visuals.
- [ ] Frame rate stays smooth with the pack of 3 wolves.

## 6. Checkpoint and script manifest

**Checkpoint:** EVN-CGA04-b01 **r8**, Studio **v350** (Team Create save), fingerprint **`c5f76440`**, **163 scripts**.
- Switches `EVN_DevGrounds` and `EVN_DevMemoryPersistence` saved **false**.
- Network simulation restored to 0; no test leftovers.
- Not published; no uploads; no live DataStore writes.
- Recovery checkpoints: r7 v343 / `f7c3ffd0` (current conditionally accepted baseline), r6 v340 / `88fcf068`, r5 v328 / `8ee8abe0`, **original r4 v319 / `90549568`**.

Hash: h31 over the raw source, as in earlier manifests.

| Script | Length | h31 | Change |
|---|---|---|---|
| ReplicatedStorage.Evernight.Combat.AbilityDefs | 17526 | `a5cec1bd` | Blade Rush `DevOnly` |
| StarterPlayer…Controllers.CombatHudProviders | 7828 | `0d3f3a96` | DevOnly ability shown Unavailable outside Studio |
| ServerScriptService.Evernight.Services.PlayerStateService | 60119 | `8a1ba260` | Push-out server guard (push-bound, wall-skip, wall-cross, body-pass, body-force); grant log |
| ServerStorage.Evernight.Tools.DevConsoleService | 20554 | `dc3771a9` | Swordsman.Ready, RefillMana, ResetCooldowns, SpawnPack |
| StarterPlayer…Controllers.DevConsoleClient | 15154 | `a1b08421` | Playtest tab |
| StarterPlayer…Controllers.MovementController | 22758 | `29456608` | Studio bridges Nudge / Spin / SetPushOut (test only) |
| ServerStorage.Evernight.Tests.PushGuardTests (new) | 16135 | `653a8c04` | PG-00..PG-12 |
| ReplicatedStorage.Evernight.Shared.Build (excluded from the fingerprint) | 19519 | `8861b0cb` | r8 |

Unchanged checks:
- `Services.AbilityService` 17017 / `3dbe9ff7` (already refuses `DevOnly` on non-Studio servers);
- `Services.CombatService` 41182 / `d7f1f4bf`;
- `Combat.CombatDefs` 19508 / `720f9dfd`;
- `Controllers.Sound` 891 / `da30287c`.
