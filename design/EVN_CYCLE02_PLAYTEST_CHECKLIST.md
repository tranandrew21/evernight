# EVN-CYCLE-02 director playtest checklist (CGA-07 / CGA-08 / CGA-09 + integrated loop)

**Build:** EVN-CYCLE02-b01 **c10** (acceptance candidate after the PR #138 review corrections; see `design/CGA09_CHECKPOINT.md` §c10). c09 v387 / `7d951328` is kept as a recovery checkpoint.
**Purpose:** a functional real-input check before the consolidated acceptance decision. It is not balance approval: every value is a provisional development baseline.

## Setup

1. Open the place in Studio. Set the `ServerStorage.Evernight` attributes `EVN_DevGrounds` and `EVN_DevMemoryPersistence` to **true** (they are saved false).
2. Start Play (solo). Press **F8** for the development console. Persistence is in memory only; nothing is written to live DataStores.
3. **Level cap:**
   - Live and Alpha servers always use cap **5**. This is enforced on the server and can't be overridden.
   - A Studio development playtest starts with the **development cap 15** so higher levels can be tested.
   - **To play the Alpha experience, first set the cap to 5 (F8 → Progress).** Caps 15 and 30 can only be chosen in Studio with the development switch on.
4. If something gets stuck, use F8 → Quests → **ResetDev** (Studio only) or rejoin the playtest.

## A. Progression (CGA-07)

- [ ] F8 → **Progress** shows the level, the XP bar, the active cap and "TotalXP (normalized)".
- [ ] At level 1, a Thornwolf (level 2) kill gives **35 XP** and a Mossling gives **60 XP**.
- [ ] You reach level 2 at **115 XP** (60 × 1² + 55), and 2 free attribute points appear.
  - Allocate STR / DEX / VIT on the Skills page and check that the derived stats change: DEX +0.1 pp crit per point above 10; VIT +3 maximum health per point.
- [ ] At the active cap the XP bar fills, but no further level or XP is gained (check at cap 5).
- [ ] With the cap at 15, setting levels unlocks: Piercing Fang at 3, Crescent Edge at 5, Blade Rush at 8 (still behind its own gates), Focus at 12, Astral at 15.
- [ ] Respec refunds every point. Allocation is refused in combat.
- [ ] **Unclassed characters (c10):**
  - A new character from the creator has **no class**. Its stats come from the **neutral** profile, not the Swordsman's.
  - Free points **bank** but can't be spent ("no-class") until the server grants a class.
  - The Development Grounds test character gets Swordsman through the server-only class grant, which stands in for the future Chapter 1 class quest.

## B. Enemies and encounters (CGA-08)

- [ ] F8 → **Enemies**: spawn the heavy, elite and boss development archetypes. Each attack shows a telegraph first, and you take damage only inside its shape.
- [ ] Start **DEV_PACK** and **DEV_WAVES**: wave 2 starts after wave 1. A clear pays exactly one reward. Dying resets the encounter.
- [ ] Start **DEV_BOSS**: it changes phase at its health threshold (with brief immunity), then uses different attacks.
- [ ] Note any readability or hit-fairness problem. Presentation is placeholder only.

## C. Quests, world objects and dungeons (CGA-09)

- [ ] F8 → Quests → **BuildFixtures**, then **Goto Herald**. Talk to the Herald and accept **DEV_Q_MAIN**.
- [ ] Kill 2 Thornwolves, inspect the signpost and walk into zone A. Turn in at the Herald: XP and gold are paid once, and a second turn-in pays nothing.
  - **c10:** an Elite or Heavy Thornwolf variant also counts toward the generic "Defeat Thornwolves" objective. Quests can require an exact variant or tier explicitly.
- [ ] **DEV_Q_BRANCH** (unlocked after DEV_Q_MAIN):
  - Choose the gather branch and mine the ore node 3 times. The node depletes and respawns. Turn in.
  - After a reset, try the defend branch: clear DEV_PACK at the quest pad.
- [ ] Walk into the ruin discovery: **DEV_Q_HIDDEN** starts by itself. Kill the elite Thornwolf and the quest auto-completes.
- [ ] Accept **DEV_Q_DUNGEON**, then F8 → **Dungeon DEV_TRIAL**: the pack, then the boss, then completion and the quest objective. Also try abandoning a run, and leaving and rejoining during one.
- [ ] FirstSteps (the production prototype quest) still works from its NPC as before: 250 XP / 50 gold.

## D. Integrated loop (Workstream 4)

- [ ] On a fresh character: accept a quest → fight → XP and loot → level up → allocate → unlock Fang → buy or craft a weapon and equip it → clear an encounter → turn in the quest. Apart from the starting fixtures, nothing needs F8.
- [ ] With a full inventory, rewards go to the Reclaim pouch and nothing is lost.

## E. Things to watch

- Duplicate rewards (any reward paid twice), XP above the cap, or progress lost after rejoining.
- Delayed rewards ("Reward delayed …" notices): when they arrive, they should contain the same items. The bad-luck counters move once, at delivery (c10).
- Development controls showing up or working outside Studio. They should not.
- Anything that feels wrong in pacing. Record it as CGA-11 feedback; these are not final values.

Record findings on PR #138. **CGA-10 does not start until the director accepts this gate.**
