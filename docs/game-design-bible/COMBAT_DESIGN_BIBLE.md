# Combat Design Bible — Rev 2.1

Director approved design; range baselines authorized 2026-12-03. Universal MP amendment EVN-MP-001 (director-approved 2026-12-04) applied to Ch06, Ch07, Ch08 and Ch15. Final balancing deferred. Initial Alpha: Swordsman, Ranger, Mage only; six-class design retained. No implementation authorization. Source: Command Center `index.html`, combat section, commit `f2a2b8e`.

CHAPTER 01 · Design foundation

## Combat identity

Combat should reward timing, positioning, weapon mastery and progression rather than input spam. The intended pace is medium-fast anime action: deliberate commitments with responsive movement. Starter equipment remains grounded; later abilities become more dramatic without obscuring threats.

Skill over spam · Responsive controls · Distinct weapons · Readable danger · Meaningful progression · 
### Design requirements & tuning notes

Avoid unavoidable ordinary damage, permanent stunlock and inflated enemy health as substitutes for mechanics.


### Six-class identity

Mage is the established fourth starter class, specializing in magical ranged damage and area control; Ranger remains physical ranged DPS and Cleric healing/support. Cloth armor and staff match Characters. COM-D05-B — Director approved: six-class roster and Mage combat design approved in Revision 2.1. Numerical values remain provisional tuning baselines; implementation remains on hold.

CHAPTER 02 · COM-D01 · C

## Targeting & controls

Free aim is the default; optional lock-on assists bosses and duels. Lock-on never guarantees a hit: range, line of sight and attack volumes remain authoritative. Assisted ranged targeting prioritizes valid lock, aim direction and eligible targets in the forward cone.



| Input | Action |
| --- | --- |
| LMB / hold LMB | Light / heavy |
| RMB | Block / timed parry |
| Q / Shift | Dodge / sprint |
| MMB | Lock / unlock target |
| Z / C | Reserved for consumables |
| 1–4 / R | Skills / ultimate |
| Tab | System menu only |
| E / X / Space | Interact / draw / jump |


### Design requirements & tuning notes

Tab is reserved for the system menu; Z and C are reserved for consumables. Dedicated target-switch keybinds are removed. Players may unlock and reacquire a target; any future target-cycling input requires approval and must not conflict with consumables. Other bindings are provisional. Audit existing inputs; mobile/controller layouts and remapping remain required. Menus suppress combat input but do not pause multiplayer.


### Mage targeting

Basic bolts use assisted homing; Arcane Lance uses hitscan; ground spells use an aim-point preview and server-validated area. MMB lock is optional. No new keybinds; Z/C remain consumables. All spells respect range, walls, eligible defenses and target validity.


### Ranged combat distances · Director-authorized provisional baseline

All distances are Roblox studs. These are design baselines for implementation planning, not final balance values. Lock-on acquisition does not extend attack range. Ability-specific limits override standard defaults.



| Attack type | Ranger | Mage | Cleric |
| --- | --- | --- | --- |
| Basic attack | 60 | 45 | 35 |
| Heavy attack | 80 | 55 | 45 |
| Maximum lock-on | 90 | 65 | 55 |
| Standard offensive skill | 70 | 50 | 40 |
| Ultimate targeting default | 85 | 65 | 50 |

Ranger has the longest reach, Mage specializes in mid-long range area damage, and Cleric operates nearer allies. Validate distance and line of sight on the server; self-centered spells use the caster as origin. Exact origin geometry, projectile speeds, cone angles, falloff and melee reach remain open for later balancing.

CHAPTER 03 · COM-D02 · B

## Basic attacks & combos

Each weapon family has its own chain. Heavy branches end the chain and introduce recovery. Basic, heavy, sprint, aerial, riposte and ability attacks consume no stamina. Sprint movement itself still costs stamina.



| Swordsman strike | Duration | ATK coefficient |
| --- | --- | --- |
| Opening slash | 0.45s | 100% |
| Reverse slash | 0.42s | 100% |
| Rising slash | 0.50s | 115% |
| Overhead finisher | 0.75s | 150% |
| Standalone heavy | 1.10s | 220% |


### Design requirements & tuning notes

LLLL sustained chain: 2.12s, 465% ATK. LH guard breaker; LLH sweep; LLLH power finisher. Numerical values are baseline. Damage occurs only during authorized active windows.


