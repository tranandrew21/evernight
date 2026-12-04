# EVN-MP-001: Universal Mana System Specification (r1, proposal)

**Status:** **r1 director-reviewed (2026-12-04, review of PR #125): MP-D0 to MP-D13 decided and implementation authorized.** Implemented as EVN-CGA04-b01 r5 (Studio v328, `8ee8abe0`); report `design/EVN_MP_001_IMPLEMENTATION.md` (pending director review).
> **Director decisions (summary).** MP-D0 migration M0–M8 with regression and rollback checkpoints. MP-D1 **3 % / 8 %** (supersedes 1 % / 5 %); no regeneration while dead. MP-D2 Resolve, Fortitude, Momentum, Arcane Energy, Focus and Grace retired as spend resources; names reserved for non-gating flavour; Ranger and Mage values need class-design approval. MP-D3 no MP from hits, posture breaks, finishers or ripostes (strike-token hit deduplication kept). MP-D4 / D5 full MP on genuine death and server transfer; no player-initiated relog, respawn or character-switch refill; same-server snapshot with bounded elapsed regeneration. MP-D6 potion 25 % instantly, 45 s per character, fixture only. MP-D7 flat base MP. MP-D8 Astral castable at 50 MP or more. MP-D9 no suppression, no post-spend delay. MP-D10 Fang posture-break bonus deleted. MP-D11 equipment keys without values. MP-D12 Astral Resonance deferred. MP-D13 HUD data-provider migration only. Swordsman: MaxMP 100; Fang 10, Crescent 15, Blade Rush 20 (data only), Focus 25, Astral 50. The proposal text below is kept as written; where it differs, these decisions govern.

Original r1 status: submitted for director review; the resource-system *direction* was a director decision (2026-12-04) and every number was a proposal.
**Date:** 2026-12-04. **Author:** Main Development (Claude).
**Assignment:** director "EVERNIGHT — Universal Mana System Design Change" (design reconciliation and architecture planning only).
**Brain read:** `main` `508531d`; this proposal is stacked on the CGA-04 Batch 1 branch because it amends the Swordsman specification that only exists there.
**Build context:** Studio **v319 / `90549568`** (EVN-CGA04-b01 r4, pending review) is preserved unchanged as the recovery checkpoint. **No Studio edit was made for this proposal.** Blade Rush stays blocked (#86). Upload, merge, publishing, live-persistence and UI-development holds are unchanged.

**Contents:**
- §0 classification;
- §1 director decision and requirements;
- §2 the MP model;
- §3 proposed Swordsman tuning and sustainability analysis;
- §4 server rules: commit, rejection, refunds, regeneration, combat state;
- §5 resets, persistence and exploit prevention;
- §6 consumables, equipment and progression;
- §7 the six classes and the other class resources;
- §8 HUD;
- §9 Resolve retirement inventory;
- §10 affected-system inventory (Studio audit);
- §11 migration plan;
- §12 document reconciliation (Bible amendment set);
- §13 decision matrix;
- §14 deferred and out of scope.

## 0. Classification

| Tag | Meaning | Authority |
|---|---|---|
| **[DIR]** | **Director decision** in the Universal Mana System assignment (2026-12-04) | Binding direction. Not implementation authority until this specification is approved |
| **[DP]** | **Director-proposed tuning** from the same assignment ("proposals for review, not approved final numbers") | None until approved |
| **[A]** | Approved requirement from an earlier approved source (named) | Binding unless a [DIR] item supersedes it |
| **[P]** | New proposal in this document | None until reviewed |
| **[DA]** | What the build does today (v319) | None |
| **[DEF]** | Deferred | Not designed further now |
| **[U]** | Unresolved: needs a director decision | None |

## 1. Director decision and requirements [DIR]

The Swordsman's Resolve system is **replaced** by a universal **Mana Points (MP)** system. The intended direction is that **all six classes** use MP as their primary ability resource, with class-specific capacities, regeneration rates, ability costs and modifiers. This supersedes the Resolve-specific design direction (EVN-SWD-ABL-001 r2 §7, amendment 6).

| # | Requirement [DIR] |
|---|---|
| R1 | HP is health |
| R2 | MP is the resource consumed by active and ultimate abilities |
| R3 | Stamina remains the movement and defensive resource |
| R4 | Basic and heavy attacks consume neither MP nor stamina |
| R5 | An ability needs sufficient MP **and** an available cooldown |
| R6 | Ultimates no longer require a completely filled class resource |
| R7 | The server commits MP cost and cooldown atomically |
| R8 | A rejected action consumes nothing |
| R9 | No resource refund after a valid commit |
| R10 | Support passive MP regeneration, mana consumables, equipment modifiers and future progression scaling |
| R11 | Preserve server authority; prevent resource-restoration exploits |
| R12 | Preserve existing ability damage, timings, cooldowns, hit geometry and unlock requirements unless a documented dependency requires a change |
| R13 | Reuse existing resource infrastructure; no redundant parallel system |

**R9 closes SWD-U1** (refund on an early cancel): no refund.

**Already consistent with approved design [A]:**
- Combat Design Bible Ch06 already makes mana a universal resource with a base regeneration of 3 % / 8 % per second (combat / outside) and an MP potion baseline.
- Ch06 locks offensive stamina at 0, which matches R4.
- Ch09 ties INT to magic and mana and WIS to mana recovery.
- Ch14 validates resources before an atomic commit.

The change is therefore mostly a **removal**: the class resources stop gating abilities, and mana becomes the only ability resource.

## 2. The MP model [P within DIR]

| Field | Rule |
|---|---|
| State | `Mana` (current) and `MaxMana` per player session, **server-owned**, replicated read-only to the owning client as player attributes. This is the same pattern as `Stamina` / `MaxStamina` [DA] |
| Range | Clamped to 0 … MaxMana. Overflow is discarded, never banked |
| Integer or real | Real internally (regeneration is fractional); costs and checks compare the real value; the HUD shows `floor` |
| MaxMana | `ClassBase(class) + Equipment(MaxMana) + Progression(level, attributes)`, computed by `CombatStats` like `MaxStamina` [DA]. For the Alpha, Progression = 0 (no approved curve) |
| Regeneration | `MaxMana × rate × dt`, where rate = the class's in-combat or out-of-combat rate, × (1 + sum of `ManaRegenPct` modifiers from equipment and statuses) |
| Combat state | The existing combat flag: in combat until `CombatExitGrace` (8 s [A]) after the last combat event [DA] |
| Cost | Each ability definition declares `Cost = { Resource = "MP", Amount = n }`. Basic, heavy, sprint attacks, ripostes, guard, dodge and parry have no MP cost [DIR R4] |
| Ultimate | An ordinary MP cost plus its cooldown. No "full resource" requirement [DIR R6] |
| Authority | Only the server reads or changes MP. The client never sends MP, costs, or regeneration |

## 3. Proposed Swordsman tuning [DP] and sustainability analysis

### 3.1 Values for review

| Item | Proposal [DP] | Unchanged [A] / [DD] |
|---|---|---|
| Base MP | 100 | |
| Piercing Fang | 10 MP | 8 s cooldown, 200 % ATK, 0.22 / 0.08 / 0.30 s, line 10 × 3, learn level 3 |
| Crescent Edge | 15 MP | 10 s, 160 % ATK × up to 8, 240° arc radius 9, level 5 |
| Blade Rush | 20 MP | 14 s, 3 × 70 %, level 8. **Still blocked (#86)** |
| Swordmaster's Focus | 25 MP | 20 s, 8 s status, level 12 |
| Astral Severance | 50 MP | 75 s [A], 400 % ATK, +50 % vs posture-broken, hyperarmor, level 15 |
| In-combat regeneration | 1 % of MaxMana per second | |
| Out-of-combat regeneration | 5 % of MaxMana per second | |

**Conflict to decide (MP-D1):** the Bible's Ch06 base mana regeneration is **3 % / 8 %** per second. The Swordsman proposal is **1 % / 5 %**. This specification reads the proposal as a **Swordsman class profile** that overrides the Bible base, with the Bible base kept as the default for classes without a profile. The director should confirm that reading or replace one of the two.

### 3.2 Sustainability (arithmetic on the proposed numbers; MaxMana 100)

| Measure | 1 % / 5 % (proposal) | 3 % / 8 % (Bible base) |
|---|---|---|
| In-combat MP regenerated per second | 1.0 | 3.0 |
| MP per second to use every ability on cooldown (with Blade Rush) | 6.10 | 6.10 |
| … without Blade Rush (blocked today) | 4.67 | 4.67 |
| Share of on-cooldown use that regeneration sustains (with / without Rush) | **16 % / 21 %** | 49 % / 64 % |
| Seconds of on-cooldown use from full before MP runs out (with Rush) | 19.6 s | 32.3 s |
| Out-of-combat time from 0 to full | 20 s | 12.5 s |

The per-ability rates are Fang 1.25, Crescent 1.50, Rush 1.43, Focus 1.25 and Astral 0.67 MP/s.

**Damage per MP (single target, base ATK, before crit):**
- Fang 20 % ATK per MP;
- Astral 8 % (12 % against a posture-broken target);
- Crescent 10.7 %;
- Rush 10.5 %.

**Consequences for review:**
1. With 1 % in combat, MP, not cooldowns, limits a sustained fight. Regeneration cannot sustain even Piercing Fang alone at its cooldown (1.25 MP/s needed).
2. In EVN-SWD-ABL-001 r2 §3.5, abilities added about 61 % ATK/s on cooldown, roughly a quarter of single-target output. Under 1 % regeneration the sustained ability contribution falls to about 20 % ATK/s (all Fang), after an opening burst of one full bar. The class becomes more chain-driven than the r2 balance check assumed.
3. **Astral Severance changes identity (MP-D8).** Under Resolve it was earned through chains, finishers and ripostes, roughly once per fight. Under MP it is available at the start of a fight whenever MP ≥ 50 and the cooldown is ready. The 75 s cooldown still limits it. The "execute window after a posture break" identity (+50 % vs broken) is unchanged.
4. None of this is a recommendation for a number. Balance remains D-12 (initial PvE tuning). The ratios above are for the director's decision on MP-D1.

## 4. Server rules [DIR + P]

### 4.1 Validate → commit (reuses `AbilityService` [DA])

Validation order (existing, extended):
1. state;
2. weapon (longsword drawn);
3. unlock;
4. loadout;
5. cooldown;
6. **MP ≥ cost**;
7. target / geometry.

**Commit:** in one server step with no yield, `Mana -= cost` and `Cooldown[ability] = now + cd`. Then the action starts. Both happen or neither does [DIR R7].

**Double-spend:** two intents that arrive in the same frame are processed sequentially on the server. The second sees the reduced MP and the running action (`busy`), so it is rejected and spends nothing. A test is required (MP-T05).

**Rejection** (`resource`, `cooldown`, `busy`, `weapon`, `locked`, …) changes nothing [DIR R8]. Today's build already guarantees this for Resolve (SA-16, SA-18) [DA].

**After commit, no refund** [DIR R9]. This applies to:
- a cancel in the early-windup window;
- a stun;
- death;
- an unequip;
- a whiff;
- a target that died before the active frame.

Swordmaster's Focus interrupted before 0.25 s keeps both its spent MP and its cooldown (unchanged rule [DD]).

### 4.2 Regeneration [P]

- **Where:** the existing `PlayerStateService` heartbeat that already regenerates stamina and HP and decays posture [DA]. No new loop.
- **Rate:** the class profile's in-combat or out-of-combat rate (§3.1, MP-D1).
- **Suppression [U] MP-D9:** Bible Ch06 says sprinting, guarding, dodging and posture break suppress regeneration, written for stamina. Recommended: **MP regeneration is not suppressed** by those actions and has **no post-spend delay**, so MP stays a simple time-based budget. Alternative: apply the stamina suppression rules to MP as well.
- **No MP from hits [U] MP-D3:** the director's list (passive regeneration, consumables, equipment, progression) has no on-hit generation. Recommended: **none** in the baseline. Resolve's strike ledger is retired, not converted.
- **Death:** no regeneration while dead.

### 4.3 What does not change

- Cooldowns: per character and per ability, never reset by respawn, reconnect, loadout, preset or equipment changes [DD, implemented in v319].
- Unlocks, slots, learn order, phases, damage, geometry, posture, hyperarmor and cancel rules [DD].
- Stamina rules (Ch06 [A]).
- Status scheduler (StatusService) [DA].

## 5. Resets, persistence and exploit prevention [P]

MP is **session combat state** keyed by **character**. It is never written to the profile in the Alpha, so no live-persistence change is needed.

| Event | MP | Why it is safe |
|---|---|---|
| Ability commit | −cost, atomic | §4.1 |
| Rejected intent | Unchanged | R8 |
| Cancel, stun, death after commit | Unchanged (no refund) | R9 |
| Respawn after death | **MP-D4 [U]. Recommended: set to MaxMana**, like HP and stamina today [DA]. Death already costs the fight, the position and the respawn time. Alternative: keep the pre-death value | Either option is safe. "Keep" is stricter against suicide-refill in long fights |
| Equipment swap changing MaxMana | Current MP keeps its **absolute value**, clamped to the new maximum. Never scaled by ratio | Toggling a MaxMana item can only lose MP, never gain it |
| Loadout, slot or preset change | Unchanged | Ch06 [A]: no restoration on loadout swap |
| Character switch | The leaving character's MP and the time are kept in a server-memory snapshot. The arriving character restores its own snapshot plus the regeneration it would have earned since (out-of-combat rate). With no snapshot it starts at MaxMana | Switching back can never return more MP than waiting would |
| Leave and rejoin the **same server** | Same snapshot rule, keyed by character id | A quick rejoin cannot refill MP |
| Join a **different server** | **MP-D5 [U]. Recommended: MaxMana.** Out-of-combat MP refills from 0 in 20 s (proposal) or 12.5 s (Bible base), less than a server move takes. Leaving a server also leaves its fight. Cross-server snapshots would need live persistence (CGA-10) | Gains no more than waiting |
| Class grant | Reset to the new class's MaxMana (one-time event in MQ03) | One-time |
| Out-of-combat time | Regenerates | — |
| Client claims | Ignored. The client never sends MP | Server authority |

**Exploit checklist (tests in §11 M10):**
- forged payload fields;
- same-frame double intents;
- equipment toggling;
- respawn refill (per MP-D4);
- reconnect and character-switch refill;
- consumable spam (needs a consumable cooldown, §6.1);
- regeneration-modifier stacking (statuses replace, never stack [DA]);
- overflow banking;
- showcase leakage (the showcase's MP fill and cooldowns stay isolated and are never written).

## 6. Consumables, equipment and progression [DIR R10; values P / U]

### 6.1 Consumables

- **[A] Bible Ch06 baseline:** "Potions baseline HP 30 % / 30 s, MP 25 % / 45 s, stamina 40 % / 25 s." **MP-D6 [U]:** the Bible does not say whether 45 s is a cooldown or a duration over time. GDB §7 lists consumable effects, magnitudes and cooldowns as **UNRESOLVED**.
- **[DA]** The build has one consumable effect type, `RestoreHealth` (`ItemRegistry` `Use = { Effect, Amount }`, handled in `InventoryService.Actions.Use`). It has no consumable cooldowns.
- **[P] contract:**
  - add the effect type `RestoreMana { Amount | Fraction }`, applied by the server through the same MP API and clamped to MaxMana;
  - a shared per-effect consumable cooldown is required before any mana consumable ships (exploit check);
  - DEV fixtures only until values are approved.

### 6.2 Equipment modifiers

- **[DA]** Item `Stats` keys are summed by `CombatStats` (`AttackDamage`, `Defense`, `MaxHealth`, `MaxStamina`). The cache invalidates on equipment change.
- **[P] new keys:**
  - `MaxMana` (flat);
  - `ManaRegenPct` (additive percent);
  - `ManaCostPct` (reduction).
- Proposed caps (`ManaCostPct` cap and a combined regeneration cap) are **[U] MP-D11**. No values are proposed. The ordinary CDR cap of 30 % [A] is separate and unchanged.
- No starter item gains mana stats (WPN-001 and ARM-001 `Stats = {}` [DA]).

### 6.3 Progression scaling

- **[A]** Ch09: INT governs magic and mana; WIS governs healing, resistance and mana recovery.
- The balance dataset's Class Attributes and Level Progression are **"Design pending — no numeric values approved"**.
- **[P]** Reserve `Config.MaxManaFor(level)`, flat at the class base for the Alpha (the same shape as `MaxStaminaFor`), and INT / WIS hooks returning 0 until approved. MP-D7.

## 7. The six classes and the other class resources

| Class | Bible today (Ch07 / Ch08) [A] | Under universal MP |
|---|---|---|
| Swordsman | Resolve 5; ultimate costs full Resolve | MP 100 [DP], costs §3.1 [DP]. Resolve retired (§9) |
| Mage | Mana baseline 100, regen 3 / 8 per second (proposed). Flame Burst 15 mana, Frost Nova 20, Arcane Ward 20; **Arcane Lance 20 Arcane Energy; Astral Cataclysm 100 Arcane Energy** | Mana costs already fit. **Arcane Lance and Astral Cataclysm need MP costs** (Mage specification; no numbers proposed here) |
| Ranger | Focus 100 | MP. Capacity, regeneration and costs to be set in the Ranger specification (CGA-05) |
| Guardian | Fortitude 100 | MP; post-Alpha |
| Assassin | Momentum 100 | MP; post-Alpha |
| Cleric | Grace 3 | MP; post-Alpha |

**MP-D2 [U]: what happens to Fortitude, Momentum, Arcane Energy, Focus and Grace.**
- (a) **Retire them as ability resources** and keep their names reserved. Each class specification may later propose a non-gating secondary mechanic (for example, a passive modifier), never a second spend resource. **Recommended:** this satisfies "MP as the primary ability resource" with no parallel system.
- (b) Keep them as secondary spend resources alongside MP (for example, Mage Arcane Energy for Lance and Cataclysm). This contradicts R6's intent for ultimates and would keep the class-resource ledger alive.
- (c) Defer per class.

Ranger and Mage implementation (CGA-05) needs MP-D2 decided first. No Ranger or Mage values are invented here.

## 8. HUD [P; UI hold respected]

- **[DA]** The HUD `Vitals` component draws Health and Stamina bars plus a class-resource row that supports a `Bar` style. It is fed by `CombatHudProviders.ClassResources` from server attributes. `UI.Theme` already defines `Mana` colours, and `UI.Components.ResourceBar` supports `Kind = "Mana"`.
- **[P] Interim (no UI component change):** feed the existing class-resource row with one entry `{ Id = "MP", Label = "MP", Value = Mana, Max = MaxMana, Style = "Bar" }`. This is a **data-provider change only**, inside Main Development's scope (as with Batch 1's providers).
  - Ability states: "Insufficient: needs N MP" replaces "needs N Resolve".
  - `HudConfig.ClassResources` and `HudPreview` fixtures are updated to match.
- **[DEF] Final presentation:** the UI-I Revision 1.2 layout ("class resource" in the status block), a dedicated MP bar, System Menu Character and Skills page MP rows, and ability-tooltip costs. All of this is UI Development work, on hold.
- **MP-D13 [U]:** approve the interim provider route.

## 9. Resolve retirement inventory

Every Resolve-specific mechanic and what replaces it.

| Mechanic (EVN-SWD-ABL-001 r2 / v319) | Disposition |
|---|---|
| Resolve resource, maximum 5 (Ch07; spec §7; `CombatDefs.ClassResources.swordsman`, `ClassRegistry`, `AbilityDefs.Resource`) | **Removed.** Replaced by MP |
| +1 on an L4 finisher, heavy-branch finisher or riposte hit | **Removed.** Chains and ripostes keep their damage and posture; no resource |
| Piercing Fang +1 on a posture break | **Removed** (MP-D10). Fang keeps posture +25. Recommended: no replacement, because "no refunds" and "no MP from hits" make a grant here a special case |
| Cap +1 per strike token; strike ledger (`resourceLedger`, `grantStrikeResource`) | **Removed** with the generation it guarded. Strike tokens themselves stay (hit deduplication) |
| `EnemyService.GrantsResource`, `EVN_ResolveTraining` dummy attribute | **Removed**, unless MP-D3 adopts on-hit MP. The Chapter 1 "training dummies grant Resolve" rule (spec §7) goes with it |
| No decay; reset to 0 on death and character change | **Replaced** by the §5 MP table |
| Swordmaster's Focus costs 2 Resolve | **Replaced:** 25 MP [DP] |
| Astral Severance costs the full Resolve (Bible Ch08 [A]) | **Replaced:** 50 MP [DP]. **Bible amendment** (§12) |
| HUD Resolve diamonds (`HudConfig` Style `Diamonds`) | **Replaced** by the interim MP bar (§8) |
| Studio showcase "full Resolve fill" | **Replaced** by a full MP fill; still Studio + Development Grounds only, isolated cooldowns |
| Passive **Astral Resonance** (+5 pp crit "while at 5 / 5 Resolve", post-Alpha) | **Redesign needed** (MP-D12). Its condition no longer exists. Option: re-key it to an MP threshold (values TBD) or replace it. Post-Alpha; no value proposed |
| Passive **Relentless Chain**, **Honed Edge**, **Duelist's Poise**, **Riposte Instinct**, **Arcane Temper** | Unaffected (no Resolve dependency) |
| Skill-tree nodes | No approved node references Resolve beyond Astral Resonance; the advanced slots are [DEF] |
| SWD-D7 (Resolve rules) and SWD-U4 / U5 | **Superseded** by this specification |
| U-MANA "Swordsman abilities have no mana cost" [DD] | **Superseded** by [DIR] |
| SWD-U1 refund | **Closed** by R9: no refund |
| Bible Ch07 generation sentence for Resolve | **Amendment** (§12) |

## 10. Affected-system inventory (read-only Studio audit, v319, 2026-12-04)

Method: a source scan of every script in the place for `Resolve`, `ClassResource`, `Resource`, `Mana`, `Stamina` and `Consumable`, read-only, with no edit or save. Hits on the verb "resolve" and on Roblox's own `PlayerModule` / `Animate` ("Manager") are excluded.

| System | Script(s) | Today [DA] | MP change |
|---|---|---|---|
| Class-resource definitions | `Combat.CombatDefs` (`ClassResources`, `ResourceFor`, `Stamina` block) | Resolve 5 with a Generation table; stamina constants from Ch06 | Add a `Mana` block (class profiles: base, regen in / out; Bible default). Remove `ClassResources.swordsman` |
| Ability definitions | `Combat.AbilityDefs` | `Resource = { Id = "Resolve", Max = 5 }`; Focus `Cost = { Resource = "Resolve", Amount = 2 }`; Astral `"Full"`; Fang `Resolve.OnPostureBreak`; `DEV_ULTIMATE_STRIKE` cost `"Full"` | Costs to `{ Resource = "MP", Amount }` for all five [DP]; remove `Resource`, `Resolve` and `"Full"`; update tagged sources |
| Resource math | `Combat.CombatMath` | `StaminaRegen`, `HealthRegen` | Add `ManaRegen(current, max, dt, inCombat, rates, pct)` beside them |
| Player state | `Services.PlayerStateService` | Stamina and HP state, regeneration heartbeat, combat flag; `ClassResource` field, attributes `ClassResource*`, `GrantResource`, `ResetCombatResources`, death and character-switch resets | Add `Mana` / `MaxMana` state and attributes, `CanSpendMana` / `SpendMana` / `RestoreMana`, regeneration in the existing heartbeat, the §5 snapshot map. Remove the `ClassResource*` path |
| Ability service | `Services.AbilityService` | Resource check (`resource` reject), atomic spend through `GrantResource(-n)`, showcase fills Resolve | Validate and commit against MP; same atomic step as the cooldown; showcase fills MP |
| Combat engine | `Services.CombatService` | Resolve ledger, `grantStrikeResource`, generation source, `Resource` in CombatEvent and stats | Remove the ledger and grant path and the event field. Keep strike tokens. No MP cost on basic, heavy or sprint attacks |
| Enemies, training | `Services.EnemyService` | `GrantsResource`, `EVN_ResolveTraining` on Development Grounds dummies | Remove (MP-D3) |
| Character statistics | `Lib.CombatStats`, `Shared.Config` | `MaxStamina = Config.MaxStaminaFor(level)` plus equipment `MaxStamina` | Add `MaxMana` (class base + equipment `MaxMana`), `ManaRegenPct`, `ManaCostPct`; `Config.MaxManaFor(level)` flat |
| Status effects | `Services.StatusService` | Timed statuses; modifiers summed by the engine; Focus | No structural change. Future modifiers can include `ManaRegenPct` / `ManaCostPct` |
| Equipment | `Lib.ItemRegistry`, `Services.InventoryService` | `Stats` keys; starter items have none | New stat keys accepted; no starter values |
| Consumables | `Lib.ItemRegistry` (`DEV-CON-001` / `002`, `RestoreHealth`), `Services.InventoryService.Actions.Use`, HUD `ConsumableBar` / `HudConsumables` | Health only; no cooldowns | `RestoreMana` effect; consumable cooldown dependency (MP-D6) |
| Class registry | `Shared.ClassRegistry` | `swordsman.Resource = Resolve 5` | Replace with an MP profile reference |
| HUD providers | `Controllers.CombatHudProviders`, `HUD.HudConfig`, `HUD.HudData`, `HUD.HudPreview`, `HUD.Components.Vitals` (read-only) | Resolve diamonds via `ClassResourceLive`; "needs N Resolve" | Interim MP bar through the provider (§8); text change. No `Vitals` edit |
| System Menu | `SystemMenu.Pages.CharacterPage`, `SkillsPage`, `GameData` | Show stamina; no MP | **[DEF]** (UI hold) |
| Dev tools | `Tools.DevConsoleService` (`ClassResource` readout, reset), `DevGrounds`, `DevFixtures.EVN_UIDemo.ShowcaseBuilder` (an MP mock-up label) | Resolve readout | MP readout and reset; showcase MP fill |
| Build manifest | `Shared.Build` | Mentions Resolve and `EVN_ResolveTraining` | Update entries |
| Tests | `SwordsmanAbilityTests` (34 Resolve references: SA-05/06 costs, SA-09, SA-23, SA-30–SA-36, SA-56, SA-57), `SwordsmanTests` (SW-15, SW-16), `CombatTests` (CT-R07 and others, 14), `CombatLiveTests` (CL-26, CL-35), `CombatMultiplayerTests` and `CombatCP2Tests` (`ClassResource` attributes), `Char03BTests` (`ClassResource` check), `HudLiveFixtures` | Assert Resolve | Rewrite to MP (§11 M10); new MP suite |
| Profiles | `Lib.AbilityProfileOps` (`Extensions.Abilities` v1, Studio-only writes) | Cooldowns only; Resolve is not saved | **No schema change** (MP is not saved in the Alpha) |
| Ranger / Mage (future) | none yet | — | Use the same MP profile, cost field and validate / commit path; no class-specific resource service |

**Infrastructure reused, not duplicated:**
- the stamina state, attribute and heartbeat pattern;
- `CombatStats` maximum and equipment summation;
- `AbilityService` validate / commit;
- the HUD class-resource row;
- `StatusService` modifiers;
- the consumable `Use` pipeline.

The class-resource ledger is deleted, not kept alongside.

**Estimated size** (from the audit): about 14 scripts edited, about 9 test modules revised, and one new test suite. No new services.

## 11. Migration plan (to run only after director approval of this specification)

| Step | Work | Exit check |
|---|---|---|
| **M0** | Confirm the lock (Main Development), record the Brain SHA, take a recovery save. **v319 / `90549568` stays the recovery checkpoint** | Recovery version recorded |
| M1 | Data: the `CombatDefs.Mana` profiles (Swordsman from approved values; Bible default 3 % / 8 %); `AbilityDefs` MP costs; remove Resolve fields; tags record the approval | Data-contract tests |
| M2 | State: `PlayerStateService` Mana, MaxMana, attributes, regeneration in the existing heartbeat, `SpendMana` / `RestoreMana`, §5 resets and snapshot map; `CombatStats` and `Config` `MaxMana` | Unit and live tests MP-T01–T12 |
| M3 | `AbilityService` validate / commit on MP (atomic with the cooldown); showcase MP fill | SA tests rewritten |
| M4 | `CombatService` and `EnemyService`: remove the Resolve ledger, grants, training attribute and event field | CombatTests, CombatLiveTests green |
| M5 | Consumables: the `RestoreMana` effect (DEV fixture), clamp, and the consumable cooldown if MP-D6 approves one | Inventory suites green |
| M6 | HUD providers: interim MP bar and ability text (provider only) | Client provider check at level 1 / 15 |
| M7 | `ClassRegistry`, `DevConsoleService`, `Build` manifest | Fingerprint, manifest |
| M8 | Remove or retarget Resolve tests; full regression; save; checkpoint PR | Regression report; #86 still open unless independently passed |

**Proposed MP test set** (new suite, MP-T##):

| Id | Check |
|---|---|
| T01 | Basic, heavy, sprint attacks and ripostes spend 0 MP and 0 stamina |
| T02 | Each ability's cost is spent exactly once, at commit |
| T03 | Insufficient MP → `resource` reject; MP and cooldown unchanged |
| T04 | Cooldown reject → MP unchanged |
| T05 | Same-frame double intent → one commit |
| T06 | No refund after an early cancel, a stun or death; Focus interrupted before 0.25 s keeps its spend |
| T07 | Ultimate castable at 50 MP below full; refused at 49 |
| T08 | In-combat and out-of-combat regeneration rates; combat exit after 8 s |
| T09 | Equipment `MaxMana` toggle never increases current MP |
| T10 | Respawn per MP-D4 |
| T11 | Character switch and same-server rejoin snapshot (no refill beyond regeneration) |
| T12 | Forged client fields ignored |
| T13 | `RestoreMana` clamp and cooldown |
| T14 | Showcase isolation (no profile write; cooldowns discarded) |
| T15 | HUD provider values and "needs N MP" text |

**Profiles:** no migration. `Extensions.Abilities` v1 is unchanged. Resolve was never saved, so there is no stored data to convert. If MP is ever saved across servers (CGA-10, live persistence), add `Extensions.Vitals = { Version = 1, Mana, At }` under the same migration rules as `AbilityProfileOps`: future versions are preserved and never overwritten. Deferred.

**Risk:** the change is small and mostly a removal. The main risk is balance (§3.2), not engineering. Blade Rush's MP cost is data only while it stays blocked.

## 12. Document reconciliation

**Not edited in this PR (approved documents; apply on approval).** `COMBAT_DESIGN_BIBLE.md` is generated from `index.html` (`section#combatBible`). The amendments go into `index.html`, then the Markdown is regenerated in one change.

| Document and chapter | Current text [A] | Proposed amendment |
|---|---|---|
| Combat Bible Ch06 Resources | "Health and stamina are universal; mana and unique class resources support ability decisions." Mana regeneration "3 % / 8 % base per second" | "HP, MP and stamina are universal. **MP is the ability resource for all six classes**, with class-specific capacity, regeneration, costs and modifiers. Basic and heavy attacks cost no MP and no stamina." Regeneration row: "3 % / 8 % base; class profiles may override (Swordsman per EVN-MP-001)" |
| Ch06 "Arcane Energy (proposed)" | Energy capacity, generation, Lance 20, ultimate 100 | Superseded or retained per MP-D2 |
| Ch07 class table "Resource" column; generation paragraph | Fortitude 100, Resolve 5, Momentum 100, Arcane Energy 100, Focus 100, Grace 3; generation per class | Column becomes "MP (class base)". The generation paragraph is withdrawn, or rewritten as secondary mechanics per MP-D2 |
| Ch08 tuning notes | "Ultimates consume full class resource plus cooldown" | "Ultimates cost MP plus their cooldown; no full-resource requirement." Cooldowns unchanged |
| Ch08 Mage table | Arcane Lance 20 energy; Astral Cataclysm 100 energy | MP costs from the Mage specification (MP-D2) |
| Ch15 Mage acceptance | "energy deduplication" | "MP sustainability, no-refund and restoration-exploit tests" |
| Ch09, Ch14 | INT / WIS mana; atomic commit | No change (already consistent) |

**Edited in this PR:**

| Document | Change |
|---|---|
| Game Design Bible §6 | Records the director decision and links here (direction approved; numbers pending) |
| Swordsman specification (EVN-SWD-ABL-001) | r3 supersession notes: §3 cost rows, §5 Astral Resonance, §7 superseded, §8 U-MANA, §12 matrix |
| Balance | **The canonical dataset is not changed** (its README requires director approval for any value). Proposed numbers are in `docs/game-balance-studio/proposals/EVN-MP-001-r1.json`, labelled PROPOSED |
| Brain and roadmap | Build state, lock, roadmap, index, missing documentation, decision log |

## 13. Decision matrix

| Id | Topic | Recommendation |
|---|---|---|
| **MP-D0** | Approve EVN-MP-001 for implementation (M0–M8) | — |
| MP-D1 | Swordsman regeneration 1 % / 5 % [DP] vs Bible base 3 % / 8 % (§3.2) | Treat 1 % / 5 % as the Swordsman class profile and test it. The sustainability table shows MP becomes the main limit in sustained fights |
| MP-D2 | Fate of Fortitude, Momentum, Arcane Energy, Focus, Grace | (a) retire as ability resources; names reserved for non-gating secondary mechanics |
| MP-D3 | MP from hits | None |
| MP-D4 | MP on respawn | MaxMana |
| MP-D5 | MP on joining a different server | MaxMana (refill time < server move) |
| MP-D6 | Mana potion: Bible "25 % / 45 s" meaning; consumable cooldown system | Decide the meaning; require a consumable cooldown before shipping |
| MP-D7 | MaxMana progression (INT, level) | Flat class base for the Alpha |
| MP-D8 | Astral Severance available from a fight's start | Accept. The cooldown limits it; the execute identity remains |
| MP-D9 | MP regeneration suppression and post-spend delay | No suppression, no delay |
| MP-D10 | Fang posture-break bonus after Resolve | No replacement |
| MP-D11 | Equipment MP stats and caps | Keys only; caps later |
| MP-D12 | Astral Resonance passive redesign | Post-Alpha, in the passive pass |
| MP-D13 | Interim HUD MP bar through the existing provider row | Approve |
| [DP] | Swordsman costs 10 / 15 / 20 / 25 / 50, base 100 | Initial PvE tuning once approved |

## 14. Deferred and out of scope

- MP implementation (until MP-D0).
- Ranger and Mage MP values (CGA-05; MP-D2 first).
- Final HUD and System Menu MP presentation (UI hold).
- Cross-server MP persistence (CGA-10).
- PvP MP tuning (Ch13).
- Skill-point economy.
- Awakening.
- Blade Rush: blocked on #86 and BR-01–BR-13. The #86 investigation stays authorized separately.
- Uploads, merges, publishing and live persistence: held.
