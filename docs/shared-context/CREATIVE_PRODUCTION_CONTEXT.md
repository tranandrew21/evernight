# Creative production context (compact brief)

**Status: Gate A approved with conditions (2026-12-04); CPI-003 at Gate B: Swordsman opening-slash animation approved by the director after notes (r24b, 2026-12-04); VFX and SFX on hold after director review (VFX to be built mainly in Roblox, not on the exact slash path; SFX does not read as a sword slash); second attack restarted by the director as a horizontal right-to-left swing (same timing; draft h6b stored); `evernight-sfx` v2.1: director approved the organic smooth whoosh (B3) for the opening slash, the default swing method until v3.0 (not integrated or uploaded); `evernight-sfx` v3.0 (2026-12-04, director-approved for implementation): Foley-first anime sword slash from CC0 recordings by sample transformation, Opening Slash candidate A (clean, fluid) chosen by the director as the permanent Swordsman audio quality reference (B and C not chosen), B3 kept as the fallback; Reverse Slash sound (on the horizontal draft h6b) matched to A, approved by the director; Overhead Cleave sound (on draft o24, very anime): round 3 rejected by the director ("sounds like chopsticks falling on the floor"); round 4 (no click transients: heavy katana cut, smooth B3 air body, one sustained metallic sheen) approved by the director 2026-12-04; Swordsman impact sounds (`Combat.Hit` light and heavy, confirmed-only, from four more director-approved CC0 packs) approved by the director 2026-12-04; third attack (Overhead Cleave) draft o24 awaiting director review; `evernight-vfx` overhauled to v2.0 with a three-hit combo VFX benchmark, approved by the director "for now" (provisional; open choices undecided; not integrated or uploaded), and v2.1 (hit 3 made to pop more) chosen by the director; Guardian slash on hold.** Read this brief instead of the full package when a task only needs the current state.

## Where things are

- **Shared rules:** `design/creative-production/CREATIVE_PRODUCTION_STANDARDS.md` (authority, hard limits, perception, gates A/B/C, cue sheets, semantic markers, VFX and SFX rules).
- **Checks:** `design/creative-production/CPI-001_QUALITY_FRAMEWORK.md`.
- **VFX decisions:** `design/creative-production/VFX_DECISION_REGISTER.md` (VFX-D01-C directions recovered; D02…D09 wording missing).
- **Gate A decision:** `design/creative-production/CPI-002_GATE_A_SUBMISSION.md` §9. **Gate B submission:** `design/creative-production/CPI-003_GATE_B_SUBMISSION.md`.
- **Skills (local project folders, baseline accepted at Gate A):** `evernight-animation` v2.0 (Animations), `evernight-vfx` (v2.0 2026-12-04, approved by the director "for now": concise skill plus references for art direction, Roblox native vs baked vs Blender-only techniques, recipes, pipeline and validation; blade-trajectory extraction, procedural assets and a Roblox-faithful preview; v1.0 kept as a local backup), `evernight-sfx` (v3.0 2026-12-04: Foley-first sample transformation of approved CC0 recordings for swings and slashes, with take scoring, denoise, varispeed, envelope reshaping and blade-peak alignment; director-approved organic smooth whoosh B3 kept as the procedural fallback; design brief; references for metal, magic and reference analysis; v2.1 kept as a local backup), `evernight-creative-qa`, `evernight-ability` (project root). The third-party `roblox-vfx-animation` skill is user-invocable only in the Evernight folders (model-level check: invoked in 0 of 7 tests).

## Key rules

- COMBAT-001 is the only timing authority (opening slash 0–0.140 / 0.140–0.240 / 0.240–0.450 s). Presentation never changes mechanics.
- Runtime: existing `VFXController` and the CGA-04 r2 audio framework (#117). No new runtime systems.
- Agents view stills but cannot hear; the director listens and scores (average ≥ 8, none below 7). No self-approval.
- No Studio without the lock; no uploads, installs or publishing without approval.

## Benchmark

Swordsman opening slash, authored from scratch; Stage C r3 stays unchanged as the comparison. Gates: A production readiness (**approved with conditions 2026-12-04**) → B integrated creative review (**CPI-003 submitted 2026-12-04**: animation r19, VFX v5, SFX v1, offline only; after director notes the animation is approved at r24b with a locked cutting plane, in-plane recovery and a raised, inward-leaning guard, see the submission §6) → C runtime acceptance (not started). Known defects D-1…D-5 and decisions B-1…B-6 are in the Gate B submission. Animation Blender confirmed for this work but holds unsaved edits from another task; it was left untouched.

## Open

CPI-B13 (VFX-D02…D09 wording), B14 (#20 "horizontal" vs diagonal slash; authored result is diagonal, put to the director at Gate B), B15 (LUFS: installation not approved at Gate A, so unmeasured), B17 (marker names with #116). CPI-B7 resolved for CPI-003.
