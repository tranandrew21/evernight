# EVN-MP-001 implementation: Universal Mana migration (EVN-CGA04-b01 r5)

**Status:** **submitted for director review (2026-12-04). Pending.** Implementer-reported; not independently verified.
**Author:** Main Development (Claude).
**Assignment:** "EVERNIGHT — CGA-04 Execution Continuation", Stage 1. Authorization: the director's review of PR #125 (decisions MP-D0 to MP-D13 and the Swordsman cost table).
**Specification:** `design/UNIVERSAL_MANA_SYSTEM_SPEC_PROPOSAL.md` (EVN-MP-001 r1). Where its proposal text differs from the director decisions, the decisions govern.

## 1. Build and checkpoints

| Item | Value |
|---|---|
| Build | **EVN-CGA04-b01 r5** |
| Studio | **v328** (Team Create save) |
| Fingerprint | **`8ee8abe0`**, 160 scripts (+ `Tests.ManaTests`) |
| Original recovery checkpoint | **r4 v319 / `90549568`** (Batch 1, still Resolve). Preserved unchanged |
| State | Development switches saved off; not published; no uploads; no live DataStore writes; live persistence not activated |
| Brain at start | `main` `508531d` (lock owner Main Development). This branch is stacked on PR #125 → #123 → #122 → #119; none of those is treated as merged |

