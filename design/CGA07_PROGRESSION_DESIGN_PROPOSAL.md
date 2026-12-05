# CGA-07 Character Progression — Design Proposal (EVN-PRG-001 r2)

| Field | Value |
|---|---|
| Document | EVN-PRG-001 r2 (supersedes r1, 2026-12-04) |
| Assignment | CGA-07 — Attributes, leveling and skill trees (design phase) |
| Date | 2026-12-04 |
| Status | **PROPOSED — submitted for director review. Design only. Not approved for implementation.** |
| Numbers | `docs/game-balance-studio/proposals/EVN-PRG-001-r2.json`, validated by `automation/check-progression-dataset.js`. r1's dataset is kept beside it for history. |
| Review addressed | PR #135 design review of 2026-12-04, items 1–6 (§1.2) |
| Class scope | Data for all six planned classes. **The Swordsman is the only class authorized for implementation** (CGA-05 deferred). |
| Build | No Studio changes. The build stays at the CGA-06 E4 checkpoint (v369 / 4deb09c8). |

Every value here is a **proposal** until the director approves it. *Implemented* means it exists in the development build but is not approved design. *Canonical* means it comes from the Game Design Bible or another approved document.

**Units.** "pp" means percentage points added to a percentage, for example crit chance 5 % + 0.6 pp = 5.6 %. "%" on posture, stamina regeneration and healing means a percent change of the base value.

---

## 1. What changed in r2

### 1.1 Director direction (2026-12-04)

| Direction | Where |
|---|---|
| Temporary **private Alpha level cap 5**; level 15 kept for development testing; long-term cap 30 | §2 |
| Keep the five-hour curve as a **provisional baseline for future content** | §3 |
| Compare DEX and VIT alternatives while keeping Swordsman combat and equipment scaling | §5 |
| Resolve XP migration, attribute allocation, skill ranks, respec and duplicate reward protection | §6–§9 |
| Validate Chapter 1 against the canonical quest and world specifications | §4 |
| Update the proposed Game Balance Studio dataset | §11 |
| Present P1–P14 with recommended options | §13 |

### 1.2 PR #135 review items

| # | Review item | r2 response |
|---|---|---|
| 1 | Pacing depends on content that isn't authorized (blocking) | The private Alpha is capped at 5. The five-hour plan is separated as future-content data, with the content it needs listed (§3.3) and what outdated enemies give (§3.4). |
| 2 | DEX / VIT sensitivity; units | Four-way comparison of DEX 0.1 / 0.2 pp and VIT 4 / 3 HP at levels 5 and 15. Reference parity holds in every option (§5). Units defined above. |
| 3 | Migration underspecified (blocking) | Stored format identified from the build; versioned, deterministic conversion run once; level floor; surplus; cap overflow; retroactive points; character switches, resets and reconnects; worked examples, including old levels 10 and 15; tests (§6). |
| 4 | Ranks and Swordmaster's Focus | Replacement multipliers (not compounded). Focus and Astral Severance can't be ranked. No passive purchases while passive effects are deferred (§8). |
| 5 | Reward atomicity | XP moves into the existing per-kill ledger transaction. The old award path is removed. Failure, duplicate, reconnect and concurrency tests listed (§9). |
| 6 | Chapter 1 validation; FirstSteps | Chapter 1 now uses the canonical quest XP (1,100 main), with three kill scenarios because encounter sizes are still undefined. FirstSteps stays at 250 XP unless the director approves a change (§4). |

## 2. Level caps

| Cap | Value | Applies to |
|---|---|---|
| Data maximum | **30** | Curve, tables and schema, so later content needs no migration |
| Development testing | **15** | Studio development and F8 tools; the level the ultimate unlocks (Ch08) |
| Private Alpha | **5** | The Swordsman-only private Alpha (EVN-ECO-001 D10, Dec 23–24) |

**Cap rule:** XP builds up until the bar is full: total XP = XP to reach (cap + 1) − 1. That is 3,574 XP at cap 5. After that, no more XP is granted or stored, so raising the cap later doesn't grant several levels at once. A character already above the active cap keeps its level and gains no XP (§6).

What the cap of 5 means for the Swordsman in the private Alpha:

| Item | At cap 5 |
|---|---|
| Abilities learned through levels | Piercing Fang (level 3) and Crescent Edge (level 5) |
| Blade Rush (8), Swordmaster's Focus (12), Astral Severance (15) | Not reachable through leveling. Development and F8 only. Blade Rush is also still behind the BR-09 release gate. |
| Free attribute points | 8 |
| Skill points and ranks | None (they start at level 10) |
| Respec | Always free (free below level 10) |
| Equipment | Band B1 (item level 1). B2 starts at level 6. |

## 3. Experience curve (provisional baseline for future content)

