# CGA-05: Ranger and Mage integration. Proposed next core gameplay assignment

**Status:** **DEFERRED by the director (2026-12-04): Ranger and Mage remain planned but are not authorized for implementation; CGA-06 Loot, Economy and Crafting is prioritized (`design/CGA06_LOOT_ECONOMY_CRAFTING_PROPOSAL.md`).** Kept as the reference plan for when CGA-05 is authorized. The Swordsman is the only class authorized for implementation.
**Date:** 2026-12-04. **Author:** Main Development.

**Basis:**
- The director conditionally approved CGA-04 r8 (v350 / `c5f76440`) on 2026-12-04 as the Swordsman functional development baseline (playtest-ready checkpoint), and asked for the next core gameplay development assignment to be prepared for review.
- On the Christmas PC Alpha schedule (`ROADMAP_STATUS.json`, director-approved targets), CGA-05 "Ranger and Mage integration" follows CGA-04 (target 2026-12-10 to 2026-12-14).
- The initial release scope is Swordsman, Ranger and Mage (`design/CORE_GAMEPLAY_ALPHA.md`).

## 1. Why CGA-05 next, and the alternative

**Recommended: CGA-05**, using the Swordsman as the reference pattern. The Swordsman pipeline is now proven end to end:
- ability spec → AbilityDefs → AbilityService;
- MP and cooldowns;
- HUD;
- movement safety and server guards;
- dev tooling and playtest checklist.

Ranger and Mage reuse it and add only ranged delivery.

**Alternative: CGA-08 enemy AI first.** It would give every class better opponents to test against. But it does not unblock the three-class Alpha scope, and it needs its own design inputs (enemy roster, behaviours, boss specs). Recommendation: keep it after CGA-05, as scheduled.

## 2. What exists and what is missing (audited 2026-12-04)