### Mage · staff casting chain (proposed)



| Action | Total time | Magic ATK | Delivery |
| --- | --- | --- | --- |
| Arcane Bolt I | 0.55s | 90% | Homing |
| Arcane Bolt II | 0.60s | 100% | Homing |
| Arcane Burst | 0.85s | 140% | Homing impact |
| Charged Orb | 1.20s | 200% | Traveling projectile |

LLL totals 330% magic ATK over 2.00s before travel and mitigation. LH concentrated guard-pressure bolt; LLH area burst; H charged orb. Branches terminate the chain. Basic and heavy casts cost zero mana and stamina; skills may consume mana or Arcane Energy. No guaranteed hit or wall penetration.

CHAPTER 04 · Shared combat rules

## Movement & action timing

Actions progress through windup, active and recovery. One buffered input (baseline 150ms) allows fluid chains. Early windup and eligible late recovery allow defensive cancellation; active attacks are committed. Sprint and jump wait for completion. Heavy and casting actions may have stricter rules.



| Opening slash phase | Time |
| --- | --- |
| Windup | 0–140ms |
| Active | 140–240ms |
| Recovery | 240–450ms |


### Design requirements & tuning notes

Movement advances must be bounded and collision-aware. Reference light advances 0.65 / 0.45 / 0.55 / 0.85 studs; heavy 1.25; sprint attack 3. No wall penetration, enemy traversal or ragdoll. Animation cannot grant unauthorized displacement.


### Casting commitment

Reference Bolt I: 0–220ms windup, release at 220ms, recovery to 550ms. Server schedules release; projectile impact may occur later. Early cancellation prevents release; post-release cancellation never duplicates or retracts a valid projectile. No movement teleport or free invulnerability; shared buffer and defensive cancel rules apply.

CHAPTER 05 · COM-D03 · B

## Defense & posture

Directional guard reduces frontal damage at a stamina cost; side and rear attacks bypass it. Perfect parry negates eligible damage and increases enemy posture, potentially enabling a riposte. Dodge uses directional movement and a limited invulnerability window. Posture accumulates to a threshold, causing a break; hyperarmor prevents ordinary stagger, not damage.



| Class | Block reduction | Guard arc | Dodge cost |
| --- | --- | --- | --- |
| Guardian | 95% | 160° | 18 |
| Swordsman | 75% | 120° | 15 |
| Assassin | 45% | 90° | 12 |
| Mage | 35% | 90° | 15 |
| Ranger | 30% | 80° | 14 |
| Cleric | 50% | 100° | 15 |


### Design requirements & tuning notes

Baseline parry window 50–170ms after input, cooldown 0.8s; dodge 0.60s with i-frames 0.08–0.32s. Riposte opportunity 0.8s, 180% ATK. Posture light +5, finisher +12, heavy +20, guard-break branch +30, parry +25. Ordinary break 2s; post-break protection 3s. Bosses use authored thresholds.


### Mage defensive profile (proposed)

Staff ward is a directional guard, not a permanent shield. Baseline 35% reduction, 90° arc, 20 stamina per reference blocked hit; dodge 15 stamina, 6 studs, shared 0.60s duration and i-frames. Perfect parry uses the shared timing and costs zero stamina; eligible counter is an arcane bolt. Arcane Ward is a separate ability, not automatic immunity.

CHAPTER 06 · COM-D04 · B + amendment

## Resources & regeneration

Health, MP and stamina are universal. MP (mana) is the ability resource for all six classes (EVN-MP-001, director-approved 2026-12-04); class spend resources are retired and their names reserved for non-gating flavour. Basic, heavy, sprint and riposte attacks cost no MP and no stamina. All offensive actions cost exactly zero stamina. Regeneration continues during attacks when otherwise eligible; sprinting, guarding, dodging and posture break suppress it. At zero stamina full offense, walking, jumping and eligible perfect parry remain available.



| Resource | Baseline |
| --- | --- |
| Stamina capacity | 100 |
| Combat / noncombat regen | 15 / 30 per second |
| Regen delay | 0.8s after expenditure |
| Sprint | 5 per second |
| Offensive cost | 0 (LOCKED) |
| MP regen | 3% / 8% of max MP per second (in / out of combat); not suppressed, no post-spend delay, none while dead |
| HP regen | 0 in combat / 3% outside |
| Combat exit grace | 8s |