### 3.1 Curve

**`XPToNext(L) = 60 · L² + 55`**, kept as the provisional baseline. The pacing column assumes **future same-level content**: 90 kills per hour plus 1.5 Standard quests per hour, as in the approved economy model. **It does not describe the private Alpha**, which has only Chapter 1 (§4).

| Level → next | XP to next | Cumulative | Implemented dev curve | Same-level kill XP | Minutes (model) | Hours (model) |
|---|---|---|---|---|---|---|
| 1 | 115 | 115 | 80 | 25 | 3 | 0.05 |
| 2 | 295 | 410 | 234 | 35 | 5.4 | 0.14 |
| 3 | 595 | 1005 | 439 | 45 | 8.4 | 0.28 |
| 4 | 1015 | 2020 | 685 | 55 | 11.4 | 0.47 |
| 5 | 1555 | 3575 | 969 | 65 | 14.5 | 0.71 |
| 6 | 2215 | 5790 | 1285 | 75 | 17.5 | 1 |
| 7 | 2995 | 8785 | 1633 | 85 | 20.5 | 1.35 |
| 8 | 3895 | 12680 | 2008 | 95 | 23.3 | 1.73 |
| 9 | 4915 | 17595 | 2410 | 105 | 26.1 | 2.17 |
| 10 | 6055 | 23650 | 2838 | 115 | 28.8 | 2.65 |
| 11 | 7315 | 30965 | 3290 | 125 | 31.4 | 3.17 |
| 12 | 8695 | 39660 | 3765 | 135 | 33.9 | 3.74 |
| 13 | 10195 | 49855 | 4262 | 145 | 36.3 | 4.34 |
| 14 | 11815 | 61670 | 4781 | 155 | 38.6 | 4.98 |

### 3.2 Kill XP

`killXP = floor(((15 + 10 · enemyLevel) × tierPercent × levelDifferencePercent + 5000) / 10000)`

This is integer arithmetic with halves rounding up, so the server and the checker always agree. Tiers: Normal 100 %, Heavy 133 %, Elite 300 %, Boss 1000 %. Thornwolf (level 2, Normal) stays **35** and Mossling (level 3, Heavy) stays **60**.

| Enemy level compared with the player | Level-difference percent |
|---|---|
| 8 or more below | 10 |
| 5–7 below | 30 |
| 3–4 below | 70 |
| Within 2 | 100 |
| 3 above | 110 |
| 4 above | 120 |
| 5 or more above | 130 (cap) |

Eligibility, as for loot: at least 10 % of the enemy's MaxHealth dealt, or the killing blow. Each eligible player gets the full personal XP. Party rules belong to CGA-10.

### 3.3 Content needed for levels 6–15 (not authorized)

To make levels 6–15 playable at the provisional pace, assuming half the XP comes from same-level kills and half from Standard quests:

| Band | XP needed | Enemy levels needed | Same-level kills (half the XP) | Standard quests (half the XP) | Hours (model) |
|---|---|---|---|---|---|
| B2 (levels 5-10) | 15575 | 5-10 | 88 | 10 | 1.7 |
| B3 (levels 10-15) | 44075 | 10-15 | 161 | 10 | 2.82 |

Minimum content for a later cap above 5:
- **Band B2 (levels 6–10):** at least one enemy family at levels 5–10, with Normal and Heavy tiers, and one Elite; about 10 Standard quests at quest levels 5–9; B2 equipment (already in the dataset); one encounter space per 2 levels.
- **Band B3 (levels 11–15):** at least one enemy family at levels 10–15 plus one Elite and one Boss (needed for the level-15 ultimate fantasy); about 10 Standard quests at quest levels 10–14; B3 equipment (already in the dataset).
- Enemy stats by level and encounter compositions come from CGA-08. Quest definitions come from CGA-09. None of this is authorized by this proposal.

### 3.4 Why the existing enemies can't carry levels 6–15

| Enemy | Enemy level | Player level | XP per kill | Same-level enemy would give |
|---|---|---|---|---|
| Thornwolf | 2 | 5 | 25 | 65 |
| Thornwolf | 2 | 6 | 25 | 75 |
| Thornwolf | 2 | 8 | 11 | 95 |
| Thornwolf | 2 | 10 | 4 | 115 |
| Thornwolf | 2 | 11 | 4 | 125 |
| Thornwolf | 2 | 15 | 4 | 165 |
| Mossling | 3 | 5 | 60 | 65 |
| Mossling | 3 | 6 | 42 | 75 |
| Mossling | 3 | 8 | 18 | 95 |
| Mossling | 3 | 10 | 18 | 115 |
| Mossling | 3 | 11 | 6 | 125 |
| Mossling | 3 | 15 | 6 | 165 |

