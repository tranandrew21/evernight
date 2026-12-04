# Creative production context (compact brief)

**Status: PROPOSED (CPI-001, pending director review).** Nothing here is approved or binding. Read this brief instead of the full CPI-001 package when a task only needs the current state.

## Current state (2026-12-03)

- **Animation:** strong pipeline exists. The `evernight-animation` skill v1.0 (pending, PR #78), the EVN-CTRL-R15 control rig and QA script, AN-SWD-001 Stage C r3 as a conditional development baseline, AN-LOC locomotion accepted.
- **VFX:** no VFX Design Bible. Authority: COMBAT-001 Ch12 and issue #20 (Arcane Crescent style). VFX-D01-C has no record (DEC-03).
- **SFX:** no audio design standard. Runtime audio framework pending (CGA-04 r2, PR #117). Marker convention draft EVN-ANIM-EVT-001 (PR #116).
- **Timing authority:** COMBAT-001 only. Opening slash: windup 0–0.140 s, active 0.140–0.240 s, recovery 0.240–0.450 s.

## CPI-001 proposal

- **Package:** `design/creative-production/` (proposal, source register, skills architecture, quality framework, Bible outline).
- **Proposed skills:** animation-production (evolves `evernight-animation`), vfx-production, sfx-production, creative-quality-assurance, ability-production. None exist yet.
- **Tools:** existing only (Blender 5.3 with numpy, EEVEE, FFmpeg and `aud`; the Roblox Studio MCP). No installs.
- **Perception:** agents can view rendered stills and frame strips; agents cannot hear. The director reviews all audio.
- **Benchmark:** Swordsman opening slash, plan only, stages B0–B7, each gated.

## Decisions pending

CPI-D1…CPI-D8 (see `design/creative-production/CPI-001_PROPOSAL.md` → Decisions requested).
