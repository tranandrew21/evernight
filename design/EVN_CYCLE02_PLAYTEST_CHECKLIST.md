# EVN-CYCLE-02 director playtest checklist (CGA-07 / CGA-08 / CGA-09 + integrated loop)

**Build:** EVN-CYCLE02-b01 c09 (see `design/CGA09_CHECKPOINT.md`). **Purpose:** functional real-input check before the consolidated acceptance decision. This is not balance approval: every value is a provisional development baseline.

## Setup

1. Open the place in Studio. Set `ServerStorage.Evernight` attributes `EVN_DevGrounds` and `EVN_DevMemoryPersistence` to **true** (they are saved false).
2. Start Play (solo). Press **F8** for the development console. Persistence is in memory only; nothing is written to live DataStores.
3. If something gets stuck, use F8 → Quests → **ResetDev** (Studio-only) or rejoin the playtest.

## A. Progression (CGA-07)

- [ ] F8 → **Progress**: the level, XP bar, cap (5) and "TotalXP (normalized)" are shown.
- [ ] Kill a Thornwolf (level 2) at level 1: you get **35 XP**. A Mossling gives **60 XP**.
- [ ] Reach level 2 at **120 XP**. Attribute points appear. Allocate STR / DEX / VIT on the Skills page and check that the derived stats change (DEX: +0.1 pp crit; VIT: +3 HP).
- [ ] At the cap (level 5), the XP bar fills but no further level or XP is gained.
- [ ] F8: switch the cap to 15 and set a level. Piercing Fang unlocks at 3, Crescent Edge at 5, Blade Rush at 8 (still behind its own gates), Focus at 12, Astral at 15.
- [ ] Respec refunds every point. Allocation is refused in combat.

## B. Enemies and encounters (CGA-08)

- [ ] F8 → **Enemies**: spawn the heavy, elite and boss development archetypes. Each attack shows a telegraph first, and you take damage only inside its shape.
- [ ] Start **DEV_PACK** and **DEV_WAVES**: wave 2 starts after wave 1. Clearing pays one reward only. Dying resets the encounter.
- [ ] Start **DEV_BOSS**: phase change at its health threshold (brief immunity), then different attacks.
- [ ] Note any readability or hit-fairness problem. Presentation is placeholder only.

## C. Quests, world objects and dungeons (CGA-09)

- [ ] F8 → Quests → **BuildFixtures**, then **Goto Herald**. Talk to the Herald: accept **DEV_Q_MAIN**.
- [ ] Kill 2 Thornwolves, use the signpost, walk into zone A. Turn in at the Herald: XP and gold paid once. Turning in again pays nothing.
- [ ] **DEV_Q_BRANCH** (now available): choose the gather branch, mine the ore node 3 times (the node depletes and respawns), turn in. On a reset, try the defend branch (clear DEV_PACK at the quest pad).
- [ ] Walk into the ruin discovery: **DEV_Q_HIDDEN** starts by itself. Kill the elite Thornwolf: it auto-completes.
- [ ] Accept **DEV_Q_DUNGEON**, then F8 → **Dungeon DEV_TRIAL**: pack, then boss, then completion and the quest objective. Try abandoning it, and leaving and rejoining during a run.
- [ ] FirstSteps (production prototype quest) still works from its NPC as before: 250 XP / 50 gold.

## D. Integrated loop (Workstream 4)

- [ ] From a fresh character: accept a quest → fight → XP and loot → level up → allocate → unlock Fang → buy or craft a weapon and equip it → clear an encounter → turn in the quest. Every step works without F8 except the starting fixtures.
- [ ] Inventory full: rewards go to the Reclaim pouch, nothing is lost.

## E. Things to watch

- Duplicate rewards (any reward paid twice), XP above the cap, or progress lost after rejoining.
- Dev controls showing up or working outside Studio. They should not.
- Anything that feels wrong in pacing. Record it as feedback for CGA-11. These are not final values.

Record findings on the review PR. **CGA-10 does not start until the director accepts this gate.**
