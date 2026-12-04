# CPI-001: Creative Production Intelligence initiative (proposal)

| Field | Value |
|---|---|
| Status | **PROPOSED: submitted for director design review.** Nothing in this package is implemented, approved or binding |
| Read against | `main` @ `508531d7fc4ab61fa1cc9b74c2e174602da2a4e7` (2026-12-03) |
| Scope | Documentation and planning only. No Studio edit, Blender edit, asset change, upload, install or new skill activation |
| Companion files | [Source register](CPI-001_SOURCE_REGISTER.md) · [Skills architecture](CPI-001_SKILLS_ARCHITECTURE.md) · [Quality framework](CPI-001_QUALITY_FRAMEWORK.md) · [Creative Production Bible outline](CREATIVE_PRODUCTION_BIBLE_OUTLINE.md) |

**Goal.** Raise the quality and speed of in-house animation, VFX and SFX using the tools already installed: Blender 5.3 (bpy, numpy, EEVEE, its built-in audio and video libraries), the Roblox Studio MCP and Claude Code skills. CPI-001 builds **knowledge and procedures, not software**. It adds no engines, editors, paid tools, plugins or MCP servers.

**Headline finding.** Evernight already has a strong animation pipeline: the `evernight-animation` skill v1.0, the EVN-CTRL-R15 control rig, the QA script and the lessons from AN-SWD-001 Stages A to C r3. VFX and audio have **no design bible, no production standard and no skill** of their own. CPI-001 should therefore **extend what exists for animation**, and **add the missing VFX, SFX and cross-discipline QA layers**. It should not build a second, parallel animation system.

> **Director review 2026-12-03: conditionally approved.** The skills architecture, milestones (§8), benchmark plan (§9) and effort (§10) are **superseded** by [`CPI-002_GATE_A_SUBMISSION.md`](CPI-002_GATE_A_SUBMISSION.md). This file is kept as the CPI-001 record.

**Deliverables map.** 1 Environment audit (§1) · 2 Research findings and sources ([source register](CPI-001_SOURCE_REGISTER.md)) · 3 Skills architecture ([skills](CPI-001_SKILLS_ARCHITECTURE.md)) · 4 Bible outline ([outline](CREATIVE_PRODUCTION_BIBLE_OUTLINE.md)) · 5 Quality framework ([framework](CPI-001_QUALITY_FRAMEWORK.md)) · 6 Capability matrix (§6) · 7 Blockers (§7) · 8 Milestones (§8) · 9 Benchmark plan (§9) · 10 Effort (§10).

---

## 1. Existing environment audit

### 1.1 Governing documents (on `main`)

