# EVN-SWD-ABL-001: Swordsman Ability Design Specification (proposal r1)

**Status:** **PROPOSED, submitted for director review. Nothing here is approved.** No mechanic is implemented. Studio, assets and animations are untouched.
**Date:** 2026-12-04. **Author:** Main Development (Claude).
**Assignment:** "CGA-04 r3 — Director Decision and Design Reconciliation" (design reconciliation only).
**Build context:** EVN-CGA04-b01 r3 / v312 / `8fe2b460`, conditionally accepted as the working Swordsman ability-system development checkpoint (not class completion, ability approval or production readiness). Recovery checkpoint v308 / `05f17ea0` preserved.

## 0. How to read this document

Every statement carries one tag:

| Tag | Meaning |
|---|---|
| **[A]** | **Previously approved requirement**, with its source. Binding |
| **[DA]** | **Development assumption or existing build fixture**: a value the build uses today that is not approved design |
| **[P]** | **New proposal** in this document. Numbers tagged [P] are proposed tuning baselines for the director to approve, change or reject. They are not approved values |
| **[U]** | **Unresolved director decision** |

The proposed ability identities in §3 come from the director's starting points (thrust, sweep, multi-hit assault, precision buff, cinematic finisher). They remain proposals.

## 1. Source audit

| Source | What it gives the Swordsman | Status |
|---|---|---|
| Combat Design Bible Rev 2.1 (`docs/game-design-bible/COMBAT_DESIGN_BIBLE.md`) | Ch03 chain (L1–L4 0.45 / 0.42 / 0.50 / 0.75 s at 100 / 100 / 115 / 150 %; heavy 1.10 s at 220 %; LLLL 2.12 s, 465 %; LH guard breaker, LLH sweep, LLLH power finisher). Ch04 opening-slash phases 0–140 / 140–240 / 240–450 ms; one buffered input (150 ms); early-windup and late-recovery defensive cancels; active attacks committed; bounded collision-aware advances (light 0.65 / 0.45 / 0.55 / 0.85, heavy 1.25, sprint 3), no wall penetration, enemy traversal or ragdoll. Ch05 Swordsman block 75 %, arc 120°, dodge 15; parry 50–170 ms; riposte 0.8 s at 180 %; posture light +5, finisher +12, heavy +20, guard-break branch +30, parry +25; break 2 s, protection 3 s. Ch06 offensive stamina 0 (LOCKED); no resource farming via empty swings or invulnerable targets; no restoration exploit on reconnect or loadout swap. Ch07 Resolve 5, gained through completed chains, finishers and ripostes. Ch08 branches Blade Mastery / Duelist / Spellblade; signatures Piercing Fang, Crescent Edge, Blade Rush, Swordmaster's Focus; four actives, four selectable passives, one ultimate; three ranks per ordinary skill with alternate modifiers; no global cooldown; unlocks class level 3, slots 5 / 8 / 12, tree 10, ultimate 15; three free presets, safe out-of-combat swaps, no cooldown resets, respec with currency after a beginner allowance; CDR cap 30 % provisional; Astral Severance 75 s plus the full class resource. Ch09 damage formula, crit 5 % / 150 %, caps 75 % / 250 %, swept melee volumes, one hit per target per authorized strike, hard-CC diminishing returns, bosses immune to ordinary hard CC. Ch12 presentation (§2). Ch13 separate PvP balance profiles. Ch14 Intent → Validate → Commit (atomic costs and cooldown) → Execute → Resolve → Replicate. Ch15 Gate G2 "Swordsman reference experience"; illustrative indices Swordsman sustained 100 / burst 100 / survival 75 | **[A]** design; numbers are approved **baselines**, final balancing deferred |
| Combat Bible Ch08, Mage detail | A worked pattern: a 15-node tree (per branch three actives or advanced techniques plus two passives), per-ability coefficient, cost and cooldown, three ranks (e.g. 180 / 200 / 220 %), one equipped modifier per skill | **[A]** for Mage only. Used here as the structural template, not as Swordsman values |
| Game Design Bible §3–§8 | No automatic awakening; Awakening Phase 7; abilities per COMBAT-001; resources per COMBAT-001; XP curve and level cap **not approved** | **[A]** / unresolved |
| Game Balance Studio dataset (DRAFT v0.1.0) | WPN-001 base damage 20, 1.2 attacks/s, crit 5 %, ×1.5; formula `raw = (weaponDamage × rarity + attribute × coefficient) × skillMultiplier`. "Skill Balancing: design pending — no numeric values approved". Implemented development curve `xpToNext = floor(80 × level^1.55)`, max level 30 (not approved) | **DRAFT** / **[DA]** |
| Build (CombatDefs, read-only) | Melee volume reach 7.5, width 7 (sweep 11), below 2.8, above 2.9, 3 samples; early-windup and late-recovery cancel fractions 0.5; latency grace 0.15; Resolve +1 per finisher or riposte hit; hitstop light 0.04 / heavy 0.065 / riposte 0.09; other players' effect scale 0.5 | **[DA]** prototype fixtures |
| CGA-04 r3 record (`design/CGA04_SWORDSMAN_REFERENCE_CLASS.md`) | Ability pipeline, stable ids, placeholder keys, SWD-D1–D10 | Conditionally accepted checkpoint |