The level-difference rule deliberately prevents farming Chapter 1 enemies for progress past the private Alpha cap.

## 4. Chapter 1 validation (canonical specifications)

### 4.1 Sources and what they fix

| Source | What it fixes |
|---|---|
| Game Design Bible, Chapter 1 "Welcome to Lumen's Rest" (Command Center `#chapter-01`; working narrative baseline v1.0, director-authorized development) | 12 main quests, 5 optional quests, 5 discoveries. **Provisional quest XP:** MQ01 40, MQ02 50, MQ03 60, MQ04 50, MQ05 100, MQ06 70, MQ07 90, MQ08 100, MQ09 110, MQ10 80, MQ11 100, MQ12 250 (**1,100 main**); optional quests 300; discoveries 100. Three main combat encounters (MQ07 wolves, MQ08 Mosslings, MQ09 wolves) and one optional encounter (SQ05 wolf). "No new boss or grinding." 35–45 minute main path. |
| `design/CHAPTER1_DEPENDENCY_INVENTORY.md` | Encounter reservations E1 Lower Whisperwood (MQ07), E2 Mossling Grove / Great Oak (MQ08), E3 Upper Whisperwood / Watchpost (MQ09). **Compositions null; Mossling values null** (U-15, CGA-08). |
| Development build | Thornwolf level 2 (35 XP); Mossling level 3, Heavy (60 XP) |

**r2 change:** Chapter 1 keeps its **canonical provisional quest XP unchanged**. r1's size formula would have lowered the main path from 1,100 to 955 XP. The size formula (Small 0.10 / Standard 0.25 / Major 0.60 of the quest level's requirement; side quests 60 %) is kept **only for content after Chapter 1**.

Because compositions are undefined, the simulation uses three kill scenarios per encounter (wolves / Mosslings / SQ05 wolves): Low 3 / 2 / 1, Mid 4 / 3 / 2, High 6 / 4 / 3. These counts are assumptions for CGA-08 to confirm, not quest data.

### 4.2 Results

| Kill scenario | Level after MQ07 | Main path XP | Main path level | Completionist XP | Completionist level (cap 5) |
|---|---|---|---|---|---|
| Low | 3 | 1430 | 4 | 1865 | 4 |
| Mid | 3 | 1560 | 4 | 2030 | 5 |
| High | 3 | 1760 | 4 | 2265 | 5 |
| No kills at all | 3 | 1100 | 4 | 1500 | 4 |

- **Level 3 comes at MQ07 in every scenario, even with no kills at all** (quest XP alone reaches 460, and level 3 needs 410). Piercing Fang therefore always unlocks in Chapter 1, and **SWD-U7 is resolved** without depending on encounter sizes.
- **The main path always ends at level 4.**
- **Completionists reach the cap of 5** (unlocking Crescent Edge) in the Mid and High scenarios. In Low, or with no kills, they stay at level 4, about 155–520 XP short. Level 5 is a reward for optional content, which matches "optional content nonpunitive". No grinding is needed for the main path.
- Chapter 1 contains no boss, so Boss XP isn't exercised.

Mid scenario, quest by quest:

| Quest | Title | Encounter | Kills | Kill XP | Quest XP (canonical) | Cumulative | Level after |
|---|---|---|---|---|---|---|---|
| CH01-MQ01 | A New Morning | - | 0 | 0 | 40 | 40 | 1 |
| CH01-MQ02 | Where the Lanterns Burn | - | 0 | 0 | 50 | 90 | 1 |
| CH01-MQ03 | The Hunter's Oath | - | 0 | 0 | 60 | 150 | 2 |
| CH01-MQ04 | A Hunter's First Weapon | - | 0 | 0 | 50 | 200 | 2 |
| CH01-MQ05 | The Weight of a Weapon | - | 0 | 0 | 100 | 300 | 2 |
| CH01-MQ06 | Beyond the Village Walls | - | 0 | 0 | 70 | 370 | 2 |
| CH01-MQ07 | Teeth in the Thicket | E1 Thornwolf | 4 | 140 | 90 | 600 | 3 |
| CH01-MQ08 | The Forest Remembers | E2 Mossling | 3 | 180 | 100 | 880 | 3 |
| CH01-MQ09 | The Missing Patrol | E3 Thornwolf | 4 | 140 | 110 | 1130 | 4 |
| CH01-MQ10 | The Door That Should Not Exist | - | 0 | 0 | 80 | 1210 | 4 |
| CH01-MQ11 | What Was Left Behind | - | 0 | 0 | 100 | 1310 | 4 |
| CH01-MQ12 | The Unwritten | - | 0 | 0 | 250 | 1560 | 4 |

### 4.3 FirstSteps prototype quest

