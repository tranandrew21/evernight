# Evernight Creative Production Bible: outline

**Status: PROPOSED OUTLINE (CPI-001 design review).** Per the director's scope reduction (2026-12-03), the shared rulebook is [`CREATIVE_PRODUCTION_STANDARDS.md`](CREATIVE_PRODUCTION_STANDARDS.md); a fuller Bible is written only if the director asks for it. The Bible itself is written at milestone M1, only after approval. It is a **supplement** to the existing design bibles: it explains *how* Evernight produces animation, VFX and SFX, never *what* the game's values are. It never silently overrides an approved director decision.

## Authority hierarchy

| Rank | Source | Examples | Rule |
|---|---|---|---|
| 1 | **Director-approved decisions** | `memory/PROJECT_CONTEXT.md` entries, director PR comments | Always win |
| 2 | **Design bibles and approved records** | COMBAT-001, Game Design Bible, EVN-EQP-STD-001, issue #20 (Arcane Crescent style) | Define what is made: timing, style, mechanics |
| 3 | **Standards registry** | ANI-*, VFX-*, CMB-05 | Binding production standards |
| 4 | **Creative Production Bible** (this document) | Methods, quality criteria, evidence | Defines how; adds no gameplay value |
| 5 | **Claude Skills** | animation-production, vfx-production, sfx-production, creative-quality-assurance, ability-production | Procedures that implement rank 4; never a source of values |
| 6 | **Individual assignments** | AN-*, VFX-*, SFX-* briefs | Narrow the scope; never waive a higher rank |

A conflict between ranks follows the stricter reading and is reported to the director, as `CLAUDE.md` requires.

## Planned chapters

| Ch. | Title | Content |
|---|---|---|
| 1 | Purpose and scope | Goals; what the Bible is not (no engine, editor or value authority) |
| 2 | Authority and approval | The hierarchy above; gates; evidence rules; self-approval ban; perception honesty |
| 3 | Evernight creative identity | Medium-fast anime action; Progressive Cinematic Fantasy (pending DEC-03); rigid R15 silhouette-first design; cue colours backed by shape and sound |
| 4 | Animation craft | Principles for rigid R15; body mechanics, centre of gravity, kinetic chain; combat phases; weapon momentum; foot planting; IK/FK; curves and spacing; robotic and floaty causes |
| 5 | Animation pipeline | Blender, the control rig, specification → blocking → polish → export → runtime; markers; review renders |
| 6 | VFX craft | Shape language, value and colour, timing, layering, readability in multiplayer |
| 7 | VFX pipeline | Procedural meshes and textures, flipbooks, Roblox primitives, budgets, pooling and cleanup |
| 8 | SFX craft | Synthesis, transients, whooshes, impacts, magic, ambience, mixing, spatial audio, variation |
| 9 | SFX pipeline | Blender Python synthesis, analysis, loudness, delivery to the runtime audio framework, permissions |
| 10 | Ability production | Cue sheets; how the three disciplines meet the server timeline |
| 11 | Quality framework | The [quality framework](CPI-001_QUALITY_FRAMEWORK.md) |
| 12 | Tools and capabilities | The capability matrix; what agents can and cannot perceive; what needs approval |
| 13 | Glossary and sources | Terms and the [source register](CPI-001_SOURCE_REGISTER.md) |

## Brain and Command Center

- **Brain:** a compact brief, [`docs/shared-context/CREATIVE_PRODUCTION_CONTEXT.md`](../../docs/shared-context/CREATIVE_PRODUCTION_CONTEXT.md), lets agents load creative production context in a few hundred tokens.
- **Command Center:** CPI-001 appears as a roadmap item (`ROADMAP_STATUS.json`). A "Creative Production" panel next to the Animation Design Studio tab is proposed for M1. It is not built in this proposal, because `index.html` changes need their own review.
