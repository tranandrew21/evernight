# CPI-001 proposed Claude Skills architecture

**Superseded by the implemented skills ([`CPI-002_GATE_A_SUBMISSION.md`](CPI-002_GATE_A_SUBMISSION.md)):** the director chose to expand `evernight-animation` instead of creating `animation-production`; the new skills are `evernight-vfx`, `evernight-sfx`, `evernight-creative-qa` and `evernight-ability`.

**Status: PROPOSED (CPI-001 design review).** No skill has been created, changed or enabled. Building them is milestone M2, after approval.

## 1. Format and compatibility

- **Format:** one folder per skill, holding `SKILL.md` with YAML front matter (`name`, `description`), a short body, and `references/`, `scripts/` and `examples/` folders read only on demand (progressive disclosure).
- **Compatibility evidence:** the installed Claude Code (2.1.333) already loads skills in this format from the user folder (`roblox-vfx-animation`) and from a project folder (`evernight-animation`). The descriptions decide activation, so they must be specific enough to stay silent during unrelated work (UI, economy, documentation).
- **Size budget:** `SKILL.md` ≤ about 2,500 tokens. Each reference file covers one topic. Scripts are invoked, not pasted.
- **Location (CPI-D3):** recommended canonical text in this repository under `skills/<name>/`, reviewed by PR like any standard, then copied to the local session folders that need it. Which nested project folders Claude Code discovers skills from is checked with a trigger test at M2 before rollout.

## 2. Authority rules shared by every skill

1. GitHub `main` and recorded director decisions win over any skill text.
2. Skills describe **how** to produce and check work. They never contain gameplay values, timings, colours or loudness targets of their own: they cite the governing document and stop when a value is missing.
3. Every skill repeats the hard limits: no Studio edits without the lock; no uploads, publishing, installs or spending without approval; never edit another workstream's Blender or locked sources; never approve one's own work.
4. Evidence rule: never state that something was seen or heard unless it was. Agents can view rendered stills but cannot hear audio.
5. When the third-party `roblox-vfx-animation` skill also loads, Evernight skills govern, and its upload script is never used without approval.

## 3. The five skills

### 3.1 `animation-production` (evolves `evernight-animation` v1.0)

- **Description (draft):** "Evernight character and combat animation in Blender: specifications, blocking, polish, QA, export and Roblox hand-off for R15 rigs with Evernight equipment. Use for any Evernight animation task."
- **Why evolve, not add:** v1.0 already holds the hard limits, timing authority, control rig, grip and clipping rules, export conventions and the QA script. A second animation skill would create two authorities.
- **Changes at M2:** move §12–§14 lessons into `references/lessons-AN-SWD-001.md`; add `references/body-mechanics.md` (F-A2…F-A9), `references/review-renders.md` (camera set, contact sheets, motion-trail plots), and the event names decided on #116; slim `SKILL.md` to the procedure and gates.
- **Governing documents:** COMBAT-001; EVN-EQP-STD-001; ANI-01…04; EVN-ANIM-EVT-001; the rig and equipment records.
- **Evidence:** QA script output; renders from 4 angles plus the gameplay camera; contact table; timing table.
- **Gates:** specification → blocking → polish → export → runtime (each separate).

### 3.2 `vfx-production` (new)

- **Description (draft):** "Evernight combat and ability visual effects: design, procedural meshes and textures in Blender, flipbooks, and Roblox Trail, Beam, ParticleEmitter and Attachment setup, budgets and readability. Use for any Evernight VFX task."
- **Body:** effect brief template (purpose, primary read, colour per #20 or a later VFX record, timing from COMBAT-001); layer recipe; budget; Studio procedure under the lock; cleanup and pooling.
- **References:** `shape-colour-readability.md`; `timing-and-layering.md`; `blender-procedural.md` (crescents, rings, gradients, flipbook packing, the *Standard* view transform); `roblox-primitives.md`; `budgets.md`. Points to the third-party skill's measured references instead of copying them.
- **Scripts (M3):** flipbook packer; a read-only Luau effect budget counter.
- **Gates:** brief → still frames → in-motion strips → runtime.

### 3.3 `sfx-production` (new)

- **Description (draft):** "Evernight sound effects: synthesis and processing in Blender's Python (numpy, aud), layering, variation, loudness and spectrum analysis, and delivery to the Evernight runtime audio framework. Use for any Evernight SFX task."
- **Body:** cue sheet template (event, marker, layers, variants); synthesis recipes as parameters, not samples; render at 48 kHz WAV; analysis report; delivery to the #117 catalog contract; listening review by the director.
- **References:** `synthesis-recipes.md` (whoosh, impact, metal, magic charge and release, footsteps, ambience beds); `mixing-and-loudness.md`; `roblox-audio.md` (formats, limits, permissions, spatial systems).
- **Scripts (M3):** `evn_audio_report.py` (peak, true peak, LUFS integrated and short-term, crest, spectral centroid and band energy, spectrogram PNG).
- **Gates:** cue sheet → technical report → director listening → runtime.

### 3.4 `creative-quality-assurance` (new)

- **Description (draft):** "Evernight creative asset review for animation, VFX and SFX: automated checks, evidence packages, cross-discipline synchronization and director review sheets. Use when validating or reporting on Evernight creative assets."
- **Body:** runs the checks in the [quality framework](CPI-001_QUALITY_FRAMEWORK.md); separates automated results from subjective review; builds the evidence package; never approves.
- **Independence:** when used for an independent audit, it runs in a separate session from the producing one.

### 3.5 `ability-production` (new, orchestration)

- **Description (draft):** "Evernight class ability production across animation, VFX and SFX: reading the ability's approved design, building the cue sheet and coordinating the discipline skills. Use when producing a complete Evernight ability or attack."
- **Body:** reads the ability's approved COMBAT-001 entry; builds one cue sheet (time, marker, animation pose, VFX layer, SFX layer, server event); hands each part to its discipline skill; then runs `creative-quality-assurance`. Stops when the design has a gap.
- **Never:** invents values or mechanics, or changes balance.

## 4. Activation tests (M2)

| Prompt | Expected skills |
|---|---|
| "Polish the opening slash recovery" | animation-production |
| "Make the hit-1 crescent effect" | vfx-production (third-party may co-load; Evernight governs) |
| "Make three swing whoosh variants" | sfx-production |
| "Validate the slash package" | creative-quality-assurance |
| "Produce the Rising slash end to end" | ability-production plus the discipline skills |
| "Fix the inventory sort order" | none |