The implemented development quest **FirstSteps (250 XP / 50 gold) stays unchanged**. It isn't a Chapter 1 quest. It should be retired when the Chapter 1 quest registry exists (CGA-09). Any change to its reward needs explicit director approval (P5).

## 5. Attributes: DEX and VIT alternatives

### 5.1 Unchanged model

- Six attributes. Class base totals 60, automatic class growth 3.0 per level (fractions floored), 2 free points per level (8 at the Alpha cap, 28 at level 15).
- Class profiles for all six classes are unchanged from r1 (JSON `attributes.classes`). Only the Swordsman is authorized.
- Unchanged conversions:
  - PhysicalAttack = `5 + 0.5(L−1) + 0.5 · STR` (DEX for Assassin and Ranger);
  - MagicalAttack = `5 + 0.5(L−1) + 0.5 · INT`;
  - posture +0.5 % per STR above 10 (cap +30 %); stamina regeneration +0.5 % per AGI above 10 (cap +20 %); healing +1 % per WIS above 10; magical defense 0.5 · WIS;
  - MaxStamina unchanged; MaxMana flat (MP-D7); no attribute affects movement speed.

### 5.2 Options

| Option | Rule | Swordsman reference parity |
|---|---|---|
| **D-A** | Crit chance = 5 % + **0.1 pp** per DEX above 10 (cap 75 %) | Attack unchanged; crit drifts above today's flat 5 % (below) |
| **D-B** | Crit chance = 5 % + **0.2 pp** per DEX above 10 | As D-A, with twice the drift |
| **V-A** | MaxHealth = 52 + 8(L−1) + **4 · VIT** | Exact `MaxHealthFor` |
| **V-B** | MaxHealth = 64 + 9(L−1) + **3 · VIT** | Exact `MaxHealthFor` (constants re-solved) |

In every combination the Swordsman reference build (1 STR + 1 DEX per level) keeps exact `DamageFor` and `MaxHealthFor` at levels 1–30. The checker verifies this for both VIT options, so the approved equipment budget and current combat tuning stay valid.

### 5.3 Comparison

Offence index = (attack + Common weapon) × expected crit multiplier (crit damage 150 %). Survival index = effective HP after Common armour mitigation. Reference build = 100. Gear: level 5 = B1 Common (weapon 4, armour set 6); level 15 = B3 Common (weapon 9, armour set 18).

| Level | Option | Reference crit (%) | Reference expected damage vs today's build (+%) | All STR offence | All DEX offence | All DEX crit (%) | All VIT survival | All VIT offence |
|---|---|---|---|---|---|---|---|---|
| 5 | D-A + V-A | 5.6 | 0.3 | 108.9 | 91.1 | 6 | 121.6 | 90.7 |
| 5 | D-A + V-B | 5.6 | 0.3 | 108.9 | 91.1 | 6 | 116.2 | 90.7 |
| 5 | D-B + V-A | 6.2 | 0.6 | 108.7 | 91.3 | 7 | 121.6 | 90.6 |
| 5 | D-B + V-B | 6.2 | 0.6 | 108.7 | 91.3 | 7 | 116.2 | 90.6 |
| 15 | D-A + V-A | 7.1 | 1.05 | 115.9 | 83.9 | 8.5 | 141.8 | 82.8 |
| 15 | D-A + V-B | 7.1 | 1.05 | 115.9 | 83.9 | 8.5 | 131.3 | 82.8 |
| 15 | D-B + V-A | 9.2 | 2.1 | 115.1 | 84.4 | 12 | 141.8 | 82.2 |
| 15 | D-B + V-B | 9.2 | 2.1 | 115.1 | 84.4 | 12 | 131.3 | 82.2 |

Reading:
- **D-B barely helps an all-DEX build.** It moves level-15 all-DEX offence from 83.9 to 84.4, because with 150 % crit damage each pp of crit is worth only 0.5 % expected damage. It does double the reference build's drift from today's combat: +2.1 % instead of +1.05 % expected damage at level 15. Doubling DEX's crit value is therefore not worth it. DEX needs a crit-damage or precision source (equipment, passives) to be competitive, and that belongs to CGA-11.
- At the Alpha cap the drift is +0.3 % (D-A) or +0.6 % (D-B), which is negligible.
- **V-B removes about a quarter of the all-VIT survival advantage** (+42 % → +31 % at level 15; +22 % → +16 % at level 5) with exact parity. Offence is unchanged.

**Recommendation: D-A + V-B.**

Recommended option, level 5 (private Alpha):

