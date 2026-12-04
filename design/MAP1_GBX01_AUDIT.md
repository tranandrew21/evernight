# Map 1 GBX-01: documentation and spatial requirements audit (summary)

**Status:** **accepted** by the director 2026-12-03 as a completed documentation audit. This acceptance is not independent technical validation of the existing Studio world. Planning only. No Studio, Blender, asset or gameplay changes.
**Audited commit:** `main` **`8305e906`**.
**Brief:** `docs/shared-context/MAP1_CONTEXT.md` (PR #110, unmerged).
**Next:** [GBX-02 decision package](MAP1_GBX02_DECISION_PACKAGE.md).

This is the sanitized public summary. The complete technical report stays local as the detailed reference: coordinates, internal place and asset IDs, measured routes and source-file traces. Spatial facts from local implementer reports are not independently verified.

## Sources

- **Narrative:** Chapter 1 working baseline v1.0 (`index.html` → `section#story`). Checked unchanged since the R3 narrative commit `e3364456`.
- **Decisions:** `design/TUTORIAL_AND_SYSTEM.md`, `design/PHASE_2_2_1_R2.md`, `design/PHASE_2_2_1_R3_DECISIONS.md` (D-01–D-22), `design/CORE_GAMEPLAY_ALPHA.md`, `design/CORE_GAMEPLAY_SYSTEMS.md`, `docs/game-design-bible/GAME_DESIGN_BIBLE.md` §12, `docs/shared-context/MISSING_DOCUMENTATION.md`, `memory/PROJECT_CONTEXT.md`.
- **Spatial:** the R3 quest-world and NPC matrices, plus the Phase 2.2.2 Batch 01 and 02A/05A construction reports (local, implementer-reported).

## Verified content

| Item | Count | Notes |
|---|---|---|
| Main quests | 12 (CH01-MQ01–MQ12) | Matches the source and the R3 matrix |
| Side quests | 5 (CH01-SQ01–SQ05) | |
| Discoveries | 5 (HD01–HD05) | Missed entries recoverable later |
| Encounters | 3 main + 1 optional | Thornwolves (MQ07, MQ09, optional SQ05), Mosslings (MQ08); no boss |
| Named NPC and non-physical roles | 10 | Mara, Edda, Seren, Garrick, Aldren, Finn, Rowan, Tavin, the Nexus attendant, the voice / System |
| Cinematics | 8 | All skippable without skipping state transitions |
| Persisted choice flags | 6 | Affect later dialogue only |

## Spatial baseline

- **R3 is the director-accepted working layout.** Native terrain for Lumen's Rest and Whisperwood exists at L1, and so do the Old Ward Gate, Forgotten Watchpost, Collapsed Lookout and Forgotten Sanctuary ruins (implementer-reported).
- **Domestic buildings are not built.** The VB001 r2 library and its reference buildings exist.
- **All 55 R3 story markers** are reported placed on walkable ground.
- **The Nexus** is a separate Blender project (NEX-001, PR #108, pending).

**Zones (proposed IDs):**
- V Lumen's Rest
- V-G Old Ward Gate
- W-A Lower Whisperwood
- W-B Mossling Grove
- W-C Great Oak
- W-D Collapsed Lookout (optional)
- W-E Hidden Stream (optional)
- W-R Ravine
- W-F Upper Whisperwood and Watchpost
- S Forgotten Sanctuary
- N Nexus arrival (external)

## Quest-to-location mapping

| Quest | Zone | Layout state |
|---|---|---|
| MQ01 A New Morning | V, Bellwyn Inn | Ready (D-01) |
| MQ02 Where the Lanterns Burn | V, square | Ready (D-02) |
| MQ03 The Hunter's Oath | V, outpost | **Re-check:** "confirm existing class" conflicts with no class at creation |
| MQ04 A Hunter's First Weapon | V, forge | **Re-check:** class acquisition; three launch classes |
| MQ05 The Weight of a Weapon | V, training grounds | **Re-check:** three launch classes (D-07 applied) |
| MQ06 Beyond the Village Walls | V → V-G → W-A | Ready (D-05 infirmary) |
| MQ07 Teeth in the Thicket | W-A | Ready |
| MQ08 The Forest Remembers | W-B → W-C | Ready; the "defend" format is open |
| MQ09 The Missing Patrol | W-F, Watchpost | Ready (D-03, D-20) |
| MQ10 The Door That Should Not Exist | S, forecourt | Ready (D-08 unique door asset) |
| MQ11 What Was Left Behind | S, inner chamber | Ready (D-09) |
| MQ12 The Unwritten | S → N | **Blocked by design:** placeholder dependency |

Side quests sit in V (SQ01–SQ04) and V → W-E (SQ05). Discoveries: HD01 and HD02 in V, HD03 off route in Whisperwood, HD04 at W-D, HD05 in S.

## Findings since R3

| # | Finding |
|---|---|
| F1 | Classes are no longer chosen at creation (binding), so Chapter 1 must grant the class. No class-acquisition quest contract exists, and MQ03/MQ04 need revision |
| F2 | The launch scope is three classes. The layout has six class stations and displays. Ranged spacing in the combat glades is untested |
| F3 | The proposed Blender-authoritative pipeline (PR #110) would supersede a Studio-generated world. A source-of-truth decision is needed |
| F4 | The approved jog (14 studs/s) puts the main route at about 96 s, below R2's 2–3 minute direct-traversal target |
| F5 | The Nexus exists as a Blender project. The arrival point and the transfer contract are still undefined |
| F6 | Scripted Chapter 1 lighting states (morning → night → fracture) should follow zone boundaries |

## Open items

25 open items: 7 greybox-blocking (U-01–U-07) and 18 non-blocking (U-08–U-25). They are listed with owners in the [GBX-02 decision package](MAP1_GBX02_DECISION_PACKAGE.md). No gameplay values were set or invented.

## Not covered

- No independent verification of the R3 or construction reports.
- No Studio or Blender inspection beyond confirming that the Map 1 Blender instance is connected.