| Area | What exists | Status | CPI-001 relevance |
|---|---|---|---|
| Combat timing and presentation | COMBAT-001 Rev 2.1 (`docs/game-design-bible/COMBAT_DESIGN_BIBLE.md`; `index.html#combatBible`) | Director-approved; numbers are provisional baselines | **Sole timing authority.** Opening slash: windup 0–0.140 s, active 0.140–0.240 s, recovery 0.240–0.450 s. Ch12: layered VFX, localized hitstop with no global freeze, trails only in real swing windows, impacts only on confirmed hits, colour cues (gold, crimson, violet) backed by shape and sound |
| VFX direction | Registry §9: COM-D10-B (approved); VFX-D01-C "Progressive Cinematic Fantasy" (**CONFIRM: no record found**, DEC-03); VFX-02 (partly CONFIRM) | Partial | **No VFX Design Bible exists.** The only detailed VFX style record is issue #20 (Arcane Crescent) |
| Arcane Crescent | Issue #20: hit 1 a thin horizontal blue-white crescent; white core, cyan main trail, deep blue tapered translucent edges; moderate intensity | Style approved in the issue; timings provisional | Its suggested timings (0.35 / 0.40 / 0.55 s) **conflict** with COMBAT-001 (0.45 / 0.42 / 0.50 s). COMBAT-001 wins; the conflict is reported in §7 |
| Weapon gating | CMB-05 | Approved for development | Animation, VFX, trail and audio need an equipped, drawn, ready weapon |
| Rig and equipment | EVN-EQP-STD-001; EVN-RIG-R15-r1 (r2 correction pending, PR #97); WPN-001 `Grip` / `GripOffhand` / `TrailBase` / `TrailTip` | Approved / pending | Trail attachments already exist on WPN-001. Gates G (specifications) and H (production animation) are separate (ANI-01) |
| Animation standards | ANI-01 approved; ANI-02 approved with CONFIRM wording; ANI-03 (records and the `evernight-animation` skill) pending in PRs #77–#90; ANI-04 / DEC-04 (Animation Blender ownership) CONFIRM | Mixed | ANI-02 already forbids claiming motion is validated from isolated keyframes. CPI-001 extends that rule to VFX and SFX |
| Animation event markers | EVN-ANIM-EVT-001 Rev 0.1 (PR #116) | Draft, pending | Proposes `Swing` in place of `SwingFX` / `SwingSFX`; the v1.0 skill still uses the old names. To be reconciled when #116 is decided |
| Runtime audio | CGA-04 r2 audio event framework (PR #117): `Shared.AudioCatalog`, `Shared.AudioCore`, `Controllers.AudioEvents` | Submitted, pending | Already provides marker listeners, variation, spatial emitters, SoundGroups and confirmed-only combat audio. **CPI-001 must use it, not duplicate it** |
| Presentation values | `MISSING_DOCUMENTATION.md`: hitstop, camera shake and other players' effect scale are prototype fixtures | Missing | No CPI-001 asset may hard-code these values |
| Validation gates | COMBAT-001 Ch15: director evaluates feel, agents do technical validation; director score ≥ 8 average, each ≥ 7 | Approved baseline | Adopted as the artistic acceptance gate in the [quality framework](CPI-001_QUALITY_FRAMEWORK.md) |

### 1.2 Brain and Command Center

- **Command Center** (`index.html`) has an `animations` tab (Animation Design Studio) and a `combatBible` tab. There is no VFX, audio or creative production tab.
- **Roadmap** (`ROADMAP_STATUS.json`): AN-SWD-001 is *conditional*, with Stage C r3 accepted as a development baseline, no export, and polish deferred to AN-POL-001. The `VFX` item is *design*: "production status unverified".
- **Brain:** the compact context briefs in `docs/shared-context/` and the one-way Obsidian mirror. There is no creative production brief.

### 1.3 Work in flight (must not be disturbed)

| PR | Content | CPI-001 handling |
|---|---|---|
| #77, #78, #79, #82, #87, #90 | AN-SWD-001 Stages A–C r3 and the animation tooling preflight / skill | Read only. The benchmark (§9) builds on Stage C r3 and never edits its files |
| #91, #95, #103, #105, #112, #116 | Locomotion baselines, export, audio markers | Read only. Marker names follow whatever the director decides on #116 |
| #114, #117 | CGA-04 integration and the runtime audio framework | Read only. SFX skills target the #117 catalog contract |
| #109, #97, #94, #75 | Equipment and rig revisions | Read only |

The Studio lock names **Main Development** (CGA-04 next). The schedule targets Swordsman integration by 2026-12-10 and the Alpha on 2026-12-23/24. CPI-001 asks for **no Studio time** before its benchmark runtime stage (§9, B6), and that stage is scheduled only by the director.

### 1.4 Existing skills and local tooling

| Item | Where | Finding |
|---|---|---|
| `evernight-animation` v1.0 | Local Animation session folder (proposed in PR #78; pending) | Mature: hard limits, COMBAT-001 timing at 60 fps with exact-second events, Option A grip, ARM-001 clipping screens, export conventions, QA script, lessons from Stage C r2 and r3. **This is the base for `animation-production`** |
| `roblox-vfx-animation` | User-global skill folder; MIT licence, third-party | Good general craft references (palettes, layers, budgets, mesh shapes, flipbooks). Its description triggers on *any* Roblox VFX or animation task, so it will co-activate with Evernight skills. It ships an `upload.mjs` that uploads assets through Open Cloud. **Not versioned with Evernight; must not upload without approval** |
| Roblox-provided skills | Studio MCP (`list_roblox_skills`) | Debugging, profiling, scene analysis, device and network simulation. Usable for runtime QA under the lock |
| Blender MCP | Asset Blender (default port) and Animation Blender (separate port, DEC-04) | CPI-001 used neither for editing. Headless, factory-startup Blender was used for the capability probes (§6) |

### 1.5 Gaps, duplication and limitations found

1. **No VFX or audio design authority.** VFX-D01-C has no record, there is no colour, shape, intensity or budget standard beyond COMBAT-001 Ch12 and issue #20, and there are no loudness, frequency or variation standards.
2. **Duplication risk.** A new `animation-production` skill next to `evernight-animation` would create two animation authorities. The third-party skill overlaps `vfx-production`.
3. **Naming drift.** `SwingFX` / `SwingSFX` (skill v1.0) versus `Swing` (EVN-ANIM-EVT-001 draft); `OffhandGrip` / `GripOffhand` (already aliased).
4. **Timing drift.** Issue #20's provisional timings predate COMBAT-001.
5. **No cross-discipline QA.** Animation QA is strong numerically. Nothing yet checks that animation, VFX and SFX agree with one another and with the server timeline.
6. **No listening capability for agents.** Agents can analyse audio but cannot hear it. All SFX artistic judgement is the director's (§7).

---

## 6. Capability verification matrix

Verified 2026-12-03 on this workstation. "Probe" means a throwaway script run in **headless factory-startup Blender 5.3.0** (bundled Python 3.13.13, numpy 2.3.4), writing only to a temporary folder. It did not touch any project file, Blender session or Studio place.

| Capability | Result | How it was verified | Limits |
|---|---|---|---|
| Blender animation authoring | **Available** | Existing AN-SWD-001 / AN-LOC work, control rig and QA script (records in PRs #77–#116) | Animation Blender ownership is DEC-04 (CONFIRM) |
| Rendering stills | **Available** | Probe rendered a procedural mesh with EEVEE to PNG | The `engine` enum under-reports (it listed EEVEE only). Emissive colours wash out under the default view transform; VFX texture renders should use the *Standard* view transform |
| Video (preview) rendering | **Available** | Probe: the bundled FFmpeg offers H.264, AV1, WebM, ProRes and FFV1; audio AAC, FLAC, Opus and PCM | No `ffmpeg` command line on PATH; Blender's internal FFmpeg is enough |
| Multi-angle pose and motion review | **Available** | Existing practice: multi-camera renders, phase sheets, close-ups (PR #90) | Agents judge motion through frame sequences and contact sheets, not real-time playback |
| Frame-by-frame analysis | **Available** | Existing `evn_anim_qa.py` (events, root motion, grip, envelope) and 120/240 Hz contact sweeps | — |
| Procedural VFX meshes | **Available** | Probe built a crescent ribbon from numpy vertices and rendered it | Upload is a separate approval |
| Procedural textures | **Available** | Probe wrote images through Blender's bundled OpenImageIO; numpy image maths | PIL and scipy are not installed (not needed) |
| Flipbook rendering | **Available** (by construction) | Render frame sequence plus a numpy grid packer; Roblox supports 2×2, 4×4, 8×8 and custom layouts | Particle flipbook rate is limited by Roblox (see source register) |
| Python audio synthesis | **Available** | Probe synthesised a 48 kHz 16-bit mono WAV (FM tone plus filtered noise, envelope) with numpy and the standard `wave` module. Blender's `aud` module also offers sine, square, sawtooth, triangle, ADSR, filters, delay, echo, convolver, limiter, pitch and write | System Python has no numpy; use Blender's Python in background mode |
| Audio waveform and spectrogram analysis | **Available** | Probe measured peak −1.01 dBFS, RMS −13.96 dBFS, crest 12.95 dB, spectral centroid 5173.5 Hz, and wrote a spectrogram PNG | Loudness in LUFS (BS.1770 K-weighting and gating) and true peak need about 60 lines of numpy; not yet written |
| Synchronized audio and video review | **Available** (not yet exercised) | Blender's sequencer plus FFmpeg can mux SFX onto rendered motion | — |
| Listening to audio | **Not available to agents** | Agents have no audio perception | Every SFX artistic review is the director's |
| Viewing images | **Available to agents** | Agents viewed the probe renders | Stills and contact sheets only; no motion perception |
| Roblox runtime integration | **Available, gated** | Studio MCP connected (one instance in Play mode, owned by Main Development). Tools include Luau execution, screen and video capture, console output and play control | Requires the lock, director scheduling and, for real assets, upload approval |
| Repeatable creative validation | **Partly available** | Animation: yes (QA script). VFX and SFX: no scripts yet | M3 adds small scripts inside the skills (not standalone software) |

**Missing:** no capability needed by CPI-001 is missing. Nice to have, but **not requested**: scipy (filter design), and a command-line FFmpeg. Neither is required, and neither may be installed without director approval.

---

## 7. Blockers and limitations

| ID | Blocker or limitation | Effect | Proposed resolution (director decides) |
|---|---|---|---|
| CPI-B1 | No VFX design record (VFX-D01-C, DEC-03) | The VFX skill can't cite a binding style beyond COMBAT-001 Ch12 and issue #20 | Confirm or replace VFX-D01-C; adopt #20 as the Swordsman light-chain style record |
| CPI-B2 | Issue #20 timings versus COMBAT-001 | Ambiguous VFX timing | Confirm COMBAT-001 governs; #20 keeps only shape, colour and intensity |
| CPI-B3 | Hit-1 shape versus the authored blade path | #20 says hit 1 is a *thin horizontal* crescent; the Stage C r3 path must be checked before VFX is fitted to it | Benchmark stage B1 measures it; mismatches are escalated, never hidden |
| CPI-B4 | Marker naming (#116 undecided) | Event names in the skills | Skills defer to the EVN-ANIM-EVT-001 decision |
| CPI-B5 | Runtime audio framework pending (#117) | The SFX delivery contract | SFX skill targets the #117 catalog contract; final binding after its decision. Confirm whether it uses `Sound` or the newer `AudioPlayer` / `AudioEmitter` objects |
| CPI-B6 | Presentation values are prototype fixtures (hitstop, shake, effect scale) | No benchmark value may be invented | Use the existing fixtures, report them, and request director values |
| CPI-B7 | DEC-04 Animation Blender ownership unconfirmed | Who authors benchmark motion | Confirm the Animation session owns benchmark animation |
| CPI-B8 | Studio is owned by Main Development during CGA-04 | No runtime benchmark until a slot is granted | B0–B5 run offline; B6 waits for a lock transfer or a director-approved read-only capture |
| CPI-B9 | Uploads (animations, meshes, textures, audio) need approval; audio has monthly import limits and assets need experience permissions | Runtime testing of real assets | One bundled upload request at B6 with an exact file list |
| CPI-B10 | Agents cannot hear | SFX quality | Automated measurements gate technical quality only; the director listens and scores |
| CPI-B11 | Third-party skill co-activation and its upload script | Mixed authority, accidental uploads | Evernight skills state that Evernight governance wins and that `upload.mjs` is not used without approval; director may choose to disable the third-party skill for Evernight sessions |
| CPI-B12 | Christmas Alpha schedule | Competition for agent and director time | CPI-001 implementation is planned around CGA-04 / CGA-05, never ahead of them (§8) |

---

## 8. Proposed implementation milestones

Each milestone ends at a director gate. None starts without approval.

| Milestone | Content | Output | Depends on |
|---|---|---|---|
| **M0** | Design review of this package | Decisions CPI-D1…D8 (below) | — |
| **M1** | Creative Production Bible v1.0 and quality framework v1.0 written from the approved outline | `design/creative-production/` documents, registry rows (proposed IDs CPS-ANI, CPS-VFX, CPS-SFX, CPS-QA) | M0 |
| **M2** | Skills: evolve `evernight-animation` into `animation-production` (or keep the name; CPI-D3); write `vfx-production`, `sfx-production`, `creative-quality-assurance` and `ability-production` | Skill folders in the approved location; trigger tests (each skill loads for its own tasks and stays silent on unrelated ones) | M1; #78 decision |
| **M3** | Validation scripts inside the skills: LUFS / true-peak / spectrogram report; contact sheet and motion-trail renderer; flipbook packer; VFX instance and particle budget counter (Luau, read-only) | Scripts plus a worked example each | M2 |
| **M4** | Swordsman opening slash benchmark (§9) | Benchmark package and comparison review | M2, M3; CPI-B1…B9 resolved or waived |
| **M5** | Retrospective: what changed in quality and time; update the Bible and skills | Revision 1.1 | M4 |

---

## 9. Swordsman opening slash benchmark (plan only)

**Not started. No benchmark asset is produced until the director approves this plan.**

**Purpose.** One complete, original opening slash, with animation, VFX and SFX made under the new standards and judged side by side against what exists today. It proves the pipeline end to end.

**Comparison baselines.**
1. **AN-SWD-001 Stage C r3**, the accepted development baseline in Blender: not exported, and its polish deferred to AN-POL-001.
2. **The in-game opening slash** in the current CGA build, captured only with Studio access granted by the lock owner.

**Fixed inputs (never changed by the benchmark):** COMBAT-001 phase boundaries; the server-bounded advance (clip stays in place); WPN-001 / ARM-001 geometry; the rig; Option A grip; CMB-05 weapon gating; confirmed-only impacts; issue #20 style for hit 1 (subject to CPI-D5); every balance value.

| Stage | Work | Evidence | Gate |
|---|---|---|---|
| **B0 Baselines** | Render Stage C r3 from the standard camera set; capture the in-game slash (read-only, when permitted) | Synchronized videos, contact sheets, timing table | Director confirms the baselines |
| **B1 Specification** | Phase sheet at 60 fps (0 / 0.140 / 0.240 / 0.450 s); key poses as gameplay-camera silhouettes (10–15 studs, 70° FOV); blade-path plan; VFX and SFX cue sheet tied to marker names; check the hit-1 shape against the path (CPI-B3) | Spec sheet, thumbnails | **Spec approval** |
| **B2 Blocking** | Stepped key poses on a copy of the Stage C r3 working file or a fresh file (CPI-D6) | Stepped playblast, pose sheet, QA (events, feet, grip) | Director review |
| **B3 Motion polish** | Spline, arcs, spacing by arc length, overlap within rigid R15 limits; contacts swept at 120 Hz overall and 240 Hz in the active window | Videos from 4 angles plus the gameplay camera; arc plots; contact table in six classes | Director review |
| **B4 VFX** | Hit-1 crescent: procedural mesh plus a texture made in Blender; `Trail` on `TrailBase` / `TrailTip` enabled only from 0.140 to 0.240 s; impact layer on a confirmed hit only; anticipation glint optional; dissipation | Frame strips at 30 fps, alpha and overdraw checks, budget table | Director review |
| **B5 SFX** | Swing whoosh (3–5 variants) and a layered impact (transient, body, tail) synthesised in Blender's Python; placed on the agreed markers | WAVs, loudness and spectrum report, synchronized review video | **Director listening review** |
| **B6 Runtime** | Export, approved upload, import into a test setup through the #117 audio framework and the existing VFX player; marker firing; pooling and cleanup; performance capture | Studio video capture, console log, regression run, performance numbers | Lock transfer **and** upload approval first |
| **B7 Comparison** | Side-by-side review against B0 with the director's score sheet (≥ 8 average, each ≥ 7) | Comparison video and score sheet | Director decides adoption |

**What is new compared with Stage C r3:** the benchmark adds an explicit specification stage (B1), silhouette reviews from the gameplay camera, combined animation, VFX and SFX review videos, and SFX and VFX acceptance criteria that do not exist today.

---

## 10. Estimated effort

Agent effort is in focused working sessions (about 2–4 hours each). Director time is review time. These are estimates, not commitments.

| Milestone | Agent sessions | Director reviews | Calendar (if run after CGA-04) |
|---|---|---|---|
| M1 Bible and framework | 1–2 | 1 | 1–2 days |
| M2 Five skills | 2–3 | 1 | 2–3 days |
| M3 Validation scripts | 1–2 | — (technical) | 1–2 days |
| M4 Benchmark B0–B5 (offline) | 6–9 | 5 gates | 5–8 days |
| M4 Benchmark B6–B7 (runtime) | 1–2 | 2 | depends on the Studio slot |
| M5 Retrospective | 0.5 | 1 | 1 day |
| **Total** | **≈ 12–19** | **≈ 11** | **≈ 2–3 weeks** |

**Recommendation for the Christmas Alpha.** Approve M1–M3 now as documentation and skills work, since it needs no Studio. Run the benchmark offline (B0–B5) in parallel with CGA-04 / CGA-05 only if animation capacity allows, and schedule B6 after the Swordsman integration milestone.

---

## Decisions requested

| ID | Decision |
|---|---|
| **CPI-D1** | Accept CPI-001 as a proposed initiative and the hierarchy in the Bible outline (director decisions → design bibles → standards registry → Creative Production Bible → skills → assignments) |
| **CPI-D2** | Approve the Bible outline and the quality framework for writing (M1) |
| **CPI-D3** | Skills: evolve `evernight-animation` into `animation-production` (recommended), or keep both names with one as an alias. Confirm the skill location (recommended: canonical text in this repository under `skills/`, copied to local session folders) |
| **CPI-D4** | Confirm or replace VFX-D01-C (DEC-03) |
| **CPI-D5** | Confirm COMBAT-001 timing governs over issue #20, and #20 governs hit-1 shape, colour and intensity |
| **CPI-D6** | Benchmark animation: start from a copy of Stage C r3 (recommended; fastest, keeps its solved grip and contacts) or author a fresh clip |
| **CPI-D7** | Decide whether the third-party `roblox-vfx-animation` skill stays enabled for Evernight sessions |
| **CPI-D8** | Approve the benchmark plan (§9) and when it may start |

Stop: design review gate. CPI-001 implementation is not started.
