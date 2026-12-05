# CGA-06 economy: director playtest checklist

**Status:** Prepared with the E4 checkpoint for the director's real-input playtest. Results are the director's; nothing here is pre-filled.
**Build:** EVN-CGA06-b01 e4 (see `design/CGA06_E4_CHECKPOINT.md`). Studio only, in-memory persistence; nothing is saved to a live profile.
**Scope:** E1–E4 of EVN-ECO-001 r1: kill loot and gold, Reclaim, merchants, crafting and salvage, chests, bad-luck protection, Swordsman B1–B3 equipment and inventory expansion.

## Setup

1. In Studio, set `ServerStorage.Evernight` attributes `EVN_DevGrounds` and `EVN_DevMemoryPersistence` to **true**. Set them back to false afterwards.
2. Start a playtest and open the F8 console. On the **Playtest** tab:
   - press **READY** for a level-15 Swordsman, or pick a level with **Set level** (the band follows your level: 1–5 = B1, 6–10 = B2, 11–15 = B3);
   - **Economy (CGA-06 E4)** at the bottom of the tab: grant materials, +gold, grant a gear set (band and rarity), reset chests and counters (with or without the pack size), teleport to the development forge, alchemy bench and chests, and show the economy state.
3. The village merchants (Merchant, Blacksmith Garrick) are in the production world. **Teleport: production world** takes you to the spawn.

## Checklist

Mark each line with pass, fail or a note.

### Kill loot and gold (E1)
- [ ] Killing a Thornwolf or a Mossling gives gold (about 1–4 gold at level 2) and sometimes materials. The loot notice shows them.
- [ ] Equipment drops now and then (3 % per kill). It is a Swordsman item of your band.
- [ ] With a full bag, a drop goes to **Inventory → Reclaim**. Claim it there after freeing a slot.

### Merchants (E2, E4)
- [ ] The Merchant sells potions and Iron Scrap. Buy 1, buy 5, and buying with too little gold is refused.
- [ ] Selling and buying back work; Rare and above ask for confirmation.
- [ ] **Larger pack** at the Merchant: 40 → 50 for 500 gold, then 1,500 / 4,000 / 10,000 up to 80 slots. The bag shows the new slots, and the row says the pack is at its maximum at 80.
- [ ] The Blacksmith sells the four Common Swordsman items of your band (longsword, helm, cuirass, greaves), each with its level and item level.
- [ ] Gear above your level can't be bought or equipped.

### Crafting and salvage (E3, E4)
- [ ] "Use the forge." at the Blacksmith opens Crafting at the forge.
- [ ] At level 6, the Uncommon longsword and armour recipes craft with the listed materials and fee. At level 11, the Rare ones do.
- [ ] Missing materials, gold or level show the reason and nothing is used up.
- [ ] Salvage a Common or Uncommon item for Iron Scrap. Rare and above ask for confirmation and give Arcane Dust too.
- [ ] Potions craft at the development alchemy bench only (E3-D1 open).

### Chests (E4)
- [ ] **Teleport: development chests.** The chest signed HIDDEN CHEST (once) gives gold and an Uncommon-or-better item **once per character**.
- [ ] STANDARD CHEST (daily) gives gold and an item **once a day**. A second open the same day is refused with a message.
- [ ] STANDARD CHEST L11 (daily) is level 11 and gives B3 gear.
- [ ] **Reset chest claims** lets you open them again.
- [ ] Chests open only within reach (the prompt appears at 10 studs; the server allows 12) and with a clear line of sight.

### Bad-luck protection (E4)
- [ ] **Show economy state** lists the counters. After 25 equipment drops in a row without a Rare or better, the next one is Rare or better. (The F8 reset clears the counters.)

### Equipment feel (E4)
- [ ] Equipping band gear changes attack and defense as expected (F8 **Inspect my state**).
- [ ] Item names and art are **placeholders** (the Swordsman kit). Note any naming or look you want changed.

## Not covered here

- The Chapter 1 world chests (HD01, HD02, CHEST1) stay inactive until Chapter 1 is authorized.
- Multiplayer loot (personal loot for several players) needs the two-client set-up deferred under CGA-10.
- Numbers are the approved dataset v0.2.0. Balance feedback goes to CGA-11.
