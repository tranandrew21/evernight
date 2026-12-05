# CGA-07 Character Progression: implementation checkpoint record (EVN-CYCLE-02 c07)

**Status:** **Submitted for director review** as part of the EVN-CYCLE-02 consolidated acceptance gate. All results are implementer-reported and not independently verified. Nothing is merged, published or uploaded, and there is no live persistence.
**Date:** 2026-12-04. **Author:** Main Development.
**Authority:** the director approved EVN-PRG-001 r2, P1–P14 as recommended, including the implementation safeguards from the PR #135 review (EVN-CYCLE-02 authorization, 2026-12-04). See `design/CGA07_PROGRESSION_DESIGN_PROPOSAL.md` (r2).
**Values:** `docs/game-balance-studio/evernight-balance.json` **v0.3.0**, `directorAuthorizedDevelopmentBaselines.progression`. Only the progression values were moved into the approved baselines; other draft datasets stay pending. These are initial tuning values, **not final balance**.

## Checkpoint

| Item | Value |
|---|---|
| Build | EVN-CYCLE02-b01 c07 |
| Studio | **v377** (Team Create save) |
| Fingerprint | **`bf792bc0`**, 183 scripts (+4 over E4) |
| Built on | CGA-06 E4 v369 / `4deb09c8` (director-approved; CGA-06 implementation complete) |
| Switches | `EVN_DevGrounds` and `EVN_DevMemoryPersistence` saved **false** |

Note: Studio's place version jumped from 369 to 375 during a Studio restart in the middle of the cycle. No content was lost, and the fingerprint chain is intact.

## What c07 implements

| Area | Implementation |
|---|---|
| Configuration | `Shared.ProgressionConfig` mirrors the dataset: curve `XPToNext(L) = 60·L² + 55`, caps, kill-XP tier and level-difference tables, quest-XP sizes, attributes and skill ranks |
| Rules | `Lib.ProgressionOps` (pure): level/XP arithmetic, cap rule, kill XP with integer rounding (half rounds up), quest XP `round5(size × XPToNext(questLevel))`, attribute points, the derived stats D-A (+0.1 pp crit per DEX) and V-B (+3 HP per VIT), Swordsman parity with the pre-CGA-07 damage and health functions, skill ranks, respec, deterministic migration |
| Caps (P2) | Data maximum 30, development test cap 15, private Alpha cap 5. Live servers always use **5**. XP stops at `XPToReach(cap + 1) − 1`; extra XP is neither granted nor stored |
| Kill XP (safeguard 1) | Granted **inside the kill transaction** (`kill:<uid>:<userId>`), with loot and gold, under one ledger key. If a commit fails, the reward is stored as a durable pending reward and retried; it is never duplicated. Failures are counted and shown in the F8 Progress tab |
| Quest XP | Quest rewards use the ledger key `txn:quest:<characterId>:<questId>`, so a reward can't be paid twice. FirstSteps stays at 250 XP / 50 gold (development prototype quest) |
| Service | `Services.ProgressionService`: Allocate, RankSkill and Respec remotes. Every request carries a request id (ledger idempotency) and is rate-limited to 4 per second. Requests are refused in combat or while dead |
| Skills | Rank 1 is unlocked at each ability's learn level (Fang 3, Crescent 5, Blade Rush 8, Focus 12, Astral 15). Ranks 2 and up (P3) are **gated to Studio and dev servers** |
| Migration (safeguard 2) | Deterministic floor migration that keeps the fraction of the XP bar. It is **disabled on live records** and runs only in Studio or on dev servers |
| TotalXP (safeguard 3) | Labelled a **normalized total** everywhere it is shown: it is derived from level and XP remainder, not an accumulated history |
| Chapter 1 (safeguard 4) | The level-by-quest tables are **projections** of canonical provisional quest XP. No Chapter 1 content was authored |
| UI | F8 **Progress** tab (grant XP, set levels up to the development cap, allocate, rank, respec, migration preview, pending-reward and failure counters) and a Progression section on the Skills page. No new production UI (UI on hold) |

**Server-side gates (safeguard 2):**
- Development controls (set level, grant XP, set cap 5/15/30, P3 ranks) are checked **on the server**: they require `RunService:IsStudio()` **and** the development switch. Hiding them in the client is not the gate.
- `ProgressionOps.ActiveCap` ignores the development cap on live servers, so live servers always enforce cap 5.
- Migration on live servers only stamps fresh records (level 1, XP 0). Any other unmigrated record stays as it is, its XP is held, and the result is `live-migration-disabled`.

## Tests (implementer-reported)

- `Tests.Cga07ProgressionTests` **54/54**: curve and caps, cap-rule edges, kill-XP table and rounding, eligibility, kill-transaction atomicity and pending-reward retry (no duplicates), quest-ledger idempotency, allocation, ranks, respec, rate and state gates, migration determinism, Studio and dev gating, parity.
- Intended updates to older tests: EconomyLiveTests EL-06 now counts duplicates in `LootService.Stats.Duplicates`; CharacterTests P1 now expects 120 XP for level 2 on the r2 curve.
- Regression at c07: green, except the known order-dependent Cga04 C4-20/23, which pass 28/28 on a fresh playtest.
- CI checks (`automation/check-*.js`) are implementer-reported (safeguard 5).

## Assumptions and gaps

- ~~A-01: characters without a class use the Swordsman attribute profile.~~ **Superseded in c10** (PR #138 review): unclassed characters use a neutral profile and bank free points until the server grants a class. See `design/CGA09_CHECKPOINT.md` §c10.
- ~~Pending kill rewards drop `SetExt`.~~ **Fixed in c10:** a pending reward carries a bad-luck counter delta, applied atomically and exactly once at delivery. See `design/CGA09_CHECKPOINT.md` §c10.
- Party XP sharing is deferred to CGA-10. Final balancing is deferred to CGA-11.