### Design requirements & tuning notes

Posture decay delay 3s; combat decay 8/s, outside 30/s, none while guarding. Potions baseline HP 30%/30s, MP 25%/45s, stamina 40%/25s. No resource farming via overheal, empty swings or invulnerable targets. No restoration exploit on reconnect or loadout swap. MP: no MP from hits, posture breaks, finishers or ripostes; full MP only on a genuine death or transfer to a different server; player reset, relog and character switch restore the same-server value with bounded elapsed regeneration; equipment changes never raise current MP. MP potion 25% instantly, 45s per character, no stacking.


### Arcane Energy (proposed; retired as a spend resource by EVN-MP-001 MP-D2 — Mage MP values await class-design approval)

Capacity 100; mana baseline 100, regenerating 3/s in combat and 8/s outside. Confirmed basic strike +5 energy, chain finisher +10 instead of +5, charged heavy +10; eligible damaging mana skill +10 once per cast. No energy from DoT ticks, misses, invulnerable targets or repeated targets in one strike. Out-of-combat decay proposed 5/s after combat exit. Ultimate consumes 100; Arcane Lance consumes 20. No offensive stamina expenditure.

CHAPTER 07 · COM-D05 · B + ranged amendment

## Six starter classes

Class selection occurs after entering the world. Dedicated weapon families establish identity; future specializations are reserved. Guardian and Cleric remain solo viable while contributing protection and healing. Ranger hitscan and Cleric homing are permitted, with range, walls and defensive rules respected.



| Class | Weapon | Role | Ability resource |
| --- | --- | --- | --- |
| Guardian | Sword & shield | Tank | MP (base pending; Fortitude retired) |
| Swordsman | Two-handed longsword | Melee DPS | MP 100 (Resolve retired) |
| Assassin | Dual daggers | Burst DPS | MP (base pending; Momentum retired) |
| Mage | Staff | Magical ranged DPS | MP (base pending; Arcane Energy retired) |
| Ranger | Bow | Ranged DPS | MP (base pending; Focus retired) |
| Cleric | Scepter | Support | MP (base pending; Grace retired) |


### Design requirements & tuning notes

Class resource generation is withdrawn (EVN-MP-001 MP-D2 / D3): every class spends MP, which regenerates passively and is never generated by hits, finishers, ripostes or posture breaks. Fortitude, Resolve, Momentum, Arcane Energy, Focus and Grace are reserved names for possible non-gating flavour mechanics. Class base MP is flat (no INT or level scaling, MP-D7); bases other than the Swordsman’s await class-design approval. Standard arrows unlimited in the baseline.


### Mage — Arcane Spellcaster

Staff, cloth armor, magical ranged DPS. INT primary, WIS and AGI secondary, VIT for survival. Strong area damage and elemental control; vulnerable under melee pressure and during committed casts. Distinct from Ranger precision and Cleric support. Solo rotation: basic bolts → charged branch → mana spell → reposition → spend energy. Six class trials and starter weapon/armor families; class selection remains in-world.

CHAPTER 08 · COM-D06 · B

## Skills, mastery & loadouts

Three skill branches per class, cross-branch investment, skill points, weapon-family mastery, three ranks per ordinary skill and alternate modifiers. Four active skills, four selectable passives and one ultimate; universal combat actions occupy no slots. No traditional global cooldown; animation commitment and individual cooldowns govern actions.



| Class | Branches | Signature abilities |
| --- | --- | --- |
| Guardian | Vanguard / Bulwark / Protector | Shield Charge, Bastion, Provocation, Guardian’s Oath |
| Swordsman | Blade Mastery / Duelist / Spellblade | Piercing Fang, Crescent Edge, Blade Rush, Swordmaster’s Focus |
| Assassin | Execution / Shadow Arts / Agility | Shadowstep, Twin Fang, Death Mark, Phantom Veil |
| Mage | Elemental Destruction / Arcane Mastery / Battlefield Control | Flame Burst, Frost Nova, Arcane Lance, Arcane Ward (approved design) |
| Ranger | Marksmanship / Skirmisher / Enchanted Archery | Piercing Arrow, Volley, Snaring Shot, Hunter’s Mark |
| Cleric | Restoration / Divine Protection / Judgement | Divine Restoration, Sacred Ground, Radiant Barrier, Judgement |


### Design requirements & tuning notes

