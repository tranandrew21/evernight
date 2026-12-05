# CGA-08 Enemy and Boss Framework: implementation checkpoint record (EVN-CYCLE-02 c08)

**Status:** **Submitted for director review** as part of the EVN-CYCLE-02 consolidated acceptance gate. All results are implementer-reported and not independently verified. Nothing is merged, published or uploaded, and there is no live persistence.
**Date:** 2026-12-04. **Author:** Main Development.
**Authority:** EVN-CYCLE-02 (director, 2026-12-04): CGA-08 Enemy and Boss Framework, structure only. No permanent encounter compositions, world placements or Chapter 1 content.
**Values:** the only approved values used are the r2 tier XP percentages from `evernight-balance.json` v0.3.0 (Normal 100, Heavy 133, Elite 300, Boss 1000). **No enemy stat dataset (EVN-ENM-001) exists yet.** Every other number is a `DEV_FIXTURE` placeholder, tagged as such in data.

## Checkpoint

| Item | Value |
|---|---|
| Build | EVN-CYCLE02-b01 c08 |
| Studio | **v382** (Team Create save) |
| Fingerprint | **`9da9a4a0`**, 187 scripts (+4 over c07) |
| Built on | c07 v377 / `bf792bc0` |
| Switches | `EVN_DevGrounds` and `EVN_DevMemoryPersistence` saved **false** |

## What c08 implements

| Area | Implementation |
|---|---|
| Data | `Shared.EnemyFramework`: tiers Normal, Heavy, Elite and Boss with the approved XP percentages. Level scaling is **PENDING** (identity: no stat change by level). Development archetypes `DEV_HEAVY_THORNWOLF`, `DEV_ELITE_THORNWOLF` and `DEV_BOSS_MOSSLING`, and development encounters `DEV_PACK`, `DEV_WAVES` and `DEV_BOSS`, all tagged `DEV_FIXTURE` |
| Rules | `Lib.EnemyOps` (pure): archetype resolution over a base template; attack selection by range, phase and cooldown; boss phases by health threshold; crowd-control resistance and phase-transition immunity; telegraph shapes Circle, Cone, Lunge and Line; the encounter state machine |
| Runtime | `EnemyService` gains generic telegraphed attacks (a wind-up telegraph, then server hit resolution inside the shape), group aggro and a posture multiplier per enemy. Existing Thornwolf and Mossling behaviour is unchanged |
| Encounters | `Services.EncounterService`: spawn groups, waves, a clear reward paid as one transaction (`encounter:<id>:<userId>`, so it can't pay twice), wipe failure and reset. Signals `Cleared` and `Failed` (used by CGA-09) |
| F8 | **Enemies** tab: spawn archetypes, start or reset encounters at the Enemy & Boss Testing pad, and inspect state |

Presentation is placeholder only: telegraphs are simple neutral parts, with no production animation or VFX.

## Tests (implementer-reported)

- `Tests.Cga08EnemyTests` **26/26**:
  - EN-01..10: data and rules (resolve, tiers, attack selection, phases, CC resistance, telegraph geometry);
  - EL-01..08: live enemies (telegraphed hits land only inside the shape, group aggro, posture);
  - EC-01..08: encounters (groups, waves, clear reward once, wipe, reset).
- Regression at c08: green, except order-dependent checks that pass on a fresh playtest (ItemSystemLive L1/L2, Cga06E4 E4-32/38, Cga04 C4-20/23). MovementSafetyTests 35/35.

## Gaps and decisions needed

- **EVN-ENM-001 (enemy and boss stat dataset) is missing.** Health, damage, posture, level scaling and boss values must come from an approved dataset. Until then CGA-08 is a framework only.
- Real encounter compositions, boss designs and world placements need director and narrative decisions. They are not invented here.
- Multiplayer aggro, threat and reward sharing are deferred to CGA-10.