| Build (8 free points) | STR | DEX | VIT | Attack + weapon | Crit (%) | Max HP | Offence index | Survival index |
|---|---|---|---|---|---|---|---|---|
| Reference (1 STR + 1 DEX) | 22 | 16 | 16 | 22 | 5.6 | 148 | 100 | 100 |
| All STR | 26 | 12 | 16 | 24 | 5.2 | 148 | 108.9 | 100 |
| All DEX | 18 | 20 | 16 | 20 | 6 | 148 | 91.1 | 100 |
| All VIT | 18 | 12 | 24 | 20 | 5.2 | 172 | 90.7 | 116.2 |
| STR + VIT | 22 | 12 | 20 | 22 | 5.2 | 160 | 99.8 | 108.1 |

Recommended option, level 15 (development):

| Build (28 free points) | STR | DEX | VIT | Attack + weapon | Crit (%) | Max HP | Offence index | Survival index |
|---|---|---|---|---|---|---|---|---|
| Reference (1 STR + 1 DEX) | 42 | 31 | 26 | 42 | 7.1 | 268 | 100 | 100 |
| All STR | 56 | 17 | 26 | 49 | 5.7 | 268 | 115.9 | 100 |
| All DEX | 28 | 45 | 26 | 35 | 8.5 | 268 | 83.9 | 100 |
| All VIT | 28 | 17 | 54 | 35 | 5.7 | 352 | 82.8 | 131.3 |
| STR + VIT | 42 | 17 | 40 | 42 | 5.7 | 310 | 99.3 | 115.7 |

### 5.4 Swordsman by level (recommended option)

| Level | Scope | XP to next | XP to reach | Class attributes STR/DEX/VIT/INT/AGI/WIS (before free points) | Free points | Skill points | Attack (ref.) | Max HP (ref.) | Crit % (ref., D-A) | Learned |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Private Alpha | 115 | 0 | 14/10/12/6/10/8 | 0 | 0 | 12 | 100 | 5 |  |
| 2 | Private Alpha | 295 | 115 | 15/10/13/6/10/8 | 2 | 0 | 13.5 | 112 | 5.1 |  |
| 3 | Private Alpha | 595 | 410 | 16/11/14/6/11/8 | 4 | 0 | 15 | 124 | 5.3 | PiercingFang |
| 4 | Private Alpha | 1015 | 1005 | 17/11/15/6/11/8 | 6 | 0 | 16.5 | 136 | 5.4 |  |
| 5 | Private Alpha | 1555 | 2020 | 18/12/16/6/12/8 | 8 | 0 | 18 | 148 | 5.6 | CrescentEdge |
| 6 | Development / F8 only | 2215 | 3575 | 19/12/17/6/12/8 | 10 | 0 | 19.5 | 160 | 5.7 |  |
| 7 | Development / F8 only | 2995 | 5790 | 20/13/18/6/13/8 | 12 | 0 | 21 | 172 | 5.9 |  |
| 8 | Development / F8 only | 3895 | 8785 | 21/13/19/6/13/8 | 14 | 0 | 22.5 | 184 | 6 | BladeRush |
| 9 | Development / F8 only | 4915 | 12680 | 22/14/20/6/14/8 | 16 | 0 | 24 | 196 | 6.2 |  |
| 10 | Development / F8 only | 6055 | 17595 | 23/14/21/6/14/8 | 18 | 1 | 25.5 | 208 | 6.3 |  + skill tree |
| 11 | Development / F8 only | 7315 | 23650 | 24/15/22/6/15/8 | 20 | 2 | 27 | 220 | 6.5 |  |
| 12 | Development / F8 only | 8695 | 30965 | 25/15/23/6/15/8 | 22 | 3 | 28.5 | 232 | 6.6 | SwordmastersFocus |
| 13 | Development / F8 only | 10195 | 39660 | 26/16/24/6/16/8 | 24 | 4 | 30 | 244 | 6.8 |  |
| 14 | Development / F8 only | 11815 | 49855 | 27/16/25/6/16/8 | 26 | 5 | 31.5 | 256 | 6.9 |  |
| 15 | Development / F8 only |  | 61670 | 28/17/26/6/17/8 | 28 | 6 | 33 | 268 | 7.1 | AstralSeverance |

## 6. XP migration (resolves review item 3)

### 6.1 What is stored today (read from the build, no changes)

`Character.Progression = { Level, XP, Gold, Quests }`. **XP is the remainder inside the current level**: `ProfileOps.AddXP` subtracts each requirement as levels are gained, and XP is set to 0 at MaxLevel. Each character has its own Progression. Account schema version 3, character version 1.

### 6.2 Target record

`Progression = { Level, XP (remainder, kept for compatibility), TotalXP (lifetime), CurveVersion = "PRG-r2", Attributes = { free allocation }, SkillRanks = { abilityId → rank }, RespecTokens, Respecs }`. This needs a character version bump (1 → 2) through the existing `AccountSchema` migration path.

### 6.3 Rules