Baseline unlocks: class level 3, slots at 5/8/12, tree at 10, ultimate at 15. Three free presets, safe out-of-combat swaps, no cooldown resets; respec with in-game currency after beginner allowance. Ordinary CDR cap 30% provisional. Ultimates cost MP plus their cooldown, with no full-resource requirement (Swordsman Astral Severance 50 MP, castable at 50 MP): Unbreakable Citadel 90s, Astral Severance 75s, Midnight Execution 75s, Celestial Barrage 90s, Sanctuary of Light 120s; Mage Astral Cataclysm 90s (proposed).


### Mage skill tree · 15 approved design nodes



| Branch | Active / advanced techniques | Passives |
| --- | --- | --- |
| Elemental Destruction | Flame Burst; Frost Nova; Meteor Shower | Elemental Potency; Lingering Flame |
| Arcane Mastery | Arcane Lance; Arcane Surge; Astral Torrent | Mana Discipline; Arcane Resonance |
| Battlefield Control | Arcane Ward; Gravity Well; Glacial Field | Controlled Casting; Ward Mastery |


### Signature abilities and ultimate



| Ability | Effect | Cost / cooldown |
| --- | --- | --- |
| Flame Burst | 180% magic ATK area fire hit; burn | 15 mana / 8s |
| Frost Nova | 120% magic ATK nearby frost hit; chill | 20 mana / 12s |
| Arcane Lance | 260% magic ATK line hitscan; one hit per target | 20 energy / 10s |
| Arcane Ward | Absorb up to 15% max HP for 5s; no invulnerability | 20 mana / 20s |
| Astral Cataclysm | Four area pulses at 125% magic ATK each; 3s committed cast sequence | 100 energy / 90s |

All values provisional. Four active slots, four selectable passives, one ultimate. Three ranks per ordinary skill; example Flame Burst 180/200/220%, modifier options wider area or longer burn or shorter recovery (one equipped). Passive effects and caps require balance review. Ultimate pulses are independently validated; no automatic i-frames. Full design pool becomes 90 branch nodes plus six ultimates; initial signature scope 24 active abilities and six ultimates.


### Ranged ability reach and area · provisional



| Class | Ability | Range (studs) | AoE radius (studs) |
| --- | --- | --- | --- |
| Ranger | Piercing Arrow | 90 | — |
| Ranger | Volley | 65 | 12 |
| Ranger | Snaring Shot | 60 | — |
| Ranger | Hunter’s Mark | 75 | — |
| Ranger | Celestial Barrage | 85 | 20 |
| Mage | Flame Burst | 50 | 10 |
| Mage | Frost Nova | Self | 12 |
| Mage | Arcane Lance | 65 | — |
| Mage | Arcane Ward | Self | — |
| Mage | Astral Cataclysm | 60 | 18 |
| Cleric | Divine Restoration | 45 | — |
| Cleric | Sacred Ground | 40 | 12 |
| Cleric | Radiant Barrier | 40 | — |
| Cleric | Judgement | 50 | — |
| Cleric | Sanctuary of Light | Self | 22 |

Dash indicates no specified radial area, not zero-width hit geometry. Self means no remote target selection. Mage ultimate uses its explicit 60-stud limit rather than the 65-stud class default.

CHAPTER 09 · COM-D07 · B

## Damage, stats & elements

Six attributes: STR physical attack/posture, DEX precision/crit, VIT health, INT magic/mana, AGI speed/stamina recovery, WIS healing/resistance/mana recovery. Physical, magical and rare true damage are separate from elemental tags. No random accuracy misses. Server validates hit, defense eligibility, coefficient, modifiers, crit, mitigation, shields, HP/posture/status.



| Formula / stat | Baseline |
| --- | --- |
| Effective defense | max(0, DEF × (1 − % penetration) − flat penetration) |
| Armor mitigation | DEF / (DEF + 100), capped 80% |
| Base crit | 5% chance / 150% damage |
| Crit caps | 75% chance / 250% damage |
| Attack speed cap | 40% |
| Elements | Fire, Frost, Lightning, Earth, Wind, Holy, Dark + neutral |


### Design requirements & tuning notes

Swept melee volumes, hitscan, homing and selected physical projectiles; one hit per target per authorized strike. Statuses include bleed, burn, poison, chill, freeze, shock, fracture, corruption, weaken, silence, root, stun and mark. Baseline hard CC diminishing returns 100/50/25/0%; bosses immune to ordinary hard CC. Elemental reactions deferred. Exact attribute conversions open.


