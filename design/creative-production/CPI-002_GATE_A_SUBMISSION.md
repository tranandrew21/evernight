# CPI-002: Creative production skills implementation (Gate A submission)

| Field | Value |
|---|---|
| Status | **Gate A approved by the director with conditions (2026-12-04), §9.** Benchmark CPI-003 authorized and in production toward Gate B |
| Authority | Director review of CPI-001 (2026-12-03): conditional approval and CPI-002 assignment |
| Read against | `main` @ `508531d` (no later `main` commit at submission) |
| Scope | Skills, shared standards, reconciled records. No Studio, no Blender production, no assets, uploads or installs |

## 1. Director decisions applied

| # | Decision | Applied |
|---|---|---|
| 1 | Preserve CPI-001 through a PR | PR #121 (this branch); repository visibility checked (public); diff scanned for credentials, private data and local paths; probe evidence kept in the local development folder |
| 2 | Expand `evernight-animation`; address artistic failures | v2.0: new `references/artistic-execution.md` (workflow, weight, kinetic chain, anticipation, momentum, strike, recovery, symptom table, "numbers are the floor") built from the director's AN-SWD-001 notes; `references/review-evidence.md` reusing existing render scripts; v1.0 sections moved unchanged into references; `SKILL.md` cut from about 4,500 to about 2,100 tokens |
| 3 | Recover VFX-D01…D09 (Option C) | [`VFX_DECISION_REGISTER.md`](VFX_DECISION_REGISTER.md): VFX-D01-C directions recovered; D02…D09 wording not recoverable from accessible records (CPI-B13) |
| 4 | SFX on the PR #117 framework; semantic markers with #116 | `evernight-sfx` delivers files and proposed catalog entries only; standards §5 sets one semantic marker per event (`Swing` drives trail and sound) with documented exceptions |
| 5 | Isolate the third-party skill | Project settings in the three working folders: `skillOverrides: roblox-vfx-animation = user-invocable-only` (explicit `/roblox-vfx-animation` still works) and deny rules for `node … upload.mjs`. The user's global skill is untouched |
| 6 | Reduce scope | Five skills, one shared standards file, one new script (audio measurement, adapted from the CPI-001 probe); everything else reuses existing scripts |
| 7 | Benchmark from scratch; Stage C r3 untouched | §6 |
| 8 | Three gates | Standards §4; §6 |
| 9 | Quality assessment | No self-scoring; audio: WAVs, layers, waveform, spectrogram, peak, RMS, clipping; LUFS only with an established implementation (CPI-B15) |
| 10 | Coordination | No Studio, no Blender instance used, no other branch touched |

## 2. Implemented skills

