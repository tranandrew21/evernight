# EVN-SWD-ABL-001: Swordsman Ability Design Specification (r2)

**Status:** **r2, director-accepted (2026-12-04) as the development implementation baseline**, with every numerical value treated as an initial PvE tuning value subject to later balancing. Approved requirements and deferred items are preserved as written. Implementation: CGA-04 Batch 1 (EVN-CGA04-b01 r4, `design/CGA04_BATCH1_SWORDSMAN_ABILITIES.md`, pending director review). Blade Rush stays blocked until #86 is resolved and BR-01–BR-13 pass. **#86 fix and BR-01–BR-13 (BR-09 not run, second client) implemented and tested in EVN-CGA04-b01 r6 (v340 / `88fcf068`, `design/CGA04_86_MOVEMENT_SAFETY_IMPLEMENTATION.md`, pending director review); Blade Rush **activated for development gameplay by the director (2026-12-04, review of PR #127)** and implemented in EVN-CGA04-b01 r7 / v343 / `f7c3ffd0` (`design/CGA04_BLADE_RUSH_ACTIVATION.md`), **conditionally accepted (2026-12-04) as the current Swordsman development baseline**; conditional development activation, multiplayer BR-09 pending.** History: r1 direction accepted for refinement; r2 applied the twelve Director Review r1 amendments.
> **Director decision 2026-12-04: universal Mana Points (MP) replace Resolve.** The resource rules in this r2 baseline are **superseded in direction** by the Universal Mana System. Its specification, EVN-MP-001 r1 (`design/UNIVERSAL_MANA_SYSTEM_SPEC_PROPOSAL.md`), was **approved by the director (2026-12-04, review of PR #125)** and is **implemented** in EVN-CGA04-b01 r5 (Studio v328, `8ee8abe0`; report `design/EVN_MP_001_IMPLEMENTATION.md`, pending director review). v319 / `90549568` (Resolve) is the original recovery checkpoint. Affected here: §3 cost rows, §3.1 Fang's posture-break Resolve, §5 Astral Resonance, §7 (whole), §8 U-MANA, §12 SWD-D7 / SWD-U1 / U-MANA. Damage, timings, cooldowns, geometry and unlocks are unchanged.

**Date:** 2026-12-04. **Author:** Main Development (Claude).
**Assignments:**
- "CGA-04 r3 — Director Decision and Design Reconciliation" (r1);
- "EVN-SWD-ABL-001 — Director Review r1" (this revision).

**Build context:** EVN-CGA04-b01 r3 / v312 / `8fe2b460` is conditionally accepted as the working Swordsman ability-system development checkpoint. It is not class completion, ability approval or production readiness. Recovery checkpoint v308 / `05f17ea0` is preserved.

**Contents:**
- §0 classification;
- §1 sources;
- §2 VFX;
- §3 abilities;
- §4 Blade Rush movement and collision (#86);
- §5 passives, branches, tree;
- §6 unlocks and level;
- §7 Resolve;
- §8 cooldowns, mana, Awakening;
- §9 Chapter 1;
- §10 Alpha scope;
- §11 implementation dependency report;
- §12 decision matrix;
- §13 r1 → r2 change log.

## 0. Classification

Every value and rule carries one tag. **Review amendment 12:** r1 tagged all new values [P]; r2 reclassifies every value the director's review touched (§13 lists each change).

| Tag | Meaning | Authority |
|---|---|---|
| **[A]** | **Approved requirement** from an earlier approved source (named) | Binding |
| **[DD]** | **Director design direction**: adopted in Director Review r1 (2026-12-04) as the design to refine. **Numbers tagged [DD] are initial PvE tuning baselines, subject to testing and later numerical balancing** | Direction for this specification only. **Not approval for implementation, not final values** |
| **[P]** | **New proposal** in r2 (written to satisfy a review amendment, or not yet reviewed) | None until reviewed |
| **[DA]** | **Development assumption or existing build fixture** (what the build does today, not approved design) | None |
| **[DEF]** | **Deferred** by the director | Not designed further now |
| **[U]** | **Unresolved**: needs a director decision | None |

No Studio gameplay may be implemented from this document until the director separately authorizes it (amendment 12).

## 1. Sources

| Source | What it gives the Swordsman | Status |
|---|---|---|
| Combat Design Bible Rev 2.1 (`docs/game-design-bible/COMBAT_DESIGN_BIBLE.md`) | **Ch03 basic chain:** L1–L4 0.45 / 0.42 / 0.50 / 0.75 s at 100 / 100 / 115 / 150 %; heavy 1.10 s at 220 %; LLLL 2.12 s, 465 %; branch finishers LH, LLH, LLLH.<br>**Ch04 timing and movement:** opening slash 0–140 / 140–240 / 240–450 ms; one buffered input (150 ms); early-windup and late-recovery defensive cancels; bounded collision-aware advances; no wall penetration, enemy traversal or ragdoll.<br>**Ch05 defence and posture:** block 75 %, arc 120°; parry 50–170 ms; **riposte window 0.8 s at 180 %**; posture light +5, finisher +12, heavy +20, guard-break +30, parry +25.<br>**Ch06 resources:** offensive stamina 0 (LOCKED); no resource farming; no restoration exploit on reconnect or loadout swap.<br>**Ch07:** Resolve 5, gained from completed chains, finishers and ripostes.<br>**Ch08 kit:** three branches; four signatures named; 4 actives, 4 passives, 1 ultimate; three ranks with modifiers; no global cooldown; unlocks 3 / 5 / 8 / 12, tree 10, ultimate 15; no cooldown resets; Astral Severance 75 s plus the full resource.<br>**Ch09:** damage formula, crit 5 % / 150 %, caps 75 % / 250 %; one hit per target per strike.<br>**Ch12:** presentation, accessibility, no global freeze.<br>**Ch13:** separate PvP profiles.<br>**Ch14:** Intent → Validate → Commit → Execute → Resolve → Replicate.<br>**Ch15:** Gate G2 "Swordsman reference experience" | **[A]** design; numbers are approved baselines |
| Director Review r1 of EVN-SWD-ABL-001 (2026-12-04) | Amendments 1–12 (§13) | **[DD]** |
| Game Design Bible §3–§8 | Awakening in Phase 7, never automatic. XP curve and level cap **not approved** | **[A]** / [U] |
| Game Balance Studio dataset (DRAFT v0.1.0) | WPN-001 base damage 20, 1.2 attacks/s; skill balancing "design pending"; development XP curve `floor(80 × level^1.55)` | DRAFT / [DA] |
| Build, read-only (CombatDefs, MovementController, CombatService) | **Combat:** melee volume 7.5 × 7 (sweep 11), 3 samples; cancel fractions 0.5; latency grace 0.15; Resolve +1 per finisher or riposte hit.<br>**Dodge:** probe radius 1.3, with a body probe that always obstructs.<br>**Attack advance:** server spherecast once at commit; the client then translates the character's position (CFrame) with no further probe | **[DA]** fixtures (§4 explains why the advance is unsafe for a dash) |
| Issue #86 (open) and C2-07b | Dodge-roll body collision fixed for stationary enemies. **Residual:** a charging enemy can lift a stopped player 0.36–5.44 studs about 0.4 s after a shortened roll. **Root cause isolated and fixed in r6 (pending review):** the enemy root was driven into the character capsule and physics ejected the player upward | Fix pending director review |
| CGA-04 r1 three-slot standard | Armour slots Helmet / Chest / Legs; bracers belong to Chest, boots to Legs | Conditionally accepted baseline |

## 2. VFX design direction (amendment 11)

**[DD]** The approved VFX direction below is binding on all Swordsman effects. **The itemized VFX decision set "D01–D09" is an archival gap:** the records cannot be located. This is not a design gap, and the approvals are not doubted. **No approval record is reconstructed or manufactured.** Only records that exist are cited.

| Record | Content | Status |
|---|---|---|
| **COM-D10-B** (Bible Ch12) | Progressive anime presentation; layered VFX; **localized hitstop, never a global freeze**; trails only in the intended swing windows; impacts and audio on confirmed hits; adjustable shake and flashes; other players' effects reduced when necessary. Colour cues: **gold = parry opportunity, crimson = unblockable, violet = persistent hazard**, backed by shape, sound and animation | **[A]** |
| **CMB-05 / VFX-02** | No attack, trail or VFX without an equipped, drawn, ready weapon. Cosmetic effects never hide gameplay-critical information | **[A]** first clause; second clause CONFIRM (DEC-03) |
| **VFX-D01 Option C "Progressive Cinematic Fantasy"** | Recognizable effects from level 1, rising in intensity with progression | Cited in EVN-STD-AI-001 §9; **CONFIRM (DEC-03)**, source not on `main` |
| **Issue #20 "Arcane Crescent"** | Approved style Option 1, moderate intensity. White core, cyan main trail, deep-blue tapered translucent edges. Its timings are provisional and follow server hit timing | **[A]** style |
| Bible Ch12, Mage | Friendly circles differ from hostile telegraphs in shape and outline | **[A]** |
| Bible Ch14 | Pooled VFX; relevance-filtered replication | **[A]** |
| R3 decision D-10 | Chapter 1 MQ12 VFX is separate design work | **[A]** scope |

**Archival gap AG-VFX-01: "VFX D01–D09" not found.** Searched:
- `main`;
- all 45 remote branches;
- all issues;
- the Obsidian vault, including the decision archive;
- the local project folder;
- the Command Center page.

Only VFX-D01 Option C is referenced. If the director supplies the original record (for example a chat or Command Center approval), it can be archived verbatim as the canonical VFX decision record. Until then nothing here depends on D02–D09.

**[DD] Swordsman VFX language** (from the records above):
- Arcane Crescent palette (white core, cyan, deep blue).
- Progressive escalation from Piercing Fang up to Astral Severance.
- **Gold, crimson and violet are never dominant hues**, because they are reserved cues.
- Astral Severance uses a white / cyan / deep-blue starfield.
- Impact layers play only on server-confirmed hits; trails only in authorized active windows.
- Other players see effects at reduced scale (fixture 0.5, [DA]).

## 3. Signature abilities and ultimate

**Common rules [A]:**
- zero offensive stamina;
- server validation (state, longsword drawn, unlock, range, cooldown, resource) before an atomic commit;
- damage only in authorized active windows, one hit per target per authorized strike;
- swept melee volumes;
- collision-aware movement, no wall penetration or enemy traversal;
- no global cooldown;
- hyperarmor prevents stagger, not damage.

**Common rules [DD]:**
- The ability coefficient is the formula's `skillMultiplier` (Ch09).
- Shared input buffer (one input, 150 ms).
- No ability grants invulnerability.
- Cost and cooldown are spent at commit.
- No casting while guarding, dodging, stunned, posture-broken, sheathed or mid-action.

**[U] SWD-U1:** a refund on an early-windup cancel. Recommendation: no refund (current build behaviour).

**Amendment 1:** the four signatures are **initial PvE tuning baselines, subject to testing and later numerical balancing [DD]**. The animation, VFX and SFX event lists are [P] requirements for EVN-ANIM-EVT-001 and the department handoffs.

### 3.1 Piercing Fang: fast single-target thrust, posture pressure [DD baseline]

| Field | Baseline |
|---|---|
| Damage model | 200 % physical ATK, single target |
| Range and hit geometry | Forward box 10 studs × 3 studs, melee height band; first valid target along the line only |
| Windup / active / recovery | 0.00–0.22 / 0.22–0.30 / 0.30–0.60 s |
| Cooldown | 8 s |
| Resolve | Costs 0. **+1** if this strike causes a posture break (§7). **Superseded (EVN-MP-001, director-approved and implemented in r5 v328):** 10 MP [DIR]; posture-break bonus deleted (MP-D10) |
| Posture | +25 |
| Movement | Advance 1.5 studs. Uses the shared resolver of §4.3, not the current advance path |
| Cancellation | Shared rules (early-windup defensive cancel; active committed; late-recovery cancel) |
| Hit confirmation | Server line volume sampled at active start and end; impact VFX only on a confirmed hit |
| PvE balance | About 25 % ATK/s at its cooldown; posture-break tool (posture threshold 100, [DA]) |
| Events [P] | Markers `Windup_End`, `Active_Start`, `Active_End`, `Recovery_End`, `Trail_On` / `Trail_Off`, `Swing`. VFX `.Cast` (thrust streak) and `.Impact`. SFX `Ability.Cast`, `Ability.Impact` |

### 3.2 Crescent Edge: sweeping close-range area attack [DD baseline]

| Field | Baseline |
|---|---|
| Damage model | 160 % physical ATK per target, up to 8 targets |
| Range and hit geometry | 240° frontal arc, radius 9 studs, melee height band |
| Windup / active / recovery | 0.00–0.30 / 0.30–0.45 / 0.45–0.85 s |
| Cooldown | 10 s |
| Resolve | Costs 0; generates none. **Superseded (EVN-MP-001, director-approved and implemented in r5 v328):** 15 MP [DIR] |
| Posture | +12 per target |
| Movement | None |
| Cancellation | Shared rules |
| Hit confirmation | Arc volume sampled 3 times; one hit per target |
| PvE balance | Pack tool; weaker than Piercing Fang per second against one target |
| Events [P] | Markers as §3.1 (`Active_Start` 0.30, `Active_End` 0.45). VFX `.Cast` (wide Arcane Crescent arc, the #20 hit-2 shape scaled up) and `.Impact` per target. SFX `Ability.Cast`, `Ability.Impact` |

### 3.3 Blade Rush: forward multi-hit assault [DD baseline; movement in §4]

| Field | Baseline |
|---|---|
| Damage model | 3 strikes × 70 % physical ATK = 210 %; each strike is a separate authorized strike |
| Range and hit geometry | Dash up to 10 studs (§4), then three strikes with the standard melee volume **from the server-validated end position**. The dash deals no damage |
| Phases | Windup 0.00–0.20; dash 0.20–0.50; strikes 0.50–0.56, 0.65–0.71, 0.80–0.86; recovery 0.86–1.20 s |
| Cooldown | 14 s |
| Resolve | Costs 0; generates none. **Superseded (EVN-MP-001, director-approved and implemented in r5 v328):** 20 MP [DIR]; Blade Rush activated 2026-12-04 (director, r7) |
| Posture | +6 per strike |
| Movement | **§4: a dedicated server-planned, collision-resolved dash. Not the existing attack advance** |
| Cancellation | Defensive cancel in the windup only. Dash and strikes committed; late-recovery cancel. Death or stun ends the action at once |
| Hit confirmation | Each strike sweeps independently from the server position |
| PvE balance | Gap closer and burst |
| Events [P] | Markers `Dash_Start` 0.20, `Dash_End` 0.50, three `Active_Start` / `Active_End` pairs, `Recovery_End` 1.20, `Swing` ×3. VFX `.Dash` (after-image streak), `.Strike` ×3, `.Impact`. SFX `Ability.Cast`, `Combat.Swing` ×3, `Ability.Impact` |

### 3.4 Swordmaster's Focus: temporary precision buff [DD baseline]

| Field | Baseline |
|---|---|
| Effect | For 8 s: +15 percentage points crit chance (75 % cap [A]) and +20 % posture damage from basic and heavy attacks. **No shared defence timing changes** |
| Activation | 0.40 s, non-damaging; a stagger before 0.25 s interrupts it |
| Cooldown | 20 s from activation |
| Resolve | Costs 2 (needs 2 or more). **Superseded (EVN-MP-001, director-approved and implemented in r5 v328):** 25 MP [DIR] |
| Movement | None |
| Ends | Expiry, death, class change, disconnect. Does not stack |
| Hit confirmation | Not applicable. It is a server status shown in the HUD status row (needs the status scheduler, §11) |
| PvE balance | About +7.5 % expected damage at base crit; faster posture breaks |
| Events [P] | Marker `Activate` 0.25. VFX `.Aura` (thin cyan edge glow on the blade only, never full-body). SFX `Ability.Cast` and an expiry cue |

### 3.5 Astral Severance: cinematic finishing strike (ultimate)

| Field | Value | Tag |
|---|---|---|
| Cost / cooldown | All 5 Resolve; 75 s. **Superseded (EVN-MP-001, director-approved and implemented in r5 v328):** 50 MP [DIR], castable at 50 MP (MP-D8), no full-resource requirement [DIR]; 75 s unchanged | **[A]** (preserved, amendment 2); cost to be amended in Bible Ch08 |
| Combat identity | Cinematic finishing strike; execute window after a posture break | **[DD]** |
| Damage model | 400 % physical ATK per target hit; +50 % against posture-broken targets | **[DD]** baseline |
| Hit geometry | Forward box 14 studs × 8 studs, melee height band | **[DD]** baseline |
| Windup / active / recovery | 0.00–0.90 / 0.90–1.05 / 1.05–1.80 s | [P] (carried from r1; not covered by amendment 2) |
| Hyperarmor | 0.00–1.05 s: no stagger; damage still taken; **no invulnerability** | [P] within [A] |
| Cancellation | Defensive cancel in the first 0.30 s; committed afterwards; death or stun ends it | [P] |
| Movement | Advance 1.0 stud through the §4.3 resolver | [P] |
| Posture | +40 | [P] |
| Unlock | Level 15; Studio-only showcase in §9 | **[A]** / [DD] |
| Events | Markers `Windup_End`, `Active_Start`, `Active_End`, `Recovery_End`, `Trail_On` / `Trail_Off`, `Camera_Start` / `Camera_End`. VFX `.Gather` (starfield along the blade), `.Slash` (white-cyan severing line), `.Impact`. SFX `Ability.Cast`, `Ability.Impact` | [P] |

**Camera treatment (amendment 2, revised) [P] within [DD]:**

| Rule | Proposal |
|---|---|
| Never freezes gameplay | **[DD]** No global freeze, slow-motion or pause. Server simulation, enemies, other players, timers and inputs all keep running. Hitstop stays local to the caster's strike (fixture 0.09 s max, [DA]) |
| Brief | Total camera treatment **≤ 0.6 s**, inside the windup (0.30–0.90 s), released by the active frame so the player sees the strike resolve in their normal view |
| Non-locking | The camera is an eased offset and FOV change layered on the player's camera. It never takes input control. Movement input stays readable (the ability is committed anyway). Any camera input cancels the treatment immediately |
| Optional | New System Menu setting **"Ultimate camera: Full / Reduced / Off"**. Full is the ≤ 0.6 s push-in. Reduced is a FOV pulse ≤ 5° with no position change. Off has no camera change. **[U] SWD-U6:** the default (recommended Full) |
| Accessibility | "Reduced motion" (and existing shake / flash settings, COM-D10-B) forces Reduced or Off. Never full-screen flashes. Effect brightness capped |
| Caster only | Other players never have their camera moved. They see world-space effects only, at reduced scale |
| Readability | Enemy telegraphs and HUD threat cues stay visible during the treatment. No letterbox in the Alpha |

**Balance check [DD baselines]:**
- LLLL gives about 219 % ATK/s.
- At their cooldowns the abilities add about 25 (Fang) + 16 (Crescent, single target) + 15 (Rush) + 5 (Astral) ≈ 61 % ATK/s, plus about 7.5 % from Focus.
- That is about a quarter of single-target output, so the class stays chain-driven.
- These are ratios. Absolute damage needs the unapproved ATK conversion.

**PvP [DEF]:** separate PvP coefficients are required (Ch13 [A]). Not in Alpha scope.

## 4. Blade Rush movement and collision (amendment 10, issue #86)

### 4.1 Unsafe assumptions in the current build (not to be reused)

Read-only inspection of v312 (no edits):

| # | Current behaviour | Why unsafe for a 10-stud dash |
|---|---|---|
| U-A | `CombatService.allowedAdvance`: one spherecast (radius 1.1) along the facing **at commit time**, 1.2 clearance | Ignores anything that moves into the path after commit (charging enemies, #86 pattern). Excludes **all player characters**, so a dash could pass through or into other players |
| U-B | `CombatController.applyAdvance`: the client adds `look × step` to the character's position (CFrame) each Heartbeat, with **no per-frame probe** | Teleport-style translation. It can push the capsule into a moving body or geometry and leave physics to resolve the overlap. That overlap resolution is the suspected mechanism of the #86 lift |
| U-C | Flat horizontal translation (look × (1, 0, 1)) | On slopes it embeds into rising ground or floats off falling ground. At ledges it continues into the air |
| U-D | No destination occupancy check | The end point can be inside geometry or bodies |
| U-E | Server strike origin is the replicated character position (root), with no movement bounds tied to the authorized dash | A client that over-moves could strike from an unauthorized position |

The 0.65–1.25-stud basic advances are small enough that these assumptions have not shown visible defects. Blade Rush is eight to fifteen times longer, so it must not use this path.

### 4.2 Requirements [DD from amendment 10; details P]

| Case | Required behaviour |
|---|---|
| Stationary enemies | Stop before the body, never on, over or through it. No climbing, vaulting or launch |
| **Moving and charging enemies** | Any body that enters the path during the dash ends it early, before contact. **No vertical displacement of the player at any time during or after the action** (C2-07b-style rise limit) |
| Walls | Stop at the wall minus clearance. No penetration, including thin walls and oblique hits |
| Slopes and steps | Follow the ground. Never embed or float. Stop at slopes steeper than the walkable limit, step-ups above the step limit, and ledges |
| Blocked destination | Never end inside geometry or a body. Shorten to the last free point. If almost no travel is possible, the strikes happen in place |
| Server / client reconciliation | The server plans and bounds the path. The client renders it. The server validates the client's position each frame of the dash, corrects violations, and resolves strikes from server-valid positions only |

### 4.3 Proposed design [P]

**1. Server path plan (at commit).**
- **Direction:** the facing, or the locked target's direction (lock-on never extends reach [A]).
- **Samples:** every 1 stud up to 10 studs. At each sample:
  - a downward ground ray finds the floor;
  - reject a rise above the step limit, a drop above the ledge limit, or ground steeper than the walkable slope;
  - a capsule sweep from the previous sample at three heights (knee, waist, chest) covers world geometry (CanCollide), **all enemy bodies and all other player characters**. In PvE every body obstructs.
- **Path end:** the first rejection or obstruction, minus clearance.
- **Destination check:** a capsule occupancy test at the destination (the existing `PlayerStateService` precise-geometry probe pattern). If it fails, step back sample by sample to a free point.
- **Planned distance under 1 stud:** no dash. The strikes play in place; cost and cooldown are spent per SWD-U1.
- **Result:** an authorized polyline with ground heights, stored server-side on the action record.

**2. Client execution (smooth, still safe).**
- The owning client moves along the **authorized polyline only**, at the planned speed. It never moves straight along the facing.
- Each frame it runs a swept capsule probe for the next step plus clearance against bodies and world, like the #86 dodge body probe. **Any hit is a dead stop:** no slide along bodies, no step onto them.
- Ground height comes from the polyline. Vertical velocity is held at zero during the dash.
- Climbing, jumping and freefall-to-launch Humanoid state transitions are disabled from dash start until 0.5 s after the strikes end. Ordinary falling stays enabled after the action, so ledges behave naturally.

**3. Enemy-side separation (addresses the #86 residual pattern).** This is a hypothesis to verify, not a root cause.
- While a player is in a committed movement action, and for 0.5 s after, enemy approach (EnemyService) stops at a minimum separation from that player's capsule rather than driving into it.
- Enemy bodies never push or lift players: no physical contact resolution as a movement source.
- The #86 investigation must confirm or replace this before Blade Rush is built (§11, dependency D-1).
- **As implemented (r6, pending review):** confirmed and widened. Enemy–character physical collision is removed entirely; the separation hold is always on (not only during movement actions); the owning client moves its character horizontally out of a replicated enemy body, never up. See `design/CGA04_86_MOVEMENT_SAFETY_IMPLEMENTATION.md`.

**4. Server reconciliation.**
- The server tracks the replicated root along the dash against the polyline. Tolerance per frame is lateral ≤ 1.0 stud, ahead of plan ≤ planned speed × latency grace (0.15 s, [DA]), and **vertical ≤ 0.5 stud**.
- **On violation:** the server snaps the character to the last valid polyline point and ends the dash. The strikes originate from that point.
- **Strike origin:** each strike's volume originates from the **server-validated position** (the clamped polyline point). It never comes from an unvalidated client claim.
- **Movement anti-cheat** (`PlayerStateService`) allows extra distance only inside the authorized dash window and only along the polyline.
- **Respawn, death or stun mid-dash:** the action and polyline are discarded and no strikes resolve.

**5. Multiplayer.**
- Other players obstruct. Nobody is pushed.
- Observers see the replicated movement plus the after-image VFX at reduced scale.
- Two-client validation is deferred with CGA-10 (director, 2026-12-02).

### 4.4 Acceptance tests (proposed, for the implementation batch)

| Test | Pass condition |
|---|---|
| BR-01 stationary enemy ahead | Ends ≥ clearance before the body; rise ≤ 0.1 stud |
| BR-02 charging enemy into the path (C2-07b pattern, 20 runs) | Dash ends early; **maximum rise ≤ 0.5 stud for 1.5 s after**; never on the enemy |
| BR-03 enemy crossing laterally mid-dash | Dead stop before contact |
| BR-04 wall head-on, 30°, 60° | No penetration; ends at clearance |
| BR-05 thin wall (0.2 stud) | No penetration |
| BR-06 slope up / down within the walkable limit | Follows the ground ±0.2 stud |
| BR-07 slope above the limit, step above the limit, ledge | Stops at the boundary; no launch, no fall off a ledge mid-dash |
| BR-08 destination inside a pillar | Ends at the last free sample |
| BR-09 another player in the path | Stops before them; neither is moved |
| BR-10 simulated 150 ms latency | Strikes resolve from server-valid positions; no correction loop |
| BR-11 client over-moves (test hook) | Server snaps back and the strike origin is clamped |
| BR-12 no damage during the dash; one hit per target per strike | Holds |
| BR-13 respawn or stun mid-dash | Action discarded; no strikes; cooldown kept |

## 5. Passives, branches and skill tree

**[A]:** three branches; four selectable passives; three ranks per ordinary skill with alternate modifiers; tree at level 10; three presets; respec with currency after a beginner allowance.

**[DD] branch allocation and future tree structure** (amendment 5):

| Branch | Actives / advanced techniques | Passives |
|---|---|---|
| **Blade Mastery** (chain and sweep) | Crescent Edge, Blade Rush, advanced slot BM-A3 | Honed Edge; Relentless Chain |
| **Duelist** (single target, posture, riposte) | Piercing Fang, advanced slots DU-A2, DU-A3 | Duelist's Poise; Riposte Instinct |
| **Spellblade** (astral attunement) | Swordmaster's Focus, advanced slots SB-A2, SB-A3 | Arcane Temper; Astral Resonance |

**[DEF]** (amendment 5):
- the skill-point economy;
- advanced nodes (the five unnamed advanced slots);
- rank values and modifiers;
- respec pricing and the beginner allowance.

r1's example ranks and modifiers are withdrawn and should not be read as baselines.

**[DD] six-passive pool, post-Alpha design** (amendment 3). The effect values are baselines for later testing.

| Passive | Branch | Effect | Guardrail |
|---|---|---|---|
| Honed Edge | Blade Mastery | +10 % damage on chain finishers (L4, LLLH) | |
| Relentless Chain | Blade Mastery | A completed LLLL reduces Crescent Edge and Blade Rush remaining cooldowns by 1 s | Counts toward the 30 % CDR cap [A] |
| Duelist's Poise | Duelist | +15 % posture damage against the locked target | Lock-on never extends reach [A] |
| **Riposte Instinct (revised)** | Duelist | **[P] +15 % damage on riposte hits** (multiplies the approved 180 %, giving 207 %) | **The approved shared riposte window (0.8 s) and parry window (50–170 ms) are unchanged** [A] |
| Arcane Temper | Spellblade | Piercing Fang and Crescent Edge add a neutral-arcane magical component equal to 20 % of their physical coefficient | Neutral arcane is not an element [A] |
| Astral Resonance | Spellblade | +5 percentage points crit chance while at 5 / 5 Resolve. **Deferred: Resolve retired (EVN-MP-001 MP-D12, director-deferred)** | 75 % cap [A] |

## 6. Unlocks, slots and level

| Item | Tag | Rule |
|---|---|---|
| Unlock gates: slot 1 at 3, slots 5 / 8 / 12, tree 10, ultimate 15 | **[A]** | Preserved. Never bypassed in live play (amendments 4 and 9) |
| Class level | **[DD]** | **Character level is class level for the Christmas Alpha** (one class per character, acquired once in MQ03). Revisit with Awakening or specialization [DEF] |
| Learn order | **[DD]** | Piercing Fang at 3, Crescent Edge at 5, Blade Rush at 8, Swordmaster's Focus at 12 |
| Slot assignment | [A] + [DD] | Safe swaps out of combat [A]. Any learned ability can go in any unlocked slot; the default follows the learn order. Astral Severance is fixed to R |
| Presets | [A] | Three free presets (post-Alpha UI) |

## 7. Resolve generation, reset and persistence (amendment 6)

> **Superseded in direction (director, 2026-12-04).** Resolve is replaced by universal MP. The MP replacement rules (commit, no refund, regeneration, resets, exploit prevention) are in EVN-MP-001 r1 §4–§5 and §9, **pending director review**. This section describes the v319 build until MP is implemented.

**[A]:**
- Resolve maximum 5, gained from completed chains, finishers and ripostes.
- No farming via empty swings, invulnerable targets or repeated targets in one strike.
- No restoration exploit on reconnect or loadout swap.

**[DD] generation:**

| Qualifying strike | Resolve |
|---|---|
| Completed-chain finisher (L4) that **validly hits** a damageable target | +1 |
| Heavy-branch finisher (LH, LLH, LLLH) that validly hits | +1 |
| Riposte hit on the bound riposte target | +1 |
| Piercing Fang strike that causes a posture break | +1 |
| Anything else: L1–L3, heavies outside a branch, Crescent Edge, Blade Rush, Focus, Astral Severance | 0 |

**[DD] guards:**
- **Cap +1 per qualifying strike**, whatever the number of targets or overlapping sources (this also resolves r1's SWD-U4).
- **No Resolve for:**
  - misses;
  - invulnerable, dead, despawning or non-damageable targets (except the training-dummy rule below);
  - blocked-to-zero or immune hits;
  - **duplicate contacts**, meaning a second contact of the same strike token, a second target of the same strike, or a re-sent client claim.
- **The server alone grants Resolve.** A grant is keyed by the strike token, so it is idempotent. The client never reports Resolve.
- **No automatic out-of-combat decay.** r1's decay is removed. Resolve stays at its value out of combat.

**[P] safe reset and persistence rules:**

| Event | Resolve | Reason |
|---|---|---|
| Respawn after death | **Reset to 0** | Death ends the build-up. Respawn can never raise Resolve |
| Leave the server, reconnect or teleport between servers | **Reset to 0 (not saved)** | Resolve is session combat state. Starting at 0 can never restore a spent or lost value, so reconnecting cannot be exploited |
| Character switch, class grant | Reset to 0 | One character's Resolve never carries to another |
| Loadout or slot change, preset swap, equipment swap | **Unchanged** | Swaps neither restore nor remove Resolve (Ch06 [A]). Swapping a non-longsword main hand blocks ability use, not Resolve |
| Out-of-combat time | Unchanged | No decay |
| Astral Severance commit | Spent to 0 atomically at commit; **no refund** after commit, even on a cancel or death (SWD-U1) | Ch14 atomic commit |
| Focus commit | −2 atomically at commit | Same |
| Training dummies | Grant Resolve only in the Chapter 1 training grounds and the Development Grounds | Teaching value; dummies elsewhere grant nothing |
| Range and authority | Clamped 0–5; server-owned attribute; replication is read-only for clients | |

## 8. Cooldowns, mana and Awakening (amendments 7 and 8)

**[DD]:**
- Cooldowns are stored **per character**.
- They are **never reset** by respawn, reconnect, loadout or slot changes, preset swaps or equipment swaps.
- **Swordsman abilities have no mana cost** (resolves r1's U-MANA). **Superseded by director decision 2026-12-04:** abilities cost MP (EVN-MP-001; director-approved values Fang 10, Crescent 15, Blade Rush 20, Focus 25, Astral 50; implemented in EVN-CGA04-b01 r5).

**[P] persistence model:**
- **Key:** each cooldown is keyed by character id plus ability id. It is not keyed by slot, so moving an ability between slots keeps it.
- **Storage:** the end time is stored as UTC epoch seconds (`os.time`, rounded up) in the character profile. Save triggers: on commit, on leave, and with the normal profile save.
- **On load:** remaining = end − now. Expired entries are dropped. Server clock differences can only round **up** by one second, never shorten a cooldown.
- **In-session:** the existing in-memory end times (`AbilityCooldowns` attribute) remain the runtime source. They are rebuilt from the profile on character load.
- **Character switch:** the other character's cooldowns are untouched and still run in real time.
- **Live persistence is not activated** (CGA-10). Until then, reconnect survival holds only within the in-memory and Studio profile modes. Implementation needs a profile schema field and migration (§11 D-6).

**[DEF] Awakening and advanced specialization (amendment 8).** No Swordsman Awakening work. Specializations attach later as tree extensions behind their own design gate. The HUD keeps the neutral Awakening crest [A].

## 9. Chapter 1 sequencing and starter equipment (amendment 9)

| Step | Rule | Tag |
|---|---|---|
| MQ03 The Hunter's Oath | Grants the **selected class only** (existing one-time server class grant). No items | **[DD]** |
| MQ04 A Hunter's First Weapon | Grants the selected class's **complete starter equipment package**. For the Swordsman under the three-slot standard: **WPN-001 plus ARM-001 Helmet, Chest and Legs** | **[DD]** |
| MQ05 The Weight of a Weapon | Teaches **basic combat, combos, guarding and dodging**. No abilities | **[DD]** |
| First active ability | Introduced **when the character reaches level 3**, through the normal unlock gate, never bypassed | **[DD]** |
| Astral Severance | Stays at level 15 | **[DD]** |
| Generic starter weapon | **Preserved.** MQ04 does not remove or replace it unless a later approved rule says so | **[DD]** |
| Grants | **Idempotent and per character** | **[DD]** |

**[P] grant mechanics:**
- MQ04 issues one inventory transaction per character with a stable id (`CH01-MQ04:<characterId>:starter`). A replay, a reconnect or a duplicate completion grants nothing twice.
- A full inventory blocks completion with a message rather than dropping items.
- WPN-001 is equipped as part of the objective; armour equipping is optional.
- **Prerequisite:** MQ04 cannot start before the MQ03 class grant, because WPN-001 requires the Swordsman class (conflict C1, resolved by quest order).

**[P] level-3 introduction:**
- No dedicated quest. On reaching level 3, a one-time System prompt points to slot 1 and the HUD shows Piercing Fang as Available.
- The prompt is idempotent per character.

**[U] SWD-U7:** if approved Chapter 1 quest XP never reaches level 3 (314 cumulative XP on the unapproved development curve), no ability appears in Chapter 1. Approved quest XP values decide this.

**[P] Studio-only Astral Severance showcase:**
- A Development Grounds tool for testing grants a **showcase loadout**: the ultimate, a full Resolve fill and cooldown resets. It exists only when `RunService:IsStudio()` **and** `EVN_DevGrounds` are true.
- It never touches profile data (in-memory only), is refused on any live server, and is logged.
- It extends the existing r3 dev loadout and Studio-only fixtures. It is not a live unlock path.

**Conflict status:**

| Id | r1 conflict | r2 status |
|---|---|---|
| C1 | MQ04 before the MQ03 class grant | **Resolved [DD]:** quest prerequisite |
| C2 | Generic starter weapon at MQ04 | **Resolved [DD]:** preserved |
| C3 | Abilities unlock at level 3, after MQ05 | **Resolved [DD]:** MQ05 basic only, ability at level 3; residual SWD-U7 |
| C4 | Ultimate at 15, beyond Chapter 1 | **Resolved [DD]:** kept at 15; Studio-only showcase |
| C5 | Armour in MQ04 or later | **Resolved [DD]:** complete package in MQ04 |
| C6 | Ranger and Mage packages missing | Open: CGA-05 dependency (§11 D-9) |
| C7 | Development Grounds test character gets the class without the quest | Kept: Studio only [DA] |

## 10. Christmas Alpha scope

| Christmas Alpha essentials (Gate G2 "Swordsman reference experience") | Later progression | Deferred by the director [DEF] |
|---|---|---|
| Four signatures at rank 1 on the [DD] baselines, tuned by PvE testing | Ranks 2–3 and modifiers | Skill-point economy, respec pricing |
| Astral Severance at level 15 with the optional camera; Studio-only showcase for testing | Passive pool (six) and passive slots | Advanced nodes (five slots) |
| Resolve generation, guards and reset rules (§7) | Skill tree (level 10) and presets UI | Awakening, advanced specialization |
| Unlock gates 3 / 5 / 8 / 12 / 15, learn order, slot swaps | CDR sources (30 % cap) | PvP coefficients |
| Per-character cooldowns that survive respawn, reconnect and swaps | | |
| Blade Rush collision design (§4), with #86 resolved first | | |
| Chapter 1: MQ03 class, MQ04 package, MQ05 basics, level-3 introduction, idempotent grants | | |
| Production animation, VFX and SFX (placeholders until delivered) | | |
| PvE balance pass against Chapter 1 enemies | | |

## 11. Implementation dependency report

Each item lists what must exist before that part can be built. **Batch 1 status (2026-12-04, pending review):** D-2 (except Rush multi-strike), D-3, D-4 (scheduler; HUD row as data provider only), D-5 and D-6 (Studio dev / test only) implemented; D-1, D-7–D-13 open.

| Id | Dependency | Blocks | Owner | State |
|---|---|---|---|---|
| **D-0** | **Director implementation authorization** for EVN-SWD-ABL-001 (or parts of it) and a lock entry | Everything | Director | **Given 2026-12-04** (CGA-04 Batch 1; Blade Rush excluded) |
| **D-1** | **#86 residual root cause** (C2-07b) fixed or explicitly waived; shared movement resolver (§4.3) | Blade Rush; also Piercing Fang and Astral advances through the new resolver | Main Development; director | **Implemented in r6 (v340 / `88fcf068`), pending director review**; Blade Rush **activation approved by the director (2026-12-04)**, implemented in r7 (v343 / `f7c3ffd0`); #86 closure pending |
| D-2 | Hit geometries: line box (Fang), arc (Crescent), box sized per action (Astral); multi-strike actions (Rush) | All signatures | Main Development | Not started; r3 has the swept-strike pipeline |
| D-3 | Hyperarmor window and the posture-broken damage bonus | Astral Severance | Main Development | Not started |
| D-4 | Central status scheduler (Ch14) and HUD status row | Swordmaster's Focus | Main Development; UI (on hold) | Not started |
| D-5 | Resolve hooks: Fang posture-break grant, strike-token idempotency, reset events (§7) | Resolve rules | Main Development | Partial: finisher and riposte +1 exist [DA] |
| D-6 | Profile schema field and migration for per-character cooldowns (§8) | Reconnect survival | Main Development; CGA-10 for live | Not started; live persistence not activated |
| D-7 | System Menu setting "Ultimate camera" plus reduced-motion wiring | Astral camera | UI Development (UI on hold) | Needs a UI hold exception or a later UI batch |
| D-8 | Animation marker names in EVN-ANIM-EVT-001; AN-SWD ability animations | Production presentation | Animation Production | Not authorized |
| D-9 | Ranger and Mage starter packages (CGA-05) | Three-class MQ03 / MQ04 | Asset Production; Main Development | Not started (C6) |
| D-10 | Chapter 1 quest framework (CGA-09 #57), MQ03 contract, approved quest XP (SWD-U7) | Chapter 1 integration | Director; Main Development | Not authorized |
| D-11 | Production VFX (VFX direction §2) and audio (CGA-04 r2 framework) | Production presentation | VFX / Audio | Placeholders only |
| D-12 | PvE balance pass (Thornwolf, Mossling values; Mossling null) | Tuning baselines | Design / Balance | Mossling values open |
| D-13 | Independent verification of the ability system | Production readiness | Independent Audit | Not done |

**Proposed implementation order** (once authorized):
1. D-2 and D-5 with Piercing Fang and Crescent Edge (no long movement);
2. D-4 Focus;
3. D-3 Astral Severance with the Studio showcase;
4. D-1, then Blade Rush;
5. D-6 cooldown persistence;
6. Chapter 1 under CGA-09.

## 12. Decision matrix

| Id | Topic | r2 status | Remaining decision |
|---|---|---|---|
| SWD-D1 | Four signatures (§3.1–§3.4) | **[DD]** initial PvE tuning baselines | Implementation authorization; tuning after testing |
| SWD-D2 | Astral Severance (§3.5) | Identity, damage, geometry **[DD]**; cost and cooldown **[A]**; timings, hyperarmor, posture **[P]**; camera **[P]** (revised) | Approve the camera rules, timings and SWD-U6 |
| SWD-D3 | Six-passive pool (§5) | **[DD]** post-Alpha; Riposte Instinct revised to +15 % riposte damage **[P]** | Approve the revised Riposte Instinct |
| SWD-D4 | Class level = character level | **[DD]** for the Alpha | None for the Alpha |
| SWD-D5 | Learn order, slots (§6) | **[DD]** | None |
| SWD-D6 | Branches and tree structure (§5) | **[DD]**; economy, advanced nodes and respec **[DEF]** | Later |
| SWD-D7 | Resolve (§7) | **Superseded (director, 2026-12-04):** universal MP | Decided through EVN-MP-001 (MP-D0–D13) |
| SWD-D8 | Per-character cooldowns (§8) | **[DD]**; persistence model **[P]** | Approve the model |
| SWD-D9 | Awakening and specialization | **[DEF]** | None now |
| SWD-D10 | Chapter 1 and starter package (§9) | **[DD]**; grant mechanics, level-3 prompt and showcase **[P]** | Approve the §9 proposals; SWD-U7 |
| SWD-D11 | Blade Rush collision design (§4) | Requirements **[DD]**; design and tests **[P]** | Approve the design; decide D-1 (#86 fix or waiver). **Activation approved 2026-12-04** (conditional development activation, unpublished builds only; multiplayer BR-09 pending). **Decided 2026-12-04:** always-on enemy separation, server-validated horizontal push-out (server check in r8) and the 0.3 s RTT cap (provisional network margin) accepted; #86 open pending multiplayer and independent QA  **r8 v350 / `c5f76440` approved 2026-12-04 as the functional Swordsman development baseline.** |
| SWD-U1 | Refund on an early cancel | **Closed by director (2026-12-04):** no refund after a valid commit | None |
| SWD-U2 | Riposte Instinct timing | **Closed by [DD]:** window unchanged | None |
| SWD-U3 | Skill-point economy and respec | **[DEF]** | Later |
| SWD-U4 | Overlapping generation cap | **Closed by [DD]:** +1 per strike | None |
| SWD-U5 | Out-of-combat decay | **Closed by [DD]:** removed | None |
| SWD-U6 | Default ultimate camera mode | [U] | Recommended: Full, with reduced motion forcing Reduced or Off |
| SWD-U7 | Chapter 1 XP reaching level 3 | [U] | Approved quest XP values |
| U-MANA | Swordsman mana | **Reversed by director (2026-12-04):** abilities cost MP | Values approved in EVN-MP-001 (director review of PR #125); implemented in r5 |
| AG-VFX-01 | VFX D01–D09 records | Archival gap; no record manufactured | Optional: the director supplies the original for archiving |
| VFX-R2 | VFX-D01-C and VFX-02 second clause (DEC-03) | CONFIRM | Director confirmation |

## 13. r1 → r2 change log and reclassification (amendment 12)

| Amendment | r1 | r2 |
|---|---|---|
| 1 | Signatures [P] | **[DD] initial PvE tuning baselines**; event lists stay [P] |
| 2 | Astral damage, geometry, identity [P]; caster camera up to 1.0 s | Identity, damage, geometry **[DD]**. Cost and cooldown **[A]** (preserved). Camera **≤ 0.6 s, optional (Full / Reduced / Off), accessibility-bound, never locks input, never freezes gameplay [P]**. Timings, hyperarmor, posture stay [P] |
| 3 | Passive pool [P]; Riposte Instinct +0.2 s window | Pool **[DD] post-Alpha**; Riposte Instinct **+15 % riposte damage [P]**, shared windows unchanged |
| 4 | Class level = character level [P] | **[DD]** for the Alpha; gates [A] preserved |
| 5 | Learn order, branches, tree [P] with example ranks | Learn order, branches, tree structure **[DD]**; economy, advanced nodes, respec, rank values **[DEF]**; example ranks withdrawn |
| 6 | Resolve rules [P] incl. decay | Generation, +1 cap, exclusions **[DD]**; **decay removed**; reset and persistence table **[P]** |
| 7 | Per-character cooldowns [P]; U-MANA open | **[DD]**; no mana **[DD]**; persistence model **[P]** |
| 8 | Awakening deferred [P] | **[DEF]** |
| 9 | Grant sequence [P]; C1–C7 open | MQ03 / MQ04 / MQ05, level-3 introduction, Astral at 15, starter weapon kept, idempotent grants **[DD]**; C1–C5 resolved; showcase **[P]** |
| 10 | Blade Rush "stops 1.2 studs short (shared spherecast rule)" | That rule is withdrawn as unsafe (§4.1). **§4 dedicated design [P]** against **[DD]** requirements; #86 is dependency D-1 |
| 11 | VFX-R1 "supply the source" | **Archival gap AG-VFX-01**; approved direction preserved [DD]; no record manufactured |
| 12 | All new values [P] | Reclassified as above |