Stage 2 (#86 movement safety) is a separate workstream with its own checkpoint. No #86 code is in r5.

## 2. What changed (M0–M8)

| Step | Change |
|---|---|
| M0 | Preflight: lock, stacked PRs, v319 recovery checkpoint confirmed. No redundant resource service (MP-D0): MP lives in `PlayerStateService` beside stamina |
| M1 | Data. `CombatDefs.Mana`: regeneration 0.03 / 0.08 of max MP per second, no suppression, no delay, Swordsman base 100, potion 0.25 / 45 s, genuine-death window 0.5 s. `CombatDefs.ClassResources` and `ResourceFor` removed; `RetiredClassResources` keeps the six names (MP-D2). `AbilityDefs` r3: MP costs Fang 10, Crescent 15, Blade Rush 20 (blocked, data only), Focus 25, Astral 50; `Validate` requires an MP cost on every baseline ability. Fang's posture-break field deleted (MP-D10). Pure math `ManaRegen`, `ManaElapsed`, `ManaCost` |
| M2 | State. `PlayerStateService`: server-owned `Mana` / `MaxMana` (attributes, floored), heartbeat regeneration (skipped while dead), `CanSpendMana` / `SpendMana` / `RestoreMana`, per-character snapshots, MP-D4 / D5 resets (§3). Max MP = flat class base + equipment `MaxMana` (MP-D7); an equipment change clamps current MP and never raises it |
| M3 | Abilities. `AbilityService` r3: `Check` rejects `resource` when MP is short (nothing changes); `Committed` spends MP and starts the cooldown in the same server step as the commit (no refund after commit). Showcase fills MP for the demo and restores the character's own value on exit |
| M4 | Resolve removal. `CombatService` ledger, generation block, `Resource` result field and stats removed; strike tokens still deduplicate hits per target. `EnemyService` `GrantsResource` and `EVN_ResolveTraining` removed. No MP from hits, finishers, ripostes or posture breaks (MP-D3) |
| M5 | Equipment keys `MaxMana`, `ManaRegenPct`, `ManaCostPct` in `ItemConfig`, `CombatDefs.ItemStatMap` and `CombatStats` (MP-D11). **No item carries a value** |
| M6 | Potion fixture `DEV-CON-003` "Test Mana Tonic" (DevOnly): 25 % of max MP instantly, 45 s per-character cooldown held in server memory (survives relog and character round trips), refused at full MP, while dead, or on cooldown without consuming the item (MP-D6). No live item or monetization |
| M7 | HUD (MP-D13, data provider only). The existing `ClassResources` provider row shows an MP bar; ability states read MP ("needs N MP"). No System Menu, camera or frozen HUD component change |
| M8 | Resolve tests retargeted to MP, new `ManaTests`, full regression, checkpoint |

Damage, timings, cooldowns, hitboxes, geometry and unlock levels are unchanged. Offensive stamina stays 0.

## 3. Resets and the MP-D4 / D5 reconciliation

The director asked for a stop if "full MP on respawn" contradicted "no player-initiated refill". It does in a naive implementation, because the Roblox reset button kills the character exactly like a hostile hit. The conflict is resolved **without disabling reset and without an exploit**:

- **Genuine death:** server-applied damage that is lethal (predicted `amount >= Health`, noted just before `TakeDamage`) followed by death within **0.5 s**. The next spawn gets full MP.
- **Player reset, void, or any other death:** MP is kept (no regeneration while dead). A lethal-damage note older than 0.5 s does not count.
- **Same-server relog and character switch:** the outgoing character's MP is snapshotted with the time and remaining combat time; the arriving character restores its own snapshot plus bounded elapsed regeneration (combat time carried over, so leaving never ends combat early). A character first seen on this server starts full, the same as a server transfer.
- **Transfer to a different server:** no snapshot exists there, so full MP (MP-D5).
- **Profile failure** (no character id): never snapshotted; MP is bounded by the user's most recent same-server character snapshot, never a fresh fill.
- **Equipment, loadout, teleport:** MP unchanged (clamped to max).

Found and fixed during testing: a session that briefly runs on the user-id key before the profile loads used to leave a full-MP snapshot that a later profile failure could reuse. User-id sessions are no longer snapshotted (MP-28).

**For review:** a class grant on the same character (one-time, server-only `GrantClass`) starts full MP for the new class. Only the Swordsman has an MP profile today.

## 4. Tests

**ManaTests 41 / 41** (new; Studio playtest, both development switches on):

| Ids | Coverage |
|---|---|
| MP-01–08 | Data and math: 3 % / 8 %, base 100, costs, zero-cost basic actions, potion data, stat keys, no item values, aggregation, elapsed regeneration, cost reduction rounding |
| MP-10–18 | MP-T01 basic attacks free; T02 / T12 one spend at commit, forged fields ignored; T04 cooldown reject; T03 insufficient MP; T05 same-frame double intent; same-frame Fang + Crescent at 20 MP; T06 no refund after cancel or stun; T07 Astral at 49 / 50 |
| MP-19–21 | T08 regeneration 3 MP/s in combat, still 3 at 7 s, 8 MP/s after the 8 s exit; never above max |
| MP-22–24 | T09 equipment +20 MaxMP never raises current MP, clamps on removal, five swap cycles; `ManaCostPct` 20 reduces costs server-side; teleport and loadout keep MP |
| MP-25–29 | T11 same-server relog (no refill), five rapid relogs, bounded elapsed regeneration (out of combat, in combat, mixed), character switch round trip, profile failure, server transfer |
| MP-30–35 | T13 potion: full-MP refusal, +25 % with forged amount ignored, cooldown and no stacking, cooldown survives relog and character round trip (per character), clamp, same-frame double use |
| MP-36–37 | T14 showcase isolation; T15 server side of the HUD contract |
| MP-38–42 | T06 / T10 death: player reset keeps MP with no refund and no regeneration while dead, potion refused while dead, late lethal note not genuine, genuine death refills, cleanup |

**MP-T15 client check:** the live `CombatHudProviders` returned MP bar 20 / 100; Fang and Crescent Available with costs 10 / 15; Focus "needs 25 MP"; Astral "needs 50 MP"; Blade Rush Unavailable (#86).

**Retargeted suites:** SwordsmanAbilityTests 58 / 58 (SA-02–09, 16, 20, 23–25, 30–37, 43, 44, 49, 56 now assert MP), SwordsmanTests 30 / 30, CombatTests 54 / 54 (CT-R06–R08), CombatLiveTests 50 / 50 (CL-26 riposte and CL-35 misses give no MP), CombatCP2 C2-16, CombatMultiplayer CM-02 / 13 / 14 and cleanup, Char03B K3-19. A Studio-only regeneration freeze hook lets tests assert exact MP values.

**Regression 652 / 653** (one fresh playtest, both switches on, profile-sensitive suites first): Char03B 30, Cga04 28, ItemSystemLive 47, Mana 41, SwordsmanAbility 58, Swordsman 30, Combat 54, CombatLive 50, **CombatCP2 24 / 25 (C2-07b, #86 open)**, Character 38, CharacterFramework 71, ItemSystem 95, Persistence 26, DOMAssembly 34, Audio 14, Char01CP2 12. The two-client multiplayer suites were updated but not run (two-client validation deferred by the director).

## 5. Documents

- Combat Bible Ch06, Ch07, Ch08 and Ch15 amended in the canonical source (`index.html`, `section#combatBible`) and in its Markdown mirror with identical wording: universal MP, the regeneration row, reset and exploit rules, retired class resources (names reserved), withdrawn generation, ultimate MP cost, Mage acceptance tests. Mage MP values are marked pending class-design approval.
- Balance dataset 0.1.1: `directorAuthorizedDevelopmentBaselines` with only the authorized values; `history` entry; Command Center defaults version matched (parity OK).
- Swordsman specification and EVN-MP-001 specification record the decisions.
- Build state, lock, roadmap (validator OK), document index, missing documentation and decision log.

## 6. Script manifest (LF-normalised length / h31)

| Script | Length | h31 |
|---|---|---|
| ReplicatedStorage.Evernight.Combat.CombatDefs | 19059 | `77170f43` |
| ReplicatedStorage.Evernight.Combat.CombatMath | 9515 | `47c66cc7` |
| ReplicatedStorage.Evernight.Combat.AbilityDefs | 15919 | `d609cd9c` |
| ReplicatedStorage.Evernight.Shared.ItemConfig | 4568 | `c03fa667` |
| ReplicatedStorage.Evernight.Shared.ClassRegistry | 3602 | `07e279a5` |
| ReplicatedStorage.Evernight.HUD.HudConfig | 6268 | `01664fc7` |
| ReplicatedStorage.Evernight.HUD.HudPreview | 4747 | `6bc127dd` |
| ServerScriptService.Evernight.Services.PlayerStateService | 47893 | `9bb7733e` |
| ServerScriptService.Evernight.Services.AbilityService | 15137 | `034c8a68` |
| ServerScriptService.Evernight.Services.CombatService | 34602 | `8e04657f` |
| ServerScriptService.Evernight.Services.EnemyService | 27545 | `cf7a3bae` |
| ServerScriptService.Evernight.Services.InventoryService | 25371 | `5bedb0c1` |
| ServerScriptService.Evernight.Lib.ItemRegistry | 16939 | `036ae5dc` |
| ServerScriptService.Evernight.Lib.CombatStats | 2940 | `ba04d846` |
| StarterPlayer…Controllers.CombatHudProviders | 7573 | `cab38c56` |
| ServerStorage.Evernight.Tools.DevConsoleService | 17825 | `8e312839` |
| ServerStorage.Evernight.Tests.ManaTests (new) | 28962 | `9056c736` |
| ServerStorage.Evernight.Tests.SwordsmanAbilityTests | 36898 | `e352ad65` |
| ServerStorage.Evernight.Tests.SwordsmanTests | 17453 | `445adb63` |
| ServerStorage.Evernight.Tests.CombatTests | 14026 | `2d0896d6` |
| ServerStorage.Evernight.Tests.CombatLiveTests | 23840 | `2de01586` |
| ServerStorage.Evernight.Tests.CombatCP2Tests | 18958 | `eab10329` |
| ServerStorage.Evernight.Tests.CombatMultiplayerTests | 10754 | `14e3d07c` |
| ServerStorage.Evernight.Tests.CombatMultiplayerCleanup | 3725 | `fb75f1fc` |
| ServerStorage.Evernight.Tests.Char03BTests | 17765 | `6b9aa615` |
| ReplicatedStorage.Evernight.Shared.Build (excluded from the fingerprint) | 17612 | `77abb993` |

Unchanged check: `Controllers.Sound` 891 / `da30287c`.

## 7. Open items and holds

- **#86 stays open** (C2-07b). Blade Rush stays blocked (`blocked`, HUD Unavailable).
- Deferred: Astral Resonance (MP-D12); other class MP values (class-design approval); equipment MP values and caps; production presentation; live persistence of MP (not needed: MP is session state).
- No merge, publishing, upload, live persistence, final UI, Blade Rush activation, Chapter 1 or Ranger / Mage work.
