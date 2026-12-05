# CGA-07 Character Progression — Design Proposal (EVN-PRG-001 r1)

| Field | Value |
|---|---|
| Document | EVN-PRG-001 r1 |
| Assignment | CGA-07 — Character progression (design phase) |
| Date | 2026-12-04 |
| Status | **PROPOSED — submitted for director review. Design only. Not approved for implementation.** |
| Numbers | `docs/game-balance-studio/proposals/EVN-PRG-001-r1.json` (validated by `automation/check-progression-dataset.js`) |
| Class scope | Architecture supports all six planned classes. **Swordsman is the only class authorized for implementation** (CGA-05 deferred). |
| Build | No Studio changes. Current Studio build stays at the CGA-06 E4 checkpoint (v369). |

Every value in this document is a **proposal** until the director approves it. Values marked *implemented* exist in the development build but are not approved design. Values marked *approved* come from an approved document, cited each time.

---

## 1. Purpose and scope

CGA-07 defines how a character grows from level 1 to the Alpha content cap at level 15:

1. Character attributes and stat allocation (§4).
2. Experience curve and leveling progression (§3).
3. Skill points and ability unlocks (§5).
4. Equipment stat scaling (§6).
5. Enemy and quest experience rewards (§3.3–3.5).
6. Progression pacing for levels 1–15 (§3.2, §7).
7. Integration with Game Balance Studio (§9).

Out of scope here:
- enemy stats by level, which belong to CGA-08 (enemy AI and bosses);
- quest content beyond Chapter 1's reward sizes (CGA-09, quests and dungeons);
- party XP sharing and anti-abuse in groups (CGA-10, multiplayer and persistence);
- item attribute lines and final tuning (CGA-11, balancing and Alpha QA);
- implementation, which waits for approval.

## 2. Sources and constraints

| Source | What it fixes | Status |
|---|---|---|
| Combat Design Bible Ch08 (abilities and progression) | Unlocks at levels 3 / 5 / 8 / 12 (slots), 10 (skill tree), 15 (ultimate); three branches per class; three ranks per skill with alternate modifiers; 4 actives, 4 passives, 1 ultimate; three free presets; respec with currency after a beginner allowance; CDR cap 30 % | Approved |
| Combat Design Bible Ch09 (stats) | Six attributes and their roles: STR physical attack and posture, DEX precision and crit, VIT health, INT magic and mana, AGI speed and stamina recovery, WIS healing, resistance and mana recovery. Crit 5 % / 150 %, caps 75 % / 250 %. Mitigation `DEF / (DEF + 100)`, cap 80 %. Attack-speed cap 40 %. Exact attribute conversions were left open. | Approved (conversions open) |
| Universal MP, MP-D7 | Flat class MP, no INT or level scaling | Approved |
| EVN-SWD-ABL-001 r2 | Swordsman learn levels Fang 3, Crescent 5, Blade Rush 8, Focus 12, Astral 15. Skill-point economy, rank values and respec price deferred to CGA-07. Ranks 2–3 and passives post-Alpha. SWD-U7: if Chapter 1 XP does not reach level 3, no ability appears in Chapter 1. | Approved baseline |
| EVN-ECO-001 r1 | Equipment stat budget from `DamageFor(iL)` and `MaxHealthFor(iL)`; gold-model assumptions 90 kills / h, 1.5 main quests / h, 2 h per band; loot eligibility ≥ 10 % HP or killing blow. Asks for the gold model to be re-run once CGA-07 pacing is approved. | Approved |
| Game Balance Studio dataset v0.2.0 | `formula.attributeCoefficient` 0.5 (proposed); "Class Attributes" and "Level Progression" pending with no approved values | Proposed |
| Development build (`Config`, `CombatStats`, `AbilityDefs`) | MaxLevel 30; `XPToNext = floor(80 · L^1.55)`; `DamageFor = 12 + 1.5(L−1)`; `MaxHealthFor = 100 + 12(L−1)`; `MaxStaminaFor = 100 + 4(L−1)`; Thornwolf L2 35 XP; Mossling L3 60 XP; FirstSteps quest 250 XP | Implemented, not approved |

Design constraints followed by this proposal:

- **Keep what is already tuned.** The approved equipment budget and the current Swordsman combat tuning both depend on `DamageFor` and `MaxHealthFor`. The proposal keeps them exactly for the Swordsman reference build (§4.4).
- **Movement safety.** AGI does not change movement speed, so the accepted movement and Blade Rush safety work (#86) is not reopened.
- **MP-D7.** INT does not raise MP.
- **Server authority.** All XP, allocation and respec changes happen on the server inside the existing reward transaction framework.
- **Six-class architecture, one class implemented.** Every class uses the same data shape. Only the Swordsman's data is used in the build.

## 3. Experience and leveling

### 3.1 Level cap

- **MaxLevel stays 30** in the data, so later content needs no migration.
- **Alpha content cap: level 15.** This is the level the ultimate unlocks (Ch08) and the end of equipment band B3.
- XP earned at the cap is kept, up to one level's requirement, and applies when the cap rises.

### 3.2 XP curve

Proposed: **`XPToNext(L) = 60 · L² + 55`**.

Why a quadratic: kill XP grows linearly with enemy level (§3.3), so a quadratic requirement makes the time per level grow roughly linearly. That gives a smooth pacing slope, from about 3 minutes for the first level to about 39 minutes for level 14 → 15. The implemented development curve `floor(80 · L^1.55)` reaches level 15 in about 2 hours, which is too fast for 3 bands of 2 hours each.

Pacing model (same assumptions as the approved economy model): solo active play, 90 same-level kills per hour, plus 1.5 Standard quests per hour.

<!-- pacing -->
| Level → next | XP to next | Cumulative | Dev curve (implemented) | Same-level kill XP | Kills if kills only | Minutes | Hours (cumulative) |
|---|---|---|---|---|---|---|---|
| 1 | 115 | 115 | 80 | 25 | 4.6 | 3 | 0.05 |
| 2 | 295 | 410 | 234 | 35 | 8.4 | 5.4 | 0.14 |
| 3 | 595 | 1005 | 439 | 45 | 13.2 | 8.4 | 0.28 |
| 4 | 1015 | 2020 | 685 | 55 | 18.5 | 11.4 | 0.47 |
| 5 | 1555 | 3575 | 969 | 65 | 23.9 | 14.5 | 0.71 |
| 6 | 2215 | 5790 | 1285 | 75 | 29.5 | 17.5 | 1 |
| 7 | 2995 | 8785 | 1633 | 85 | 35.2 | 20.5 | 1.35 |
| 8 | 3895 | 12680 | 2008 | 95 | 41 | 23.3 | 1.73 |
| 9 | 4915 | 17595 | 2410 | 105 | 46.8 | 26.1 | 2.17 |
| 10 | 6055 | 23650 | 2838 | 115 | 52.7 | 28.8 | 2.65 |
| 11 | 7315 | 30965 | 3290 | 125 | 58.5 | 31.4 | 3.17 |
| 12 | 8695 | 39660 | 3765 | 135 | 64.4 | 33.9 | 3.74 |
| 13 | 10195 | 49855 | 4262 | 145 | 70.3 | 36.3 | 4.34 |
| 14 | 11815 | 61670 | 4781 | 155 | 76.2 | 38.6 | 4.98 |

Totals: **61,670 XP and about 5.0 hours of active play to reach level 15.** By band: B1 (levels 1–5) about 0.7 h; B2 (6–10) about 1.9 h; B3 (11–15) about 2.3 h of active play. Chapter 1 quest content front-loads B1 (§3.5), so real players will reach level 5 near the end of Chapter 1.

Beyond the Alpha cap (data only, not tuned):

<!-- pacing_late -->
| Level → next | XP to next | Cumulative | Dev curve |
|---|---|---|---|
| 15 | 13555 | 75225 | 5321 |
| 20 | 24055 | 173300 | 8311 |
| 25 | 37555 | 332875 | 11746 |
| 29 | 50515 | 514895 | 14784 |

Alternatives for the pacing target (decision P2):

| Option | Curve | Time to 15 | Effect |
|---|---|---|---|
| A (recommended) | `60 · L² + 55` | ≈ 5 h | Matches EVN-ECO-001's 2 h per band within B2–B3; level 3 in Chapter 1 |
| B — faster | `36 · L² + 35` | ≈ 3.2 h | Shorter Alpha loop; B3 gear worn for less time; Chapter 1 main path ends at level 5 |
| C — slower | `96 · L² + 90` | ≈ 7.2 h | Needs more content than the private Alpha has; Chapter 1 main path still ends at level 4 because quest XP scales with the curve, but kills count for less |

### 3.3 Enemy XP

Proposed: **`killXP = round((15 + 10 · enemyLevel) × tier × levelDifference)`**.

| Tier | Multiplier | Note |
|---|---|---|
| Normal | 1.00 | Thornwolf L2 = **35** (unchanged from the build) |
| Heavy | 1.33 | Mossling L3 = **60** (unchanged from the build) |
| Elite | 3.00 | Same multiplier as approved elite gold |
| Boss | 10.00 | Same multiplier as approved boss gold |

Level-difference multiplier (player level compared with the enemy's level):

| Enemy compared with player | Multiplier |
|---|---|
| 8 or more levels below | 0.10 |
| 5–7 below | 0.30 |
| 3–4 below | 0.70 |
| Within 2 levels | 1.00 |
| 3 above | 1.10 |
| 4 above | 1.20 |
| 5 or more above | 1.30 (cap) |

### 3.4 Eligibility and delivery (fixes finding F2)

- **Eligibility** is the same as loot (EVN-ECO-001 §4.1): a player must have dealt at least 10 % of the enemy's MaxHealth or the killing blow. Today the build gives full XP to every contributor, even a single hit. This is finding F2.
- **Each eligible player gets the full amount.** There is no party split until CGA-10 defines groups.
- **Delivery:** XP joins the kill reward transaction, keyed `kill:<enemyUid>:<userId>`. It is therefore atomic with the gold and loot, and can't be applied twice.

### 3.5 Quest XP and Chapter 1

Proposed: **`questXP = round5(size × XPToNext(questLevel))`**; side quests get 60 % of the same size.

| Size | Fraction of the quest level's requirement | Use |
|---|---|---|
| Small | 0.10 | Talk, travel, tutorial steps |
| Standard | 0.25 | Normal objectives, combat quests |
| Major | 0.60 | Chapter finales, boss quests |

The implemented FirstSteps quest (250 XP) would become 150 XP under these rules (Standard, quest level 2).

Chapter 1 simulation (main path only; kill counts are assumptions, not quest data):

<!-- ch1 -->
| Quest | Title | Size | Quest level | Kills assumed | Kill XP | Quest XP | Cumulative | Level after |
|---|---|---|---|---|---|---|---|---|
| CH01-MQ01 | A New Morning | Small | 1 | - | 0 | 10 | 10 | 1 |
| CH01-MQ02 | Where the Lanterns Burn | Small | 1 | - | 0 | 10 | 20 | 1 |
| CH01-MQ03 | The Hunter's Oath | Standard | 1 | - | 0 | 30 | 50 | 1 |
| CH01-MQ04 | A Hunter's First Weapon | Small | 1 | - | 0 | 10 | 60 | 1 |
| CH01-MQ05 | The Weight of a Weapon | Standard | 1 | - | 0 | 30 | 90 | 1 |
| CH01-MQ06 | Beyond the Village Walls | Standard | 2 | - | 0 | 75 | 165 | 2 |
| CH01-MQ07 | Teeth in the Thicket | Standard | 2 | 6 x Thornwolf | 210 | 75 | 450 | 3 |
| CH01-MQ08 | The Forest Remembers | Standard | 2 | 4 x Mossling | 240 | 75 | 765 | 3 |
| CH01-MQ09 | The Missing Patrol | Standard | 2 | 6 x Thornwolf | 210 | 75 | 1050 | 4 |
| CH01-MQ10 | The Door That Should Not Exist | Standard | 3 | - | 0 | 150 | 1200 | 4 |
| CH01-MQ11 | What Was Left Behind | Small | 3 | - | 0 | 60 | 1260 | 4 |
| CH01-MQ12 | The Unwritten | Major | 3 | - | 0 | 355 | 1615 | 4 |

Results:
- **Level 3 is reached during MQ07**, the first combat quest. Piercing Fang therefore unlocks in Chapter 1, and **SWD-U7 is resolved**.
- The main path ends at **level 4** (1,615 XP).
- With the 5 side quests (Standard, quest level 2, 45 XP each) and 10 optional Thornwolf kills, the player ends Chapter 1 at **level 5**, which unlocks Crescent Edge.
- Blade Rush (level 8) is not reached in Chapter 1. This is consistent with SWD-U7.

## 4. Attributes and stat allocation

### 4.1 Model

- Six attributes: **STR, DEX, VIT, INT, AGI, WIS** (Ch09).
- Each class has a **level-1 base totalling 60** and **automatic class growth of 3.0 points per level**. Fractional growth is floored when applied, so the stored value is exact.
- The player gets **2 free points per level** (28 by level 15), placed in any attribute.
- Free points can be reset only through a respec (§5.5).
- No attribute requirements on equipment in the Alpha.

### 4.2 Class profiles (six-class architecture)

<!-- profiles -->
| Class | Role | STR | DEX | VIT | INT | AGI | WIS | +STR/lv | +DEX/lv | +VIT/lv | +INT/lv | +AGI/lv | +WIS/lv | Physical attack from | Reference free points / level | Implementation |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Swordsman | Balanced melee DPS | 14 | 10 | 12 | 6 | 10 | 8 | 1 | 0.5 | 1 | 0 | 0.5 | 0 | STR | 1 STR + 1 DEX | Yes |
| Guardian | Tank and protection | 12 | 6 | 16 | 6 | 8 | 12 | 1 | 0 | 1.5 | 0 | 0 | 0.5 | STR | 1 VIT + 1 STR | No (design reference) |
| Assassin | Burst DPS and mobility | 8 | 14 | 8 | 6 | 16 | 8 | 0.5 | 1 | 0.5 | 0 | 1 | 0 | DEX | 1 DEX + 1 AGI | No (design reference) |
| Mage | Magical ranged DPS | 6 | 8 | 8 | 14 | 10 | 14 | 0 | 0 | 0.5 | 1 | 0.5 | 1 | STR | 1 INT + 1 WIS | No (design reference) |
| Ranger | Physical ranged DPS | 8 | 14 | 10 | 6 | 14 | 8 | 0.5 | 1 | 0.5 | 0 | 1 | 0 | DEX | 1 DEX + 1 AGI | No (design reference) |
| Cleric | Healing and support | 6 | 6 | 12 | 12 | 8 | 16 | 0 | 0 | 1 | 0.5 | 0.5 | 1 | STR | 1 WIS + 1 VIT | No (design reference) |

Mage and Cleric deal magical damage from INT; their physical attack column only matters for basic melee. The non-Swordsman rows are **design reference only**: they prove the data shape works for every class and will be re-tuned when each class is authorized.

### 4.3 Conversions (proposed answers to Ch09's open conversions)

| Derived stat | Proposed formula | Cap |
|---|---|---|
| Level power | `5 + 0.5 · (level − 1)` | — |
| PhysicalAttack | `levelPower + 0.5 · physAttr` (STR for Swordsman and Guardian; DEX for Assassin and Ranger). 0.5 = dataset `attributeCoefficient`. | — |
| MagicalAttack | `levelPower + 0.5 · INT` | — |
| MaxHealth | `52 + 8 · (level − 1) + 4 · VIT` | — |
| MaxStamina | Unchanged: `100 + 4 · (level − 1)` | — |
| Crit chance | `5 % + 0.1 % per DEX above 10` | 75 % (Ch09) |
| Posture damage | `+0.5 % per STR above 10` | +30 % |
| Stamina regeneration | `+0.5 % per AGI above 10` | +20 % |
| Healing power | `+1 % per WIS above 10` (no healer in the Alpha) | — |
| Magical defense | `0.5 · WIS` | Mitigation cap 80 % (Ch09) |
| MaxMana | Unchanged: flat class value (MP-D7) | — |
| Movement speed | **No attribute affects it** | — |
| Crit damage, attack speed, CDR | No attribute source in the Alpha; equipment and passives only (Ch08, Ch09 caps apply) | 250 % / 40 % / 30 % |

### 4.4 Reference-build parity

The Swordsman **reference build** puts 1 free point into STR and 1 into DEX each level. At every level from 1 to 30 it produces **exactly** the implemented values:

- PhysicalAttack = `DamageFor(L)` = `12 + 1.5(L − 1)`;
- MaxHealth = `MaxHealthFor(L)` = `100 + 12(L − 1)`.

`check-progression-dataset.js` verifies this for every level. As a result:
- the approved equipment budget (EVN-ECO-001), which is derived from `DamageFor` and `MaxHealthFor`, stays valid;
- the current enemy tuning and the accepted Swordsman combat checkpoint are unchanged for a player who follows the reference build;
- the attribute system only adds variation around a known baseline.

Swordsman by level (class growth, before free points; reference stats include free points):

<!-- levels -->
| Level | XP to next | XP to reach | Hours to reach | Class attributes STR/DEX/VIT/INT/AGI/WIS (before free points) | Free points | Skill points | Attack (reference) | Max HP (reference) | Max stamina | Crit % (reference) | Gear band | Unlock |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 115 | 0 | 0 | 14/10/12/6/10/8 | 0 | 0 | 12 | 100 | 100 | 5 | B1 (iL1) |  |
| 2 | 295 | 115 | 0.05 | 15/10/13/6/10/8 | 2 | 0 | 13.5 | 112 | 104 | 5.1 | B1 (iL1) |  |
| 3 | 595 | 410 | 0.14 | 16/11/14/6/11/8 | 4 | 0 | 15 | 124 | 108 | 5.3 | B1 (iL1) | Ability slot 1 + Piercing Fang |
| 4 | 1015 | 1005 | 0.28 | 17/11/15/6/11/8 | 6 | 0 | 16.5 | 136 | 112 | 5.4 | B1 (iL1) |  |
| 5 | 1555 | 2020 | 0.47 | 18/12/16/6/12/8 | 8 | 0 | 18 | 148 | 116 | 5.6 | B1 (iL1) | Slot 2 + Crescent Edge |
| 6 | 2215 | 3575 | 0.71 | 19/12/17/6/12/8 | 10 | 0 | 19.5 | 160 | 120 | 5.7 | B2 (iL6) |  |
| 7 | 2995 | 5790 | 1 | 20/13/18/6/13/8 | 12 | 0 | 21 | 172 | 124 | 5.9 | B2 (iL6) |  |
| 8 | 3895 | 8785 | 1.35 | 21/13/19/6/13/8 | 14 | 0 | 22.5 | 184 | 128 | 6 | B2 (iL6) | Slot 3 + Blade Rush |
| 9 | 4915 | 12680 | 1.73 | 22/14/20/6/14/8 | 16 | 0 | 24 | 196 | 132 | 6.2 | B2 (iL6) |  |
| 10 | 6055 | 17595 | 2.17 | 23/14/21/6/14/8 | 18 | 1 | 25.5 | 208 | 136 | 6.3 | B2 (iL6) | Skill tree (first skill point) |
| 11 | 7315 | 23650 | 2.65 | 24/15/22/6/15/8 | 20 | 2 | 27 | 220 | 140 | 6.5 | B3 (iL11) |  |
| 12 | 8695 | 30965 | 3.17 | 25/15/23/6/15/8 | 22 | 3 | 28.5 | 232 | 144 | 6.6 | B3 (iL11) | Slot 4 + Swordmaster's Focus |
| 13 | 10195 | 39660 | 3.74 | 26/16/24/6/16/8 | 24 | 4 | 30 | 244 | 148 | 6.8 | B3 (iL11) |  |
| 14 | 11815 | 49855 | 4.34 | 27/16/25/6/16/8 | 26 | 5 | 31.5 | 256 | 152 | 6.9 | B3 (iL11) |  |
| 15 |  | 61670 | 4.98 | 28/17/26/6/17/8 | 28 | 6 | 33 | 268 | 156 | 7.1 | B3 (iL11) | Ultimate: Astral Severance |

### 4.5 Build comparison at level 15

Level 15 Swordsman wearing B3 Common gear (weapon AD 9, armour set defense 18). The offence index includes crit; the survival index uses effective HP after armour mitigation. Reference build = 100.

<!-- builds -->
| Build (28 free points) | STR | DEX | VIT | Attack incl. B3 weapon | Crit % | Posture dmg +% | Max HP | Offence index | Survival index |
|---|---|---|---|---|---|---|---|---|---|
| Reference (1 STR + 1 DEX per level) | 42 | 31 | 26 | 42 | 7.1 | 16 | 268 | 100 | 100 |
| All STR | 56 | 17 | 26 | 49 | 5.7 | 23 | 268 | 116 | 100 |
| All VIT | 28 | 17 | 54 | 35 | 5.7 | 9 | 380 | 83 | 142 |
| All DEX | 28 | 45 | 26 | 35 | 8.5 | 9 | 268 | 84 | 100 |
| STR + VIT | 42 | 17 | 40 | 42 | 5.7 | 16 | 324 | 99 | 121 |

Reading:
- Free points move a level-15 Swordsman by **about −17 % to +16 % offence** or **up to +42 % survival**. That is a visible choice that doesn't break encounters tuned for the reference build.
- **All DEX is weak** in the Alpha (+0.1 % crit per point). That is deliberate while crit damage has no attribute source. Decision P6 asks whether to raise DEX's value (for example 0.2 % per point).
- VIT's 4 HP per point is the strongest single line. P6 also covers lowering it to 3 if survival builds prove too safe in playtest.

### 4.6 Other classes at levels 1 and 15 (reference build, design reference only)

<!-- classes -->
| Class | Level | STR | DEX | VIT | INT | AGI | WIS | Phys. attack | Magic attack | Max HP | Crit % |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Swordsman | 1 | 14 | 10 | 12 | 6 | 10 | 8 | 12 | 8 | 100 | 5 |
| Swordsman | 15 | 42 | 31 | 26 | 6 | 17 | 8 | 33 | 15 | 268 | 7.1 |
| Guardian | 1 | 12 | 6 | 16 | 6 | 8 | 12 | 11 | 8 | 116 | 5 |
| Guardian | 15 | 40 | 6 | 51 | 6 | 8 | 19 | 32 | 15 | 368 | 5 |
| Assassin | 1 | 8 | 14 | 8 | 6 | 16 | 8 | 12 | 8 | 84 | 5.4 |
| Assassin | 15 | 15 | 42 | 15 | 6 | 44 | 8 | 33 | 15 | 224 | 8.2 |
| Mage | 1 | 6 | 8 | 8 | 14 | 10 | 14 | 8 | 12 | 84 | 5 |
| Mage | 15 | 6 | 8 | 15 | 42 | 17 | 42 | 15 | 33 | 224 | 5 |
| Ranger | 1 | 8 | 14 | 10 | 6 | 14 | 8 | 12 | 8 | 92 | 5.4 |
| Ranger | 15 | 15 | 42 | 17 | 6 | 42 | 8 | 33 | 15 | 232 | 8.2 |
| Cleric | 1 | 6 | 6 | 12 | 12 | 8 | 16 | 8 | 11 | 100 | 5 |
| Cleric | 15 | 6 | 6 | 40 | 19 | 15 | 44 | 15 | 21.5 | 324 | 5 |

All damage classes reach the same primary attack (33) at level 15 on their reference builds; the Guardian and Cleric trade attack for health. Class identity beyond these numbers (ranges, armour, abilities) belongs to each class's own specification.

## 5. Skill points, ability unlocks and respec

### 5.1 Ability unlocks (approved levels, proposed rules)

- Abilities are **learned automatically** at their approved level (Ch08, EVN-SWD-ABL-001), at rank 1, at no cost.
- The ability-slot unlocks stay at 3 / 5 / 8 / 12; the ultimate at 15.
- Skill points do not gate rank 1 of any ability, so a player can never "miss" an ability.

### 5.2 Skill points

| Rule | Proposed value |
|---|---|
| First skill point | Level 10 (the approved skill-tree unlock) |
| Points per level | 1 |
| Total at level 15 | 6 |
| Total at level 30 | 21 |

### 5.3 Ranks

| Rank | Cost | Minimum level | Coefficient multiplier | Other effect |
|---|---|---|---|---|
| 1 | Free (learned) | Unlock level | 1.00 | — |
| 2 | 1 point | 10 | 1.10 | — |
| 3 | 2 points | 13 | 1.20 | Unlocks one alternate modifier (content post-Alpha) |

- Ranks change only the damage coefficient. **Cooldowns, MP costs, timing and hitboxes stay the same**, so the accepted combat timing, Blade Rush safety and the CGA-10 network gates are not affected.
- Full rank 3 on one ability costs 3 points. With 6 points by level 15, a player can take two abilities to rank 3, or spread rank 2 across six.
- The ultimate has no ranks in the Alpha.

### 5.4 Passives

- Four passive slots (Ch08), 1 point each, from the six Swordsman passive baselines in EVN-SWD-ABL-001 §5.
- Passive values remain post-Alpha (EVN-SWD-ABL-001). The point cost is set here so the economy is complete.
- Players may spend points across branches.

### 5.5 Presets and respec

- Three free presets (Ch08) store ability loadouts. They do not store attribute or skill-point allocations.
- Respec resets **both attributes and skill points** at once.

| Rule | Proposed value |
|---|---|
| Below level 10 | Free, unlimited |
| At level 10 | One free respec token |
| After that | `50 × level` gold: 500 at level 10, 750 at level 15 |

At level 15 a respec costs 750 gold. That is roughly 4 to 5 standard main quests' gold at quest level 11–15 (`round(20 + 12 · Lq)`, approved). It is noticeable but not punishing. The respec gold sink should be added to the economy model when it is re-run (§8).

## 6. Equipment stat scaling

- **Unchanged.** The approved EVN-ECO-001 rules stay:
  - weapon AD = `round(0.35 × DamageFor(iL) × rarity)`;
  - armour set defense = `round((5 + 1.2 · iL) × rarity)`;
  - Rare-or-better chest HP = `round(0.04 × MaxHealthFor(iL) × rarity)`.
- Because the reference build matches `DamageFor` and `MaxHealthFor` (§4.4), a Common weapon stays at about a quarter of total attack at every band start:

<!-- gear -->
| Band start level | Character attack (reference) | Common weapon AD | Weapon share of total attack |
|---|---|---|---|
| 1 | 12 | 4 | 0.25 |
| 6 | 19.5 | 7 | 0.264 |
| 11 | 27 | 9 | 0.25 |
| 16 | 34.5 | 12 | 0.258 |
| 21 | 42 | 15 | 0.263 |
| 26 | 49.5 | 17 | 0.256 |

- Level requirement = item level (band start), as approved.
- **Attribute lines on equipment** (for example "+3 STR") are deferred to CGA-11, so the Alpha's balance has one fewer moving part (P8).

## 7. Pacing summary, levels 1–15

| Milestone | Level | Active play (model) | Content |
|---|---|---|---|
| First ability (Piercing Fang) | 3 | ≈ 0.14 h; in practice during Chapter 1 MQ07 | Chapter 1 |
| Crescent Edge | 5 | ≈ 0.5 h; end of Chapter 1 with side content | Chapter 1 |
| Band B2 gear | 6 | ≈ 0.7 h | After Chapter 1 |
| Blade Rush | 8 | ≈ 1.35 h | Post-Chapter 1 content (not authorized yet) |
| Skill tree | 10 | ≈ 2.2 h | — |
| Band B3 gear | 11 | ≈ 2.65 h | — |
| Swordmaster's Focus | 12 | ≈ 3.2 h | — |
| Ultimate, Alpha cap | 15 | ≈ 5.0 h | — |

Note for the private Swordsman-only Alpha (EVN-ECO-001 D10): Chapter 1 is the only story content planned. Levels above 5 will come only from repeatable kills unless more content is authorized. A player farming same-level enemies with no quests needs about 5.5 hours from level 5 to 15. The director may want a temporary Alpha cap (decision P11).

## 8. Dependencies and follow-ups

| Item | Owner | What CGA-07 needs from it |
|---|---|---|
| CGA-08 enemy AI and bosses | Next assignment | Enemy level, tier and HP per level, using §3.3's tiers. Enemy damage is scaled against the reference build. |
| CGA-09 quests | Later | Quest levels and sizes for chapters after Chapter 1; this proposal supplies the formula. |
| CGA-10 multiplayer and persistence | Gate | Party XP split and anti-feeding; until then, full personal XP with the 10 % eligibility rule. |
| CGA-11 balancing and Alpha QA | Later | Attribute lines on gear; final tuning of these values from playtests. |
| EVN-ECO-001 gold model | Re-run | Re-run with the approved pacing (≈ 5 h to 15) and the respec gold sink. |
| Chapter 1 quest data | Content | Confirm kill counts used in the §3.5 simulation. |

## 9. Game Balance Studio integration

- The full numbers live in **`docs/game-balance-studio/proposals/EVN-PRG-001-r1.json`**, generated from one model so the tables in this document and the JSON can't drift.
- **`automation/check-progression-dataset.js`** checks the proposal:
  - the XP table matches the formula and rises every level;
  - kill XP keeps Thornwolf 35 and Mossling 60;
  - every class has a base total of 60 and growth of 3.0 per level;
  - the Swordsman reference build matches `DamageFor` and `MaxHealthFor` at every level;
  - skill-point totals, rank costs and caps match the rules.
- The dataset's **"Class Attributes"** and **"Level Progression"** entries now point to the proposal. They still state that no values are approved. **The dataset version and status are not changed.**
- **On approval:** move the approved values into the dataset as version **0.3.0**, add them to the Studio page, and extend `check-balance-parity.js` to the new fields (P14).

## 10. Implementation architecture (for after approval)

Swordsman only. Data for the other classes is loaded but not selectable.

| Module | Change |
|---|---|
| `Shared.ProgressionConfig` (new) | Curve, rewards, class profiles, conversions, skill-point and respec rules from the approved dataset |
| `Lib.ProgressionOps` (new, pure) | `XPToNext`, `KillXP`, `QuestXP`, `AttributesAt`, `Derived`, `SkillPointsAt`, `RespecCost`, all unit-testable |
| Character record | `Progression = { Attributes = {free allocation}, SkillPoints, Skills = {id → rank}, RespecTokens, Respecs }` (schema bump with migration) |
| `CombatStats.Base` | `Base(level, classProfile, attributes)` instead of the fixed `Config` curves |
| `EnemyService` / reward transaction | XP joins `plan.XP` in the kill transaction; 10 % eligibility; level-difference multiplier |
| `QuestService` | Quest XP from size and quest level |
| Remotes | `AllocateAttributes`, `RankSkill`, `Respec`: server-validated, rate-limited, idempotent |
| UI | Minimal allocation and skill panels within the existing UI baseline (UI is on hold, so the smallest possible change) |
| Migration | Existing characters receive their retroactive free points and skill points unallocated; XP kept, level recomputed with the new curve, never lowered (P13) |

Stages: **P1** data, curve and rewards → **P2** attributes → **P3** skill points, ranks and respec → **P4** F8 dev tools, test checklist and full regression. Each stage is a separate checkpoint for review.

## 11. Director decisions

| ID | Decision | Recommendation | Alternatives |
|---|---|---|---|
| P1 | Level cap | MaxLevel 30 in data; Alpha content cap 15 | Data cap 15 |
| P2 | Pacing target to level 15 | ≈ 5 h active play (option A) | ≈ 3.2 h (B); ≈ 7.2 h (C) |
| P3 | XP curve | `60 · L² + 55` | Keep the development curve `floor(80 · L^1.55)` |
| P4 | Enemy XP | `15 + 10L` × tier (1 / 1.33 / 3 / 10) × level difference; 10 % eligibility; full personal XP; in the kill transaction | Split XP by damage share |
| P5 | Quest XP and Chapter 1 sizes | Small 0.10 / Standard 0.25 / Major 0.60 of the quest level's requirement; side 60 %; Chapter 1 classification as in §3.5 | Flat XP per quest |
| P6 | Attributes and conversions | §4.3 as written (60 base, 3 growth, 2 free per level; DEX 0.1 % crit, VIT 4 HP) | DEX 0.2 % crit; VIT 3 HP |
| P7 | Reference-build parity | Keep exact parity with `DamageFor` / `MaxHealthFor` | Re-tune equipment and enemies instead |
| P8 | MP-D7, no AGI movement speed, no attribute lines on gear in the Alpha | Keep all three | — |
| P9 | Skill points and ranks | 1 per level from 10; rank 2 = 1 point (level 10), rank 3 = 2 points (level 13); ×1.10 / ×1.20; cooldowns and MP unchanged; passives 1 point | Ranks change cooldowns too |
| P10 | Respec | Free below 10, one free token at 10, then `50 × level` gold; resets attributes and skills together | Separate attribute and skill respecs |
| P11 | Alpha implementation scope | Implement P1–P3 for the Swordsman; temporary Alpha level cap to be chosen by the director to match the content (e.g. 10) | Full cap 15 |
| P12 | Six-class profiles | Accept as design reference only; re-tune when each class is authorized | — |
| P13 | Migration of existing characters | Keep XP, recompute level, never lower it; unallocated points granted | Reset progression in development builds |
| P14 | Dataset integration | On approval, dataset 0.3.0 with progression fields and parity checks | Keep in the proposals folder until the Alpha |

## 12. Status

| Status | Value |
|---|---|
| Design | Submitted for director review (this document) |
| Implementation | Not started; not authorized |
| Studio | No changes; build stays at E4 v369 |
| QA | Not applicable (design); the dataset check passes (implementer-reported) |
| Merge / publication | None |