1. **Once only.** Runs when a character loads without `CurveVersion`. The conversion is pure and deterministic. If the save fails or the server stops, the next load runs it again from the same stored data and gets the same result, so it can never be applied twice with different results.
2. **Lifetime XP** = sum of the old requirements for levels 1 to (Level − 1) + XP, where the old requirement is `floor(80 · L^1.55)`.
3. **New level and remainder** are worked out from lifetime XP on the new curve.
4. **Level floor.** A character is never lowered. If the new curve gives a lower level (true for every old level ≥ 5, because the new curve is steeper), the character keeps its level and **the same fraction of its current level bar**: remainder = `floor(oldXP / oldXPToNext(L) × newXPToNext(L))`; `TotalXP = XPToReach(L) + remainder`.
5. **Surplus.** No XP is lost when the floor doesn't apply. Surplus above a level becomes the remainder.
6. **Active cap.** A character above the active cap keeps its level, gains no XP and is flagged in F8. A character at the cap keeps XP up to the full bar.
7. **Retroactive points.** `2 × (Level − 1)` free attribute points and `max(0, Level − 9)` skill points, all unallocated, so nothing is chosen for the player.
8. **Character switch.** Each character migrates on its own the first time it is selected. Unselected characters stay unmigrated until loaded.
9. **Development reset (F8)** writes a fresh record that is already migrated.
10. **Reconnect.** Migration happens before the character session starts. A disconnect during it leaves stored data unchanged (rule 1).
11. **Scope.** Development and test profiles only. **The private Alpha starts on fresh data. No live persistence is authorized.**

### 6.4 Worked examples

| Stored today | Lifetime XP (old curve) | New TotalXP | New level | Remainder | Floor applied | Free points | Skill points | Active cap | Above cap | Can gain XP |
|---|---|---|---|---|---|---|---|---|---|---|
| L3 + 100 XP (old curve) | 414 | 414 | 3 | 4 | False | 4 | 0 | 15 | False | True |
| L5 + 0 XP (old curve) | 1438 | 2020 | 5 | 0 | True | 8 | 0 | 15 | False | True |
| L10 + 0 XP (old curve) | 9743 | 17595 | 10 | 0 | True | 18 | 1 | 15 | False | True |
| L10 + 1500 XP (old curve) | 11243 | 20795 | 10 | 3200 | True | 18 | 1 | 15 | False | True |
| L15 + 0 XP (old curve) | 28679 | 61670 | 15 | 0 | True | 28 | 6 | 15 | False | True |
| L10 + 0 XP (old curve) | 9743 | 17595 | 10 | 0 | True | 18 | 1 | 5 | True | False |
| L4 + 600 XP (old curve) | 1353 | 1353 | 4 | 348 | False | 6 | 0 | 5 | False | True |

The old-level-10 and old-level-15 rows show the floor: both keep their level. The level-10 character with 1,500 XP keeps 52.9 % of its bar (3,200 of 6,055). The row with active cap 5 shows a development character above the Alpha cap: kept at level 10, no XP gain.

### 6.5 Migration tests

| ID | Test |
|---|---|
| MG-01 | Running migration twice on the same stored data gives identical records |
| MG-02 | Crash after migration but before save; reload gives the same result |
| MG-03 | Already-migrated record (CurveVersion set) is left unchanged |
| MG-04 | Old level 1 / XP 0, old level at MaxLevel, and non-integer or negative XP are clamped by the existing Reconcile, then migrated |
| MG-05 | Two characters on one account; migrating one leaves the other unchanged |
| MG-06 | Retroactive points can't be granted twice (part of the once-only record) |
| MG-07 | Character above the active cap gains no XP from kills or quests, and no levels |

## 7. Attribute allocation

| Rule | Proposal |
|---|---|
| Remote | `AllocateAttributes { requestId, add = { STR = n, … } }`, server-validated |
| Values | Integers ≥ 0; keys only the six attributes; total ≤ unspent free points |
| Direction | Add only. Points return only through a respec. |
| Atomicity | One ledger transaction `alloc:<characterId>:<requestId>`. A repeated request id does nothing. |
| Refused when | In combat, dead, during a respec, or during a character switch |
| Rate limit | 4 requests per second per player |
| After commit | Derived stats recomputed on the server. A MaxHealth increase keeps the current health fraction. |
| Tests | AL-01 duplicate request id does nothing; AL-02 above unspent refused; AL-03 non-integer, negative or unknown key refused; AL-04 in combat refused; AL-05 stats match `ProgressionOps.Derived` after allocation |

## 8. Skill points and ranks (resolves review item 4)