| Area | State |
|---|---|
| Class registry | Mage (`staff`) and Ranger (`bow`) are registered classes. Not selectable for gameplay in Alpha until implemented |
| Combat delivery | `CombatDefs.Delivery` has **contracts only**: Hitscan (Ranger / Mage), Homing (Mage / Cleric), Projectile, Area are all `Enabled = false`. Only MeleeSweep exists |
| Design (approved, provisional numbers) | COMBAT-001 Rev 2.1:<br>- Mage: targeting, casting chain, defensive profile, class page, 15 tree nodes, integration contracts.<br>- Ranger: branches and signature abilities (Piercing Arrow, Volley, Snaring Shot, Hunter's Mark; ultimate Celestial Barrage).<br>- Mage signature abilities: Flame Burst, Frost Nova, Arcane Lance, Arcane Ward; ultimate Astral Cataclysm (proposed).<br>- **Director-authorized provisional ranges / AoE radii** (e.g. Ranger basic 60 / heavy 80, Mage 45 / 55; per-ability table) |
| Balance dataset (draft) | WPN-004 Staff (32 dmg, 0.7 APS, 5 % crit, ×1.5) and WPN-005 Bow (24, 1.0, 8 %, ×1.5) |
| **Missing (blocking)** | **Ranger and Mage ability specifications** (effects, coefficients, MP costs, cooldowns, phases, projectile speeds, cone angles, falloff, ranks): `MISSING_DOCUMENTATION.md` "Still missing: Ranger / Mage specifications"<br>**Ranger and Mage base MP and ability costs** (EVN-MP-001 left them to class-design approval) |
| Missing (assets) | No bow or staff weapon items or models, and no Ranger / Mage armour sets in the build. No Ranger / Mage animations (asset and animation sessions) |
| Related open work | Class trial at the practice range (Map 1 spec §2p, proposed): needs a session-only trial-class state, not built and not authorized |

## 3. Proposed stages (each ends in a checkpoint and director review)

### Stage 0: ability specifications (documents only, no Studio)

**EVN-RNG-ABL-001** and **EVN-MAG-ABL-001**, in the format of EVN-SWD-ABL-001 r2:
- for every active ability, the ultimate and the basic / heavy chains: effect, coefficients, MP cost, cooldown, phases, delivery mode, range, AoE, projectile speed, LOS rules and ranks;
- base MP;
- cast commitment and interrupt rules;
- the Mage ward absorption model;
- the Ranger mark / snare status rules.

Rules for the values:
- Approved ranges and the WPN dataset are used as given.
- Every value the Bible does not give is marked **[P] proposed**, with a rationale, for the director to accept or change. As with the Swordsman, nothing is implemented before acceptance.

### Stage 1: ranged combat foundation (class-agnostic engine work)

**Can start in parallel with Stage 0 review only if the director authorizes it.** It uses no class values.
- Enable the **Hitscan**, **Homing**, **Projectile** and **Area** delivery contracts in the shared engine:
  - server-owned eligibility;
  - range and line-of-sight / wall validation;
  - lock-on not extending range;
  - deduplication per cast and per target;
  - a pooled projectile simulation on the server, with visuals on the client only.
- **Aim-point ground targeting** (Mage ground spells): client preview, server-validated point (range, LOS, floor).
- **Cast commitment:** cast start, release and interrupt on posture break or stun; movement allowed or rooted per action. Hyperarmour reuses the Astral rule.
- **Latency:** reuse the r6 / r8 approach. Origin from server-valid positions only; RTT offset under the accepted 0.3 s cap; no speculative origin.
- **Tests:** new `RangedDeliveryTests` (hit / miss through walls, range edges, moving targets, latency matrix 0 / 80 / 150 / 300 ms, forged-origin and forged-target adversarial cases) plus the full regression.
- No new keybinds: Z / C stay consumables, as the Bible requires.

### Stage 2: Ranger and Mage kits (after Stage 0 acceptance)

- AbilityDefs entries, MP costs, cooldowns and unlocks (3 / 5 / 8 / 12 / 15), and HUD data providers for both classes.
- Basic and heavy chains on the ranged foundation.
- **Placeholder weapons:** bow and staff as development items (WPN-004 / WPN-005 stats from the dataset). Use a stand-in mesh until approved assets exist; no uploads.
- Placeholder animations and VFX / SFX hooks through the existing AudioCatalog / VFXController.
- Playtest tab: READY buttons for Ranger 15 and Mage 15, and a class switch for development profiles.
- Tests: suites per class (gates, costs, cooldowns, live casts), MovementSafety coverage of Ranger and Mage movement abilities, and regression.

### Stage 3: three-class playtest build

- Director playtest checklist for Ranger and Mage, in the r8 format.
- Cross-class regression and a latency pass.

## 4. Decisions requested from the director

1. **Authorize CGA-05** as the next assignment (or choose the CGA-08 alternative).
2. Allow **Stage 1 (engine) to proceed while Stage 0 specs are in review**, or require spec acceptance first.
3. **Placeholder weapons:** development-only bow and staff items with stand-in meshes until asset production delivers approved models? (No uploads.)
4. **Class trial (Map 1 §2p):** keep it out of CGA-05 (Chapter 1 / CGA-09 scope, recommended), or add a session-only trial-class state to Stage 2.
5. **Priority of r8 follow-ups versus CGA-05:** for example, the 400 ms Blade Rush watch issue stays with CGA-10, as directed. Any director playtest findings on the Swordsman would be fixed first.

## 5. Unchanged constraints

- Not authorized: no merge, publishing, uploads, live persistence or spending; no Chapter 1 implementation.
- One Studio writer (Main Development holds the lock).
- Never invent gameplay values: anything not in the Bible or the dataset is proposed, not implemented.
- Recovery checkpoints are preserved:
  - r8 v350 / `c5f76440` (conditionally approved Swordsman functional baseline);
  - r7 v343 / `f7c3ffd0`;
  - r6 v340 / `88fcf068`;
  - r5 v328 / `8ee8abe0`;
  - original r4 v319 / `90549568`.
- Still outstanding for the Swordsman, carried forward: production animation, VFX and SFX; balancing (CGA-11); the CGA-10 network-authority security gate incl. the 400 ms latency issue; BR-09 as a hard release gate; independent QA; #86 open.