## 2. VFX design reconciliation

The assignment refers to approved VFX design decisions D01–D09. **A missing consolidated VFX Bible does not mean the VFX design was never done.** The approved VFX direction is spread across several records. All of them are listed below.

| Record | Content | Status |
|---|---|---|
| **COM-D10-B** (Combat Bible Ch12) | Progressive anime presentation; layered VFX; localized hitstop, no global freeze; trails follow the actual blade only in intended swing windows; impact effects and audio on confirmed hits; damage numbers reflect authoritative outcomes; shake and flashes adjustable; other players' effects reduced when necessary. Colour cues: neutral = standard attack, **gold = parry opportunity, crimson = unblockable, violet = persistent hazard**, always backed by shape, sound and animation | **[A]** |
| **CMB-05 / VFX-02** (standards registry) | No weapon attack, trail or VFX without an equipped, drawn, ready weapon. Cosmetic effects never hide gameplay-critical information | **[A]** (first clause) / CONFIRM (second clause, DEC-03) |
| **VFX-D01, Option C "Progressive Cinematic Fantasy"** | Recognizable combat VFX from level 1, intensity rising with progression | Cited in EVN-STD-AI-001 §9; the registry marks it **CONFIRM (DEC-03)** because its source record was not on `main` or in open PRs |
| **Issue #20, "Arcane Crescent"** | Approved style Option 1, moderate intensity. Hit 1: a thin horizontal blue-white crescent. Hit 2: a larger rising diagonal arc. Hit 3: an overhead cleave with restrained impact sparks. White core, cyan main trail, deep-blue tapered translucent edges. Its timings (0.35 / 0.40 / 0.55 s) are provisional and must follow server hit timing | **[A]** style, approved in the issue; timings subordinate to COMBAT-001 |
| Combat Bible Ch12, Mage | Friendly spell circles are distinguished from hostile telegraphs by shape and outline | **[A]** |
| Combat Bible Ch14 | Pooled VFX; relevance-filtered replication | **[A]** |
| R3 decision D-10 | Chapter 1 MQ12 VFX (Remembrance, Erasure, Displacement) is separate design work | **[A]** (scope boundary) |
| Issue #30, "Arcane Ascension" | Level-up effect proposal | Proposed only |

**Not located:** an itemised set labelled **VFX D01–D09**. I searched:
- GitHub `main` and every remote branch (45);
- all issues;
- the Obsidian vault, including the decision archive;
- the local EvernightGame folder;
- the agent session records on this machine;
- the Command Center page (`index.html`).

Only **VFX-D01 (Option C)** is referenced anywhere. **[U] VFX-R1:** the director is asked to supply the D01–D09 source (for example the Command Center approvals panel or the chat record where they were approved) so it can be committed as the canonical VFX decision record. Until then this proposal uses only the records above, and every Swordsman VFX item in §3 is a **[P]** requirement checked against them.