| Rule | Proposal |
|---|---|
| Skill points | 1 per level from level 10 (6 at level 15, 21 at level 30). **None in the private Alpha.** |
| Rank multipliers | 1.00 / 1.10 / 1.20 as **replacements**: each rank's multiplier applies to the ability's base coefficient. Not compounded (rank 3 = ×1.20, not ×1.32). |
| Costs | Rank 2 = 1 point (minimum level 10); rank 3 = 2 more points (minimum level 13) |
| Unchanged by rank | Cooldowns, MP costs, timing, hitboxes and movement, so combat timing, Blade Rush safety (#86, BR-09) and the CGA-10 network gate aren't affected |
| Rankable | Piercing Fang, Crescent Edge, Blade Rush |
| Not rankable | **Swordmaster's Focus**: a self-buff (+15 pp crit, +20 % posture for 8 s) with no damage coefficient, so a damage multiplier would do nothing. It can't be ranked until a rank effect is designed and approved. **Astral Severance**: no ultimate ranks. |
| Passives | Not purchasable while passive effects are deferred (EVN-SWD-ABL-001) |
| Rank 3 modifier | Choice of alternate modifier deferred (content after the Alpha) |
| Tests | SK-01 rank purchase with insufficient points refused; SK-02 Focus or Astral rank refused; SK-03 duplicate request id does nothing; SK-04 rank-3 damage = base × 1.20 exactly |

## 9. Respec and duplicate reward protection

### 9.1 Respec

| Rule | Proposal |
|---|---|
| Price | Free below level 10; one free token at level 10; then `50 × level` gold (500 at 10, 750 at 15) |
| Private Alpha | Always free (cap 5) |
| Resets | Free attribute points and skill ranks together. Class growth and abilities learned by level are kept. Ability loadouts stay; ranks go back to 1. |
| Atomicity | One ledger transaction `respec:<characterId>:<requestId>`: gold charge, or token use, and reset together. Refused in combat. |
| Tests | RS-01 insufficient gold refused, nothing reset; RS-02 duplicate request id charges once; RS-03 token used exactly once |

### 9.2 Kill and quest rewards (resolves review item 5)

Today `EnemyService.onDeath` pays XP to every contributor through `PlayerDataService.AddXP`, **outside** the ledger. Gold and loot already go through `LootService` → `InventoryService.ApplyTransaction` with id `kill:<enemyUid>:<userId>`. The enemy uid is a per-server GUID prefix plus a sequence, so ids don't repeat across servers.

| Change | Effect |
|---|---|
| Remove the `PlayerDataService.AddXP` call from `onDeath` | Retires the separate XP award |
| `LootService` computes eligibility (already has DamageBy, MaxHealth, Killer) and adds `plan.XP` with the level-difference percent | XP, gold and loot are applied in **one** transaction under one id, each at most once |
| `ApplyTransaction` applies XP last, inside the same rollback scope | Any failure rolls back gold, items and XP together. Kill rewards are not retried, so a failure can lose a kill's reward but never duplicate it. |
| Quest turn-in keeps the `Rewarded` flag and also records `quest:<characterId>:<questId>` in the ledger | Second layer against replays |
| Level-up effects (stats, health fraction, notifications) run once after commit | No double level-up |

Tests:
- **KX-01** replaying a kill id grants nothing.
- **KX-02** failure injected after gold, before XP: nothing applied.
- **KX-03** player leaves before the enemy dies: no reward, and rejoining can't claim it.
- **KX-04** two players, one below 10 %: only the eligible player is rewarded.
- **KX-05** simultaneous kills in one frame: each rewarded once.
- **KX-06** kill during a character switch: the reward goes to the character active at death, or nobody.
- **KX-07** level-up inside the transaction recomputes stats once.
- **KX-08** the active-cap XP limit holds under repeated kills.
- **QX-01** turning a quest in twice, or after reconnecting: one reward.
- **QX-02** a failed quest reward rolls back state, gold and XP.

Party XP rules stay deferred to CGA-10.

## 10. Security requirements carried forward (unchanged)

- CGA-10 network-authority gate, including the 400 ms condition.
- BR-09 hard release gate for Blade Rush.
- Issue #86 open.
- From CGA-06: multiplayer security and persistence validation outstanding.
- No live persistence, publishing, uploads or merges authorized.
- Every new remote above (AllocateAttributes, RankSkill, Respec) is server-validated, rate-limited and idempotent. None trusts client values.

Recovery checkpoints preserved:
- E4 v369 / 4deb09c8; E3 v362 / 4c918638; E2 v359 / f95eafc8; E1 v355 / de864070;
- r8 v350 / c5f76440; r7 v343 / f7c3ffd0; r6 v340 / 88fcf068; r5 v328 / 8ee8abe0; r4 v319 / 90549568.

## 11. Game Balance Studio dataset

- **`proposals/EVN-PRG-001-r2.json`** holds every r2 table:
  - caps; curve and the implemented curve side by side;
  - content needed and outdated-enemy XP; kill XP in integer form;
  - the three Chapter 1 scenarios with canonical quest XP;
  - class profiles; DEX / VIT options and full sensitivity tables; allocation rules;
  - skills and ranks; respec; migration rules and examples; reward-atomicity tests;
  - the level 1–15 table.
- `check-progression-dataset.js` now validates r2:
  - caps 5 / 15 / 30;
  - XP table and implemented curve;
  - Thornwolf 35 and Mossling 60, plus every outdated-enemy value;
  - canonical Chapter 1 total of 1,100 in each scenario, level 3 by MQ07 even with no kills, completionists within the cap;
  - Swordsman parity for both VIT options at levels 1–30;
  - Focus and Astral not rankable, and no skill points in the private Alpha;
  - consistency of every migration example.
- Dataset `evernight-balance.json` **stays v0.2.0 / draft**. Its pending "Class Attributes" and "Level Progression" entries point to r2. Approved values move in as **v0.3.0** only after a numeric director approval.

## 12. Implementation stages (after approval only)

| Stage | Scope | Private Alpha |
|---|---|---|
| P1 | `ProgressionConfig` and `ProgressionOps` (pure); curve; caps 5 / 15 / 30; kill XP in the kill transaction (retires the old award); quest ledger key; migration | Yes |
| P2 | Attributes; allocation remote; free respec; minimal allocation panel within the UI baseline | Yes |
| P3 | Skill points, ranks (Fang, Crescent, Blade Rush), paid respec | Development / F8 only (unreachable at cap 5) |
| P4 | F8 tools (set level, set cap, migrate, reset); test suites MG, AL, SK, RS, KX, QX; full regression | Yes |

## 13. Director decisions P1–P14

| ID | Decision | Recommended option | Alternatives |
|---|---|---|---|
| P1 | Level caps | **Data 30; development 15; private Alpha 5** (director direction) | Alpha cap 6 if B2 content and combat are authorized |
| P2 | Pacing target | **About 5 h to level 15 as a provisional baseline for future content only**; not a private Alpha target | About 3.2 h (36L² + 35); about 7.2 h (96L² + 90) |
| P3 | XP curve | **`60L² + 55`**, provisional | Keep the implemented `floor(80 · L^1.55)` |
| P4 | Enemy XP and atomicity | **`15 + 10L` × tier percent × level-difference percent, integer arithmetic; 10 % eligibility; full personal XP; inside the kill transaction; old award retired** (§3.2, §9.2) | Damage-share split |
| P5 | Quest XP | **Chapter 1 keeps canonical provisional XP (1,100 / 300 / 100); size formula only after Chapter 1; FirstSteps unchanged until retired** | Apply the size formula to Chapter 1 (main path 955); change FirstSteps to 150 |
| P6 | DEX and VIT | **D-A (0.1 pp crit per DEX) + V-B (3 HP per VIT, constants 64 / 9)**; DEX's competitiveness left to CGA-11 crit-damage sources | D-A + V-A (r1); D-B + V-B; D-B + V-A |
| P7 | Reference parity | **Keep exact Swordsman parity with `DamageFor` and `MaxHealthFor`** | Re-baseline equipment and combat |
| P8 | Flat MP, no AGI movement speed, no attribute lines on gear in the Alpha | **Keep all three** | — |
| P9 | Skill points and ranks | **1 per level from 10; replacement multipliers 1.00 / 1.10 / 1.20; costs 1 / 2; Focus and Astral not rankable; no passive purchases** | Rank effects on cooldowns; Focus duration ranks (needs design) |
| P10 | Respec | **Free below 10, one token at 10, then 50 × level gold; resets attributes and ranks together; ledger-keyed** | Separate attribute and skill respecs |
| P11 | Alpha implementation scope | **Stages P1, P2 and P4 for the Swordsman; P3 built for development and F8 only. Blade Rush, Focus and Astral not reachable through leveling in the private Alpha** | Implement P1–P4 in full; or a temporary Alpha-only early unlock (would change approved Ch08 unlock levels; not recommended) |
| P12 | Six-class profiles | **Design reference only; re-tune when each class is authorized** | — |
| P13 | Migration | **As §6: once-only versioned conversion, level floor with bar fraction kept, retroactive unallocated points, development profiles only, private Alpha on fresh data** | Reset development progression instead |
| P14 | Dataset integration | **Keep v0.2.0 / draft; v0.3.0 only after numeric director approval** | — |

## 14. Status

| Status | Value |
|---|---|
| Design | r2 submitted for director review |
| Implementation | Not started; not authorized |
| Studio | No changes; build stays at E4 v369 / 4deb09c8 (read-only inspection of the stored format and reward path only) |
| QA | Not applicable (design). Dataset check passes (implementer-reported). |
| Merge / publication | None |