### Mage damage and elements

Neutral arcane is magical damage, not an eighth element. Fire applies burn, frost applies chill, lightning may apply shock through authored skills. Use magic defense and applicable elemental resistance; no automatic elemental reactions. Critical eligibility follows shared rules. AoE and multi-hit effects must not multiply resource generation or bypass crowd-control diminishing returns.

CHAPTER 10 · COM-D08 · A

## Enemy combat

Traditional enemy AI is the approved scope, not advanced tactical AI. Simple state machine: idle/patrol → engage → chase → attack → recover → return or defeat. Predefined attacks, basic perception and threat, fixed configurable spawn points and chase boundaries. No reset while another valid target remains.



| Thornwolf reference | Baseline |
| --- | --- |
| Level / HP / ATK | 2 / 180 / 18 |
| Detection / territory | 25 / 60 studs |
| Quick Bite | 100% ATK, 0.40s windup |
| Lunging Bite | 160%, 0.65s |
| Rending Claw | 130%, 0.55s |
| Feral Pounce | 220%, 1.00s, unblockable |


### Design requirements & tuning notes

Fixed regional levels, safe respawns and meaningful contribution rewards. Advanced utility scoring, coordinated attack reservations, dynamic population and adaptive behavior deferred. Reference enemy stats are not verified against current Studio.


### Enemy interaction

Mage attacks generate ordinary damage threat; no special AI required. Enemy chase and leash remain traditional. Validate ranged attacks against moving enemies, obstacles and reset boundaries; persistent spells expire or lose eligibility on encounter reset.

CHAPTER 11 · COM-D09 · B

## Bosses, dungeons & raids

Authored boss phases and reusable mechanics: spread, stack, cleave, safe zones, interrupts, adds, tethers and soaks. Boss posture provides vulnerability windows; ordinary stagger/knockdown does not interrupt bosses by default. Five-player dungeons with flexible solo-compatible content; ideal tank/3 DPS/healer. Future ten-player raids.



| Mode | HP multiplier | Damage multiplier |
| --- | --- | --- |
| Story | 0.70 | 0.65 |
| Normal | 1.00 | 1.00 |
| Hard | 1.35 | 1.25 |
| Nightmare | 1.70 | 1.50 |


### Design requirements & tuning notes

Story/Normal first; Hard/Nightmare later. Example boss phases 100–70%, 70–30%, 30–0%. Hollow Warden is a noncanonical reference with seven attacks and three phases. Baseline downed 20s, revive channel 5s, return 30% HP; wipe resets current encounter, not defeated bosses. Private instances, checkpoints, idempotent rewards and personal Floor Guardian progression. Exact party scaling and solo revival handling open.


### Party contribution

Mage fills one of the existing three DPS positions, specializing in add clearing and area control. No mandatory Mage slot or increase to five-player party size. Bosses resist ordinary hard CC; Mage contributes posture only through configured attacks and mechanics. Raid size remains ten.

CHAPTER 12 · COM-D10 · B

## Presentation & animation

Progressive anime presentation, class-specific animations, layered VFX, localized hitstop and scalable readability. Weapon trails follow the actual blade only during intended swing windows. Confirmed impact triggers appropriate audio and effects; damage numbers reflect authoritative outcomes. Camera shake and flashes adjustable; other players’ effects reduced when necessary.



| Cue | Meaning |
| --- | --- |
| Neutral | Standard attack |
| Gold | Parry opportunity |
| Crimson | Unblockable |
| Violet | Persistent hazard |


### Design requirements & tuning notes

Use shape, sound and animation as well as color. No global simulation freeze from hitstop. Validate rig, grip, armor clearance, timing, blending, interruption, root movement and multiplayer replication. Rigid modular armor is the primary standard. Exact intermediate presentation timings require source verification.


### Mage animation production

Staff idle, locomotion and grip; three basic casts, charged orb, two heavy branches, four signature casts and ultimate; ward enter/hold/exit, parry/counter, directional dodge and reactions. Reuse compatible shared clips. Release markers align with staff-tip effects and sound; impact effects follow confirmed hits. Distinguish friendly spell circles from hostile telegraphs by shape and outline. Cloth armor must meet established equipment compatibility rules; no new cloth physics requirement.