**[P] Swordsman VFX language** (derived from COM-D10-B, VFX-D01-C if confirmed, and #20):
- The basic chain uses the Arcane Crescent palette (white core, cyan trail, deep-blue edges).
- Ability effects escalate in scale and layering from Piercing Fang to Astral Severance ("progressive").
- Swordsman ability effects **never use gold, crimson or violet as a dominant hue**, because those are reserved gameplay cues (COM-D10-B).
- Astral Severance uses a white / cyan / deep-blue astral starfield, never gold.
- Impact layers play only on server-confirmed hits. Trails run only in the authorized active window.
- Other players see the effects at the reduced scale (build fixture 0.5, [DA]).

## 3. Signature abilities and ultimate (SWD-D1, SWD-D2)

**[A] common rules (all five):**
- zero offensive stamina;
- server validation of state, equipment (longsword, drawn), unlock, target, range, cooldown and resource before an atomic commit;
- damage only inside authorized active windows, one hit per target per authorized strike;
- swept melee volumes;
- collision-aware advances with no wall penetration and no enemy traversal;
- no global cooldown;
- hyperarmor (where given) prevents ordinary stagger, not damage.

**[P] common rules:**
- Damage uses the approved formula (Ch09) with the ability coefficient as `skillMultiplier`.
- Abilities follow the shared input buffer (one buffered input, 150 ms).
- No ability grants invulnerability frames.
- The cost and cooldown are spent at commit (Ch14 atomic). An ability cancelled after commit keeps both spent. This is how the r3 build behaves; **[U] SWD-U1:** whether an early-windup cancel should refund cost or cooldown.
- An ability cannot be cast while guarding, dodging, stunned, posture-broken, sheathed or mid-action. It may be buffered into the last 150 ms of the current action.

### 3.1 Piercing Fang: fast single-target thrust, posture pressure

| Field | [P] proposal | Notes |
|---|---|---|
| Damage model | 200 % physical ATK, single target | Between L4 (150 %) and heavy (220 %), on a short cooldown |
| Range and hit geometry | Forward box 10 studs long × 3 wide (melee height band 2.8 below / 2.9 above). Only the **first** valid target along the line is hit (no pierce in the baseline) | Longer and narrower than the basic volume (7.5 × 7, [DA]) |
| Windup / active / recovery | 0.00–0.22 / 0.22–0.30 / 0.30–0.60 s (total 0.60 s) | Faster than a heavy |
| Cooldown | 8 s | |
| Resolve | Costs 0. Grants **+1 Resolve** if this strike causes a posture break (once per cast) | Posture-pressure identity; see §6 |
| Posture | +25 | Between heavy (+20) and guard-break branch (+30), [A] baselines |
| Movement | Advance 1.5 studs, collision-aware | Within approved advance rules |
| Cancellation | Shared rules: defensive cancel in early windup; active committed; late-recovery cancel | |
| Hit confirmation | Server line volume swept at active start and end; client impact VFX only on the confirmed hit | |
| PvE balance | About 25 % ATK per second at its cooldown (§3 balance check); a reliable posture-break tool against Thornwolves (posture threshold 100, [DA]) | |
| Events | Anim markers `Windup_End` 0.22, `Active_Start` 0.22, `Active_End` 0.30, `Recovery_End` 0.60, `Trail_On` / `Trail_Off`, `Swing`. VFX `SWD_PIERCING_FANG.Cast` (thrust streak), `.Impact` (confirmed). SFX `Ability.Cast` (thrust), `Ability.Impact` (confirmed) | |

### 3.2 Crescent Edge: sweeping close-range area attack

| Field | [P] proposal | Notes |
|---|---|---|
| Damage model | 160 % physical ATK to each target hit, up to 8 targets | AoE, lower per-target damage |
| Range and hit geometry | 240° frontal arc, radius 9 studs, centred on the character; melee height band | Wider than the LLH sweep (11-stud sweep width, [DA]) |
| Windup / active / recovery | 0.00–0.30 / 0.30–0.45 / 0.45–0.85 s (total 0.85 s) | |
| Cooldown | 10 s | |
| Resolve | Costs 0; generates none | AoE must not multiply generation (Ch09 [A]) |
| Posture | +12 per target | Finisher value |
| Movement | None | |
| Cancellation | Shared rules | |
| Hit confirmation | Arc volume sampled 3 times across the active window; one hit per target | |
| PvE balance | Pack tool (Mossling groups, wolf packs). Against one target it is weaker than Piercing Fang per second | |
| Events | Markers as §3.1 (`Active_Start` 0.30, `Active_End` 0.45). VFX `SWD_CRESCENT_EDGE.Cast`: a wide Arcane Crescent arc (the #20 hit-2 shape, scaled up), plus `.Impact` per confirmed target. SFX `Ability.Cast` (sweep), `Ability.Impact` | |

### 3.3 Blade Rush: forward multi-hit assault

| Field | [P] proposal | Notes |
|---|---|---|
| Damage model | 3 strikes × 70 % physical ATK = 210 % | Each strike is a separate authorized strike, so a target can be hit once per strike |
| Range and hit geometry | Dash up to 10 studs, then three strikes with the standard melee volume from the end position | The dash itself deals no damage (no traversal) |
| Windup / dash / strikes / recovery | Windup 0.00–0.20; dash 0.20–0.50; strike windows 0.50–0.56, 0.65–0.71, 0.80–0.86; recovery 0.86–1.20 (total 1.20 s) | |
| Cooldown | 14 s | |
| Resolve | Costs 0; generates none | |
| Posture | +6 per strike (+18) | |
| Movement | Authorized dash, collision-aware. It stops 1.2 studs short of the first enemy body or wall in the path (shared spherecast rule) and never passes through | [A] no traversal or wall penetration |
| Cancellation | Defensive cancel only in the windup. Dash and strikes committed; late-recovery cancel | |
| Hit confirmation | Each strike sweeps independently; impacts per confirmed hit | |
| PvE balance | Gap closer and burst | |
| Events | Markers `Dash_Start` 0.20, `Dash_End` 0.50, three `Active_Start` / `Active_End` pairs, `Recovery_End` 1.20, `Swing` per strike. VFX `SWD_BLADE_RUSH.Dash` (after-image streak), `.Strike` ×3, `.Impact`. SFX `Ability.Cast` (dash), `Combat.Swing` per strike, `Ability.Impact` | |

### 3.4 Swordmaster's Focus: temporary precision buff

| Field | [P] proposal | Notes |
|---|---|---|
| Effect | For 8 s: **+15 percentage points crit chance** (approved 75 % cap still applies) and **+20 % posture damage** dealt by basic and heavy attacks | Precision identity; touches no shared defence timings (parry window unchanged) |
| Activation | 0.40 s, non-damaging; stagger can interrupt it before 0.25 s | |
| Cooldown | 20 s, from activation | No overlap with the 8 s duration |
| Resolve | **Costs 2** (needs at least 2) | A real choice against saving 5 for the ultimate |
| Movement | None | |
| Ends | Expiry, death, class change or disconnect. It does not stack | |
| Hit confirmation | Not applicable; the buff is a server status shown in the HUD status row | Needs the central status scheduler (Ch14) |
| PvE balance | About +7.5 % expected damage at base crit (0.15 × 0.5) plus faster posture breaks | |
| Events | Marker `Activate` 0.25. VFX `SWD_SWORDMASTERS_FOCUS.Aura`: a thin cyan edge glow on the blade for the duration; no full-body glow, so it never obscures telegraphs. SFX `Ability.Cast` (focus) and an expiry cue | |

### 3.5 Astral Severance: cinematic finishing strike (ultimate)

| Field | Value | Tag |
|---|---|---|
| Cost / cooldown | All 5 Resolve plus a 75 s cooldown | **[A]** |
| Damage model | 400 % physical ATK to every target hit; **+50 % against posture-broken targets** (finisher identity) | [P] |
| Range and hit geometry | Forward box 14 studs × 8 wide; melee height band | [P] |
| Windup / active / recovery | 0.00–0.90 / 0.90–1.05 / 1.05–1.80 s (total 1.80 s, committed) | [P] |
| Hyperarmor | 0.00–1.05 s: immune to ordinary stagger, damage still taken, **no invulnerability** | [P] within [A] rules |
| Cancellation | Defensive cancel only in the first 0.30 s; afterwards committed; death cancels | [P] |
| Movement | Advance 1.0 stud, collision-aware | [P] |
| Posture | +40 | [P] |
| Presentation | Caster-only cinematic camera up to 1.0 s; honours the shake and flash settings; **no global freeze** (Ch12). Other players see world-space effects at reduced scale | [P] within [A] |
| PvE balance | About 6 % sustained DPS share over 75 s; its value is an execute window after a posture break | [P] |
| Events | Markers `Windup_End` 0.90, `Active_Start` 0.90, `Active_End` 1.05, `Recovery_End` 1.80, `Camera_Start` / `Camera_End`, `Trail_On` / `Trail_Off`. VFX `SWD_ASTRAL_SEVERANCE.Gather` (astral starfield along the blade), `.Slash` (long white-cyan severing line), `.Impact` (confirmed). SFX `Ability.Cast` (gather and release), `Ability.Impact` | [P] |

**[P] balance check against the approved illustrative indices (Swordsman sustained 100, burst 100, survival 75):**
- LLLL alone gives about 219 % ATK/s.
- At their cooldowns the abilities add about 25 (Fang) + 16 (Crescent, single target) + 15 (Rush) + 5 (Astral) % ATK/s, plus about 7.5 % more expected damage from Focus.
- That is roughly 61 % ATK/s, or about a quarter of single-target output (about 30 % including Focus), so the class stays chain-driven.
- These are ratios only. Absolute damage depends on ATK, which has no approved attribute conversion yet.

**[P] PvP:** separate PvP coefficients are required (Ch13 [A]). The proposed baseline halves the Astral Severance posture-broken bonus and gives Blade Rush a closing-speed check. Not in Alpha scope.

## 4. Passive pool, branches and skill tree (SWD-D3, SWD-D6)

**[A]:** three branches; four selectable passives; three ranks per ordinary skill with alternate modifiers; tree at level 10; three presets; respec rules (Ch08).

**[P] branch allocation (mirrors the approved Mage 15-node pattern):**

| Branch | Actives / advanced techniques | Passives |
|---|---|---|
| **Blade Mastery** (chain and sweep) | **Crescent Edge**, **Blade Rush**, *advanced slot BM-A3* (post-Alpha) | Honed Edge; Relentless Chain |
| **Duelist** (single-target, posture, riposte) | **Piercing Fang**, *advanced slots DU-A2, DU-A3* (post-Alpha) | Duelist's Poise; Riposte Instinct |
| **Spellblade** (astral attunement) | **Swordmaster's Focus**, *advanced slots SB-A2, SB-A3* (post-Alpha) | Arcane Temper; Astral Resonance |

Advanced techniques stay unnamed slots. Naming them is narrative and design work for the director.

**[P] selectable passive pool (six; four equipped):**

| Passive | Branch | Proposed effect | Guardrail |
|---|---|---|---|
| Honed Edge | Blade Mastery | +10 % damage on chain finishers (L4, LLLH) | |
| Relentless Chain | Blade Mastery | A completed LLLL reduces Crescent Edge and Blade Rush remaining cooldowns by 1 s | Counts toward the 30 % CDR cap [A] |
| Duelist's Poise | Duelist | +15 % posture damage against your locked target | Lock-on never extends reach [A] |
| Riposte Instinct | Duelist | The riposte window is extended by 0.2 s | **[U] SWD-U2:** changes a shared timing (0.8 s); the director may prefer a damage bonus |
| Arcane Temper | Spellblade | Piercing Fang and Crescent Edge add a neutral-arcane magical component equal to 20 % of their physical coefficient | Neutral arcane is magical, not an element [A] |
| Astral Resonance | Spellblade | +5 crit chance while at 5 / 5 Resolve | |

**[P] skill tree and points:**
- One skill point per level from level 10.
- Rank 2 and rank 3 of a signature cost one point each.
- Example ranks: Piercing Fang 200 / 215 / 230 %; Crescent Edge 160 / 172 / 184 %.
- One modifier is equipped per skill. Examples: Piercing Fang "pierce 1 extra target at −30 %"; Crescent Edge "+2 studs radius or −1 s cooldown"; Blade Rush "+1 strike at −15 % per strike".
- Passives unlock through tree investment (two points in their branch).
- **[U] SWD-U3:** skill-point economy, the beginner respec allowance and currency cost.

## 5. Unlocks, slots and level (SWD-D4, SWD-D5)

| Item | Tag | Proposal / requirement |
|---|---|---|
| Unlock levels 3 / 5 / 8 / 12, tree 10, ultimate 15 | [A] | Unchanged |
| "Class level" | [DA] → [P] | **Class level = character level** for the Alpha. Each character has exactly one class, acquired once in MQ03, with no class switching. Revisit for Awakening or specialization |
| Learn order (SWD-D5) | [P] | Piercing Fang at 3, Crescent Edge at 5, Blade Rush at 8, Swordmaster's Focus at 12. Rationale: single target first, AoE for Chapter 1 packs, then mobility, then the Resolve spender |
| Slot assignment | [A] + [P] | Safe swaps out of combat [A]. Any learned ability can go in any unlocked slot; the default places them in learn order; Astral Severance is fixed to R |
| Presets | [A] | Three free presets (post-Alpha UI) |

## 6. Resolve generation (SWD-D7)

**[A]:** Resolve 5; gained through completed chains, finishers and ripostes; no farming via empty swings, invulnerable targets or repeated targets in one strike; no restoration exploit on reconnect or loadout swap; overlapping generation bonuses remain open.

**[P] rules:**

| Event | Resolve | Condition |
|---|---|---|
| Completed chain (L4 finisher hit) | +1 | A real hit on a damageable target |
| Heavy branch finisher hit (LH, LLH, LLLH) | +1 | Same |
| Riposte hit | +1 | On the bound riposte target only (current build, #89) |
| Piercing Fang causing a posture break | +1 | Once per cast |
| Everything else | 0 | No Resolve from Crescent Edge, Blade Rush, basic L1–L3, misses, invulnerable targets or extra targets |

- **Per-strike cap:** +1, so overlapping sources never stack ([U] SWD-U4 resolves the Bible's open "overlapping bonuses").
- **Decay:** out of combat (after the 8 s combat-exit grace [A]), lose 1 Resolve every 5 s. **[U] SWD-U5:** decay or keep.
- **Reset:** zero on character switch or class change (current build).
- **Training dummies:** generate Resolve only in the Chapter 1 training grounds and Development Grounds (teaching value).
- The current build matches the first three rows (+1 finisher or riposte, labelled fixture [DA]).

## 7. Cooldown persistence (SWD-D8) and Awakening (SWD-D9)

- **[A]:** no cooldown resets via loadout swap or reconnect.
- **[P]:** cooldowns are stored per **character**, not per player session. They survive respawn, reconnect and character switching, keyed by character id. The r3 build keys them per player session, which is to change at implementation.
- **[A]:** Awakening is in Phase 7, never automatic; the HUD keeps a neutral crest until the Awakening system exists.
- **[P]:** no Swordsman Awakening work in the Christmas Alpha. Specializations and awakenings attach later as tree extensions, behind their own design gate.

## 8. Starting equipment and Chapter 1 sequencing (SWD-D10)

**Approved inputs:**
- **[A]** Classes are acquired through a Chapter 1 quest, not at creation (binding CGA-03B correction).
- **[A]** Map 1 LD-5 A / U-01 B: in **MQ03** an Aether assessment is followed by the player's own choice of Swordsman, Ranger or Mage.
- **[A]** LD-6 A: in **MQ04** the forge's three active displays give the chosen class weapon ("collect and equip the approved class weapon").
- **[A]** Class equipment export policy: starter equipment is a complete class package (weapon plus full starter armour set).
- **[A]** The tutorial direction gives equipment "only as story requires".

**[P] recommended grant sequence (no item grant has been changed):**

| Step | Grant |
|---|---|
| MQ03 | **Class only** (the existing one-time server class grant). No items |
| MQ04 | **The Swordsman class package**: WPN-001 plus ARM-001 Helmet, Chest and Legs, through the idempotent inventory grant (one transaction id per character). WPN-001 is equipped as part of the objective; equipping armour is optional |
| MQ05 | Training with the class weapon. Abilities only if the level gate allows (see C3) |

**Sequencing conflicts flagged (decisions before any grant changes):**

| Id | Conflict | Options |
|---|---|---|
| **C1** | WPN-001 requires the Swordsman class, so MQ04 must never complete before the MQ03 grant | Quest prerequisite (recommended) |
| **C2** | Classless characters carry the generic starter weapon (CGA-03B fixture). What happens to it at MQ04 is undefined | Keep it in the inventory (recommended; nothing is deleted), or replace it in the MQ04 grant |
| **C3** | Ability slot 1 unlocks at level 3, which on the **unapproved** development curve needs 314 cumulative XP. Chapter 1 quest XP is not approved, so MQ05 may happen before any ability unlocks | (a) MQ05 teaches basic combat only, and abilities are introduced at level 3 later in the chapter; (b) approved quest XP reaches level 3 before MQ05; (c) a training-only unlock in the courtyard. **[U]** |
| **C4** | The ultimate unlocks at level 15 (34,000 cumulative XP on the development curve), probably far beyond Chapter 1. Alpha players may never see Astral Severance | Accept; lower the Alpha unlock; or provide a scripted Chapter 1 demonstration. **[U]** |
| **C5** | Whether the armour is part of MQ04 or a later reward is narrative | The director decides the wording |
| **C6** | Ranger and Mage packages do not exist yet (CGA-05), but the MQ03 choice offers all three | CGA-05 dependency |
| **C7** | The Development Grounds test character receives Swordsman without the quest | Studio only; keep |

## 9. Christmas Alpha essentials versus later

| Christmas Alpha (Gate G2, "Swordsman reference experience") | Later progression |
|---|---|
| Four signatures at rank 1 plus Astral Severance (subject to C4) | Ranks 2–3, modifiers |
| Resolve generation and decay rules (§6) | Passive pool and passive slots |
| Learn order and slot unlocks 3 / 5 / 8 / 12 / 15 | Skill tree (level 10), points, respec |
| Cooldowns per character; no resets | Presets UI |
| Production animation, VFX and SFX for the five abilities (placeholders allowed until delivered) | Advanced techniques (5 unnamed slots) |
| PvE balance pass against Chapter 1 enemies | PvP coefficients and dueling balance |
| Chapter 1 class package and the MQ03–MQ05 integration (CGA-09) | Awakening and advanced specialization (Phase 7) |
| | CDR sources (30 % cap) |

## 10. Implementation impact (for a later authorized batch; not done)

The r3 ability system accepts approved entries as data. These proposals would also need:
- new hit geometries: a line box (Fang), an arc (Crescent) and a box sized per action (Astral);
- multi-strike actions (Rush);
- an authorized dash with an end-position strike origin;
- a hyperarmor window;
- a damage bonus against posture-broken targets;
- the central status scheduler for Focus;
- per-character cooldown storage;
- generation hooks for posture breaks;
- the marker names above added to EVN-ANIM-EVT-001.

All of it is behind director approval of this specification.

## 11. Decision register

| Id | Decision requested | Recommendation |
|---|---|---|
| SWD-D1 | Signature abilities §3.1–§3.4 (identity, geometry, timing, coefficients, cooldowns, costs) | Approve as development baselines |
| SWD-D2 | Astral Severance §3.5 | Approve as a development baseline |
| SWD-D3 | Passive pool §4 | Approve the pool for post-Alpha |
| SWD-D4 | Class level = character level | Approve for the Alpha |
| SWD-D5 | Learn order and slot rules §5 | Approve |
| SWD-D6 | Branch allocation and tree §4 | Approve the structure; values later |
| SWD-D7 | Resolve rules §6 | Approve |
| SWD-D8 | Per-character cooldowns §7 | Approve |
| SWD-D9 | Awakening deferred §7 | Approve |
| SWD-D10 | MQ04 class package and conflicts C1–C7 §8 | Approve the sequence; decide C3 and C4 |
| SWD-U1 | Cost or cooldown refund on an early cancel | No refund |
| SWD-U2 | Riposte Instinct timing change | Choose a damage bonus instead |
| SWD-U3 | Skill-point economy and respec | Defer to CGA-07 |
| SWD-U4 | Overlapping generation cap (+1 per strike) | Approve |
| SWD-U5 | Out-of-combat Resolve decay | Approve |
| VFX-R1 | Supply the VFX D01–D09 source record | — |
| VFX-R2 | Confirm VFX-D01-C and the second clause of VFX-02 (DEC-03) | — |
| U-MANA | Whether Swordsman abilities ever use mana (Ch06 mentions mana; the Swordsman has none specified) | No mana for the Swordsman |