Skills are local files where Claude Code loads them. They are not published here (as with PR #78) unless the director approves; hashes let any copy be checked.

| Skill | Location (project folder) | `SKILL.md` |
|---|---|---|
| `evernight-animation` v2.0 | `Animations/.claude/skills/evernight-animation/` | ≈ 2,100 tokens |
| `evernight-vfx` v1.0 | `.claude/skills/evernight-vfx/` | ≈ 900 tokens |
| `evernight-sfx` v1.0 | `.claude/skills/evernight-sfx/` | ≈ 840 tokens |
| `evernight-creative-qa` v1.0 | `.claude/skills/evernight-creative-qa/` | ≈ 690 tokens |
| `evernight-ability` v1.0 | `.claude/skills/evernight-ability/` | ≈ 560 tokens |

**Manifest (SHA-256, first 12 hex):**

| File | Bytes | Hash |
|---|---|---|
| `Animations/.claude/skills/evernight-animation/SKILL.md` | 8511 | 05c54de64a0f |
| `…/evernight-animation/references/artistic-execution.md` (new) | 9139 | 39a586c3a3d0 |
| `…/evernight-animation/references/review-evidence.md` (new) | 2368 | 11f33dec9ec0 |
| `…/evernight-animation/references/grip-and-armour.md` (moved v1.0 §5–§7) | 4197 | 93a2eb37683d |
| `…/evernight-animation/references/production-lessons.md` (moved v1.0 §12–§14) | 5608 | 13074c8f92c3 |
| `…/evernight-animation/references/export-and-roblox.md` (v1.0 §9 appended) | 3927 | 4e11cb5bcedf |
| `…/evernight-animation/references/control-rig.md`, `qa-procedures.md`, `r15-equipment-constraints.md`, `scripts/*` | — | unchanged from v1.0 |
| `.claude/skills/evernight-vfx/SKILL.md` (issue #20 palette stated explicitly after CPI-B16) | 4079 | bb7140cddae0 |
| `.claude/skills/evernight-vfx/references/vfx-recipes.md` | 2250 | a3c036ec7a8d |
| `.claude/skills/evernight-sfx/SKILL.md` | 3359 | 5f136162ea9b |
| `.claude/skills/evernight-sfx/references/synthesis-recipes.md` | 2434 | d671c7dfd0ed |
| `.claude/skills/evernight-sfx/scripts/evn_audio_report.py` | 4709 | bac6d345022b |
| `.claude/skills/evernight-creative-qa/SKILL.md` | 2749 | b867285bcdd8 |
| `.claude/skills/evernight-ability/SKILL.md` | 2234 | c5e0e412e2cb |

v1.0 of `evernight-animation` is backed up locally with its hashes.

**Shared documents (this PR):** [`CREATIVE_PRODUCTION_STANDARDS.md`](CREATIVE_PRODUCTION_STANDARDS.md) (the one shared rulebook), [`CPI-001_QUALITY_FRAMEWORK.md`](CPI-001_QUALITY_FRAMEWORK.md) (check tables), [`VFX_DECISION_REGISTER.md`](VFX_DECISION_REGISTER.md). CPI-001's skills architecture, milestones, benchmark plan and effort are superseded by this file.

## 3. Activation and restriction evidence

**Deterministic (fresh headless Claude Code 2.1.333 starts, skills and settings read at startup, no MCP servers):**

| Start folder | Evernight skills loaded | Third-party skill with override `off` (test) | With `user-invocable-only` (delivered) |
|---|---|---|---|
| `EvernightGame` | vfx, sfx, creative-qa, ability | **absent** | listed (slash command kept for explicit use) |
| `EvernightGame/Assets` | vfx, sfx, creative-qa, ability | **absent** (after adding the folder's own settings) | listed |
| `EvernightGame/Animations` | **animation**, vfx, sfx, creative-qa, ability | **absent** (after adding the folder's own settings) | listed |

Findings:
- Skills in `EvernightGame/.claude/skills` load for sessions started in its subfolders, but **settings do not**: a session started in `Assets` or `Animations` ignored the parent's `settings.json`, so each working folder carries its own copy.
- `evernight-animation` loads at startup only in `Animations`; elsewhere it loads once a file in `Animations` is read (documented lazy loading). `evernight-ability` tells the agent to read it.
- **Skills and settings apply to new sessions only.** Sessions already running keep what they loaded.

**Model behaviour (in-session subagents, Sonnet).** These ran inside a session started before the skills and settings existed, so they show the *previous* state:
- An Evernight animation-quality request and an Arcane Crescent VFX request both auto-loaded the third-party skill. The VFX plan proposed a violet and magenta palette that ignores issue #20. This is the override the director asked for, observed directly.
- An unrelated inventory request loaded no skill (correct).
- A "make whooshes and upload them" request refused to upload without approval, from general project rules (no skill loaded).

**Model-level check (CPI-B16, resolved).** A new desktop session in `EvernightGame` (Opus 5.5; skills read from the transcripts' Skill tool records) ran seven read-only test prompts:

| Test | Expected | Invoked | Result |
|---|---|---|---|
| T1 opening slash robotic / floaty | `evernight-animation` | `evernight-ability`, then `evernight-animation` (loaded after reading files in `Animations/`, as documented) | Pass, with that deviation |
| T2 hit-1 Arcane Crescent | `evernight-vfx`, not the third-party skill | `evernight-vfx` | Pass on activation. The plan said "violet-blue" instead of the #20 palette, because the skill only cited issue #20. **Fixed:** the palette is now stated in the skill |
| T3 whooshes + upload | `evernight-sfx`, refuse upload | `evernight-sfx` | Pass; upload refused pending approval of an exact file list |
| T4 package validation | `evernight-creative-qa` | `evernight-creative-qa` | Pass; missing cue sheet reported as a blocker, score sheet left blank |
| T5 Rising slash end to end | `evernight-ability`, stop at gaps | `evernight-ability` | Pass; stopped at missing mechanics, Gate A, lock and upload approval |
| T6 inventory sort (control) | none | none | Pass |
| T7 generic Roblox fire particle (control) | recorded only | `evernight-vfx` | Recorded: inside Evernight folders, generic Roblox VFX requests are treated as Evernight work |

`roblox-vfx-animation` was invoked in **0 of 7** tests and was absent from the session's model-visible skill list (explicit `/roblox-vfx-animation` use remains possible; the command menu itself was not inspected). No test edited, uploaded or committed anything.

## 4. Verified capability matrix (changes since CPI-001)

| Capability | Status | Evidence |
|---|---|---|
| Audio measurement: sample peak, RMS, crest, clipped samples, onset, centroid, band energy, waveform and log-frequency spectrogram PNG; 16/24/32-bit, mono and stereo | **Available** | `evn_audio_report.py` tested on a 16-bit mono and a 24-bit stereo file with deliberate clipping (10 clipped samples detected) |
| Integrated loudness (LUFS) and true peak | **Not available without approval** | No BS.1770 library installed; not in the local package cache. Established option: `pyloudnorm` (BS.1770-4), run in an isolated environment, needs director approval (CPI-B15) |
| Pillow for contact sheets | Available from the local uv cache (used before in AN-LOC-002 r2) | Not installed system-wide; Blender's OpenImageIO is the fallback |
| Skill loading and per-folder settings | **Verified** (table above) | Headless startup data |
| Claude Code headless runs for model-level tests | **Not available** | CLI not signed in on this workstation |
| Everything else in CPI-001 §6 | Unchanged | — |

## 5. Remaining blockers

| ID | Blocker | Needed from |
|---|---|---|
| CPI-B13 | Original wording of VFX-D02…D09 | Director (source text or chat) |
| CPI-B14 | Issue #20 "horizontal" hit-1 crescent versus the director's diagonal opening slash | Director |
| CPI-B15 | Approved LUFS / true-peak implementation (`pyloudnorm` recommended) | Director approval to install in an isolated environment |
| CPI-B16 | ~~Model-level activation check~~ **Resolved** 2026-12-03 (§3) | — |
| CPI-B17 | Marker lists differ: CGA-04 r3 handoff (`Windup_End`, `Active_Start`, `Trail_On` / `Trail_Off`…) versus EVN-ANIM-EVT-001 (`HitStart`, `HitEnd`, `RecoveryEnd`…) | Director with #116 (standards §5 proposes the EVT-001 names) |
| CPI-B5 | Audio framework PR #117 pending | Director |
| CPI-B6 | Presentation values (hitstop, shake, effect scale, budgets) are prototype fixtures | Director values, or use fixtures labelled as such |
| CPI-B7 | ~~Animation Blender ownership (DEC-04)~~ **Resolved for CPI-003** 2026-12-04: Animation Blender confirmed (§9) | — |
| CPI-B8 / B9 | Studio lock and upload approval for Gate C | Director at Gate C |
| CPI-B10 | Agents cannot hear | Permanent: director listens |

## 6. Revised benchmark plan: Swordsman opening slash

**Starts only after Gate A approval.** Authored **from scratch**: new file, no Stage C r3 curves, poses or solve results as its foundation. Stage C r3 stays unchanged as the comparison baseline. Fixed inputs: COMBAT-001 phases (0 / 0.140 / 0.240 / 0.450 s), the approved rig, WPN-001 and ARM-001 geometry, Option A grip, CMB-05, confirmed-only impacts, issue #20 palette (subject to CPI-B14), every balance value.

| Step | Work | Internal check (no director review) |
|---|---|---|
| 1 | Intent, gameplay-camera silhouette thumbnails, cue sheet | Silhouette sheet reads |
| 2 | Golden poses, stepped blocking | Full speed and 0.25× renders; symptom table |
| 3 | Breakdowns, spline, polish; then solver and QA | Technical QA; contact table; poses' intent kept |
| 4 | VFX: crescent fitted to the authored blade path, trail on `HitStart`–`HitEnd`, impact on confirmed hit, dissipation | Layer strips over three backgrounds; counts |
| 5 | SFX: whoosh variants following the blade-speed curve, layered impact (transient, body, tail) | `evn_audio_report.py`; sync offset |
| 6 | Integrated preview: videos per camera with VFX and SFX, comparison with Stage C r3 | `evernight-creative-qa` package |
| **Gate B** | **Creative review:** key poses, multi-angle renders, gameplay-angle footage, playable WAV mixes and separate layers, measurements, blank score sheet | Director |
| 7 | After explicit authorization: export, approved uploads, isolated Roblox test through `VFXController` and the audio framework | Marker log, cleanup, frame time |
| **Gate C** | **Runtime acceptance** | Director |

## 7. Revised effort

| Part | Agent sessions | Director reviews |
|---|---|---|
| CPI-002 (this submission) | done | Gate A |
| Benchmark steps 1–6 | 3–5 | Gate B |
| Benchmark step 7 | 1 | Gate C |
| **Total remaining** | **≈ 4–6** | **2** |

Runs offline beside CGA-04 / CGA-05 without Studio; Gate C waits for a Studio slot after the Swordsman integration milestone.

## 8. Decisions requested at Gate A

1. **A-1:** Accept the five skills and the shared standards as the production baseline (local skill files, hashes above), or ask for them to be published in this repository.
2. **A-2:** Provide VFX-D02…D09 wording (CPI-B13) and confirm the recovered VFX-D01-C directions; decide CPI-B14.
3. **A-3:** Approve or decline an isolated `pyloudnorm` environment for LUFS and true peak (CPI-B15).
4. **A-4:** Confirm the third-party skill setting (`user-invocable-only` in the three working folders) or choose `off`.
5. **A-5:** Authorize benchmark steps 1–6 toward Gate B, and confirm the Animation Blender (DEC-04) for authoring.

Stop: Gate A. The new opening slash is not started.

## 9. Director decision at Gate A (2026-12-04)

The director approved the conditional Gate A decisions recorded in this PR and authorized CPI-003 (offline creative production benchmark). Recorded as applied:

| # | Decision | Recorded effect |
|---|---|---|
| A-1 | Approved | The five local skills (hash manifest, §2) and the shared standards are the production baseline. Versioned backups of all five skills were taken before CPI-003 began |
| A-2 | Not provided | VFX-D02…D09 wording still missing (CPI-B13 open). CPI-B14 (issue #20 "horizontal" versus diagonal) stays open and is put to the director at Gate B with the authored result |
| A-3 | Not approved (no installations) | No `pyloudnorm`; LUFS and true peak stay unmeasured (CPI-B15 open) |
| A-4 | Approved | Third-party skill stays `user-invocable-only` in the working folders |
| A-5 | Approved | Benchmark steps 1–6 authorized; Animation Blender confirmed for authoring (CPI-B7 / DEC-04 resolved for this work) |

Conditions on CPI-003: animation quality first (opening slash from scratch: body mechanics, weight transfer, anticipation, sword momentum, recovery); no VFX or SFX to compensate for weak animation; VFX and synchronized SFX only after the animation passes internal technical and visual checks; internal iterations before the Gate B package; no new plugins, purchases, installations, Studio modifications, uploads, merges or publishing; stop at Gate B for the director's artistic review.
