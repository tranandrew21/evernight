# VFX decision register (recovered and reconciled)

**Status: RECONCILIATION RECORD (CPI-002, 2026-12-03), submitted for director confirmation at Gate A.** This file records what could be recovered about the VFX decisions. It does not create new decisions and does not replace any.

**Director statement (CPI-001 review, 2026-12-03):** VFX-D01 through VFX-D09 were previously approved as **Option C**. Missing documentation is not evidence that the decisions were never made.

## 1. Search performed

| Source | Result |
|---|---|
| GitHub `main`, every remote branch and the full commit history (`VFX-D0`, "Progressive Cinematic", "Cinematic Fantasy", "Option C", "VFX Bible", "VFX Design") | Only one origin: the EVN-STD-AI-001 commit `ba54465` (2026-12-02), which registered **VFX-D01-C** and noted "no record found" |
| GitHub issues, PRs and comments | Issue #20 (Arcane Crescent style), issue #5 (Phase 1.1 combat VFX), issue #88 (weapon gating). No VFX-D02…D09 text |
| Command Center `index.html` (all revisions) | Combat Bible Ch12 presentation directions; no VFX decision table |
| Brain: Obsidian vault | Only mirrors of the standards registry and reconciliation (same "no record" note) |
| Local project folder (reports, design notes) | No match |
| Local Claude Code session records | **One source:** the director's EVN-STD-AI-001 assignment (2026-12-02), section "9. VFX Standards", which names VFX-D01 Option C and lists the directions it covers (below) |
| Claude.ai project chats ("Game Development HQ", where issue #20 says the reference art was made) | **Not accessible** from this workstation's tools |

## 2. Recovered decisions

| ID | Decision | Source | Status |
|---|---|---|---|
| **VFX-D01-C** | **Progressive Cinematic Fantasy.** Directions named with it by the director: recognizable combat VFX from level 1; a distinct visual identity for each active combat skill; VFX intensity and complexity increase with progression; animation-first presentation; combat readability; weapon trails positioned correctly on the blade; synchronized with authoritative gameplay; multiplayer scalability; mobile performance; original Evernight visual identity | Director assignment EVN-STD-AI-001 §9 (2026-12-02); director statement 2026-12-03 | **Approved (director statement)**; full original wording not recovered |
| VFX-D02 … VFX-D09 | Approved as part of Option C (director statement) | Director statement 2026-12-03 | **Individual wording not recovered: documentation blocker CPI-B13** |
| COM-D10-B | Progressive anime presentation, layered VFX, localized hitstop with no global freeze; trails only in real swing windows; impacts on confirmed hits; adjustable shake and flash; other players' effects reduced; gold / crimson / violet cues backed by shape and sound | COMBAT-001 Rev 2.1 Ch12 | Approved |
| CMB-05 | No weapon attack, trail, VFX or audio without an equipped, drawn, ready weapon | CGA-03 CP2 acceptance (#88) | Approved for development |
| VFX-SCOPE-WPN001 | The Swordsman light-chain VFX (trail, crescent, confirmed-hit flash, sparks, ring) apply only to the longsword WPN-001 used in the animation, attached to its `TrailBase` / `TrailTip`; no other weapon shows them unless the director approves effects for it. Runtime check at Gate C: an attack with another weapon shows none of these effects | Director, 2026-12-04 ("make sure that the VFX only applies to the longsword that is being used in the animation and no other weapon") | Director instruction |
| ARC-1 (issue #20) | Arcane Crescent, Option 1, moderate intensity: hit 1 thin crescent, hit 2 larger rising diagonal arc, hit 3 overhead cleave with restrained sparks; white core, cyan main trail, deep blue tapered translucent edges | Issue #20 | Style approved; its timings are provisional |

The ten directions under VFX-D01-C may correspond to VFX-D02…D09, but the records do not show which direction carries which ID. This register **does not assign IDs to them**.

## 3. Reconciliation

| Topic | Records | Reading applied (stricter, until the director confirms) |
|---|---|---|
| Timing | Issue #20 suggests 0.35 / 0.40 / 0.55 s; COMBAT-001 sets 0.45 / 0.42 / 0.50 s | **COMBAT-001 governs** (director, CPI-001 review). VFX follows the combat timeline; #20 keeps shape, colour and intensity |
| Hit-1 shape | #20: "thin horizontal" crescent. Director review of AN-SWD-001 (PR #82, C-1): the opening slash is a **high-right → low-left diagonal** cut | Trails and crescents follow the actual blade (COM-D10-B). The hit-1 crescent follows the approved diagonal path; the word "horizontal" in #20 is put to the director (CPI-B14) |
| Progression | VFX-D01-C: intensity rises with progression; COMBAT-001 Ch01: starter equipment stays grounded, later abilities become more dramatic | Consistent: moderate starter effects (#20 "moderate intensity"), escalation later |
| Readability | VFX-D01-C, COM-D10-B, VFX-02 | Effects never hide telegraphs or targets; other players' effects reduced |
| Platform | VFX-D01-C names mobile performance; Christmas Alpha is PC-first, mobile deferred | Budgets are set so mobile remains possible; mobile validation deferred with the platform |

## 4. Information requested from the director

1. The original text of **VFX-D02 to VFX-D09** (or the chat or document where Option C was approved), so each can be recorded under its own ID.
2. Confirmation that the ten directions in §2 are the content of Option C.
3. CPI-B14: whether "horizontal" in issue #20 is superseded by the diagonal opening slash direction.

Until then the skills cite **VFX-D01-C as listed in §2**, COM-D10-B, CMB-05 and issue #20, and they never invent the missing decisions.