CHAPTER 13 · COM-D11 · B

## PvP & competitive progression

Consent-based duels and designated PvP zones; safe zones prevent unauthorized damage. Separate PvP balance profiles preserve PvE identity. Equalized ranked arenas remove gear advantage, with seasons and cosmetic rewards reserved for later. Initial foundation is dueling.



| Requirement | Direction |
| --- | --- |
| Participation | Explicit consent / eligible zone |
| Balance | Separate PvP modifiers |
| Ranked | Equalized gear profile |
| Anti-griefing | Safe zones and spawn protection |
| Rewards | Server-owned, no duplication or pay-to-win |


### Design requirements & tuning notes

Baseline duel target 25–60s; investigate persistent equal-skill matchups outside 40–60% after sufficient samples. Rating formula, normalization, disconnect penalties and zone rules remain open; no invented exact approvals.


### Six-class competitive coverage

15 unique cross-class matchups plus six mirrors (21 total). Mage uses separate PvP coefficients, area limits and CC rules; no permanent roots, unavoidable homing or unanswerable burst. Validate counterplay against melee gap closers, Ranger range and Cleric sustain. No new ranked mode or rating formula authorized.

CHAPTER 14 · COM-D12 · B

## Technical architecture

Server-authoritative shared combat engine, client prediction and reconciliation, modular data-driven action definitions. Client submits intent; server validates state, equipment, unlocks, target, range, cooldown and resources before atomic commitment. Server owns hit resolution, crit, invulnerability, damage, status and rewards.



| Pipeline | Responsibility |
| --- | --- |
| Intent | Client input and local feedback |
| Validate | Server eligibility and sequence |
| Commit | Atomic costs and cooldown |
| Execute | Authorized action phases |
| Resolve | Hits, healing, posture, status |
| Replicate | Authoritative outcomes and correction |


### Design requirements & tuning notes

Bounded latency compensation; no arbitrary backdating. Central status scheduling, active-window spatial queries, cached stats, pooled VFX and relevance-filtered replication. Audit existing modules rather than duplicate them. Exact networking limits remain open.


### Mage integration contracts

Register Mage staff actions, magic coefficients, targeting modes, cast release, energy rules and ward absorption in shared definitions. Server owns projectile eligibility, AoE queries, resource grants and cooldowns. Client predicts casting visuals only; deduplicate each cast and strike. Use pooled effects and centralized status scheduling; no separate Mage combat engine.

CHAPTER 15 · COM-D13 · B

## Validation & release

Production-grade automated, multiplayer, security, performance and regression testing. Permanent test IDs, deterministic scenarios, controlled RNG, independent formula expectations and evidence tied to build fingerprints. Director evaluates feel; agents perform technical validation.



| Gate | Scope |
| --- | --- |
| G1 | Engine foundation |
| G2 | Swordsman reference experience |
| G3 | Six classes and cooperative expansion |
| G4 | Release readiness |


### Design requirements & tuning notes

18 QA suites; mandatory tests 100% pass, no unresolved P0/P1, explicit P2 disposition. Baseline director score ≥8 average, each ≥7. Test 1/2/5/10/20 and candidate 30–50 players; target 30 FPS low-end mobile, 60 mid-range PC, combat server P95 under 4ms provisional. No skipped test counts as pass. No implementation, publishing, spending or live persistence authorized.


### Six-class acceptance and balance



| Class | Sustained DPS index | Burst index | Survival index |
| --- | --- | --- | --- |
| Guardian | 70 | 65 | 100 |
| Swordsman | 100 | 100 | 75 |
| Assassin | 105 | 135 | 45 |
| Mage | 105 | 120 | 45 |
| Ranger | 105 | 105 | 55 |
| Cleric | 75 | 65 | 70 |

Illustrative indices, Mage values newly proposed. Test single-target and AoE separately, mana sustainability, casting interruptions, ward depletion, projectile walls, MP sustainability, no-refund and restoration-exploit tests, zero offensive stamina, solo viability, party contribution and all 21 PvP matchup types. Six classes must pass Gate 03. Update balance manifest and Obsidian separately; no implementation authorized.


### Range validation requirements

Test all three ranged classes at just inside, exactly at and just outside each configured limit; verify lock-on never extends reach, line-of-sight rejection, self-centered areas, ability overrides and server rejection of forged distant targets. Numerical tuning deferred by Director.

