# CPI-001 research findings and source register

**Status: PROPOSED (CPI-001 design review).** Findings are written in our own words. No proprietary asset or copyrighted instructional text is reproduced. Books are cited for further study; their content is not copied.

**Verification key:** **V** = checked online during CPI-001 (2026-12-03); **B** = established reference work, cited bibliographically and not re-read during CPI-001; **E** = Evernight's own records. Roblox platform facts change often: re-check the live page before relying on any number.

## 1. Source register

| ID | Source | Type | Ver. | Used for | Limitations |
|---|---|---|---|---|---|
| S-R1 | Roblox Creator Docs, *Audio assets* — https://create.roblox.com/docs/audio/assets | Official | V | Audio upload format and limits | Limits differ between locales and the Open Cloud guide (see F-S9) |
| S-R2 | Roblox Creator Docs, *Usage guide for assets* (Open Cloud) — https://create.roblox.com/docs/cloud/guides/usage-assets | Official | V | Programmatic upload limits | Upload needs director approval |
| S-R3 | Roblox Creator Docs, *Asset privacy* — https://create.roblox.com/docs/projects/assets/privacy | Official | V | Animation and audio permissions per experience | Granted experience permissions cannot be revoked |
| S-R4 | Roblox Creator Docs, *ParticleEmitter* class and *Particle emitters* guide — https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter , https://create.roblox.com/docs/effects/particle-emitters | Official | V | Flipbook layouts and playback | — |
| S-R5 | Roblox Creator Docs, *Trails* and *Beams* — https://create.roblox.com/docs/effects/trails , https://create.roblox.com/docs/effects/beams | Official | V | Attachment-driven slash trails and energy ribbons | Not flipbook-aware (inference from the property lists) |
| S-R6 | Roblox Creator Docs, *AnimationTrack* and *Use animations* — https://create.roblox.com/docs/reference/engine/classes/AnimationTrack , https://create.roblox.com/docs/animation/using | Official | V | Markers (`GetMarkerReachedSignal`), priorities, weights | Marker behaviour during fades is documented only partly; EVN-ANIM-EVT-001 adds a dominant-weight rule |
| S-R7 | Roblox Creator Docs, *Audio objects* and *Sound objects*; `RollOffMode` enum — https://create.roblox.com/docs/audio/objects , https://create.roblox.com/docs/sound/objects | Official | V | Spatial playback: `Sound` roll-off versus `AudioEmitter` / `AudioListener` distance attenuation | Two audio systems coexist |
| S-R8 | Blender Manual and Python API (bpy, `aud`, FFmpeg output, OpenImageIO) — https://docs.blender.org | Official | B + probe | Authoring, rendering, audio synthesis | Verified by local probe, not by re-reading the manual |
| S-I1 | EBU R 128 (v5.0, 2023) and EBU Tech 3341 — https://tech.ebu.ch/loudness | Standard | V | Loudness measurement method and true-peak ceiling | Broadcast target (−23 LUFS) is not a game target |
| S-I2 | ITU-R BS.1770 (latest revision) — https://www.itu.int/rec/R-REC-BS.1770 | Standard | V | K-weighted, gated loudness; true peak by oversampling | — |
| S-I3 | Riot Games, *League of Legends VFX style guide* (2017) and *Clarity in League* — https://nexus.leagueoflegends.com/en-us/2017/10/dev-leagues-vfx-style-guide/ , https://www.leagueoflegends.com/en-us/news/dev/clarity-in-league/ | Industry (public) | V | Readability in multiplayer: primary and secondary elements, value control, clutter | Different camera (top-down) and genre |
| S-I4 | Audiokinetic, *Loudness processing best practices* series; Designing Sound, *Loudness in game audio* (2013) | Industry articles | V (found) | Loudness practice in games | Platform targets (e.g. Sony ASWG) were not confirmed |
| S-B1 | F. Thomas & O. Johnston, *The Illusion of Life* (1981) | Book | B | The 12 principles of animation | Film-oriented |
| S-B2 | R. Williams, *The Animator's Survival Kit* | Book | B | Timing, spacing, weight, walks, overlap | Hand-drawn focus |
| S-B3 | J. Cooper, *Game Anim: Video Game Animation Explained* | Book | B | Game-specific anticipation versus responsiveness, cancels, blending | — |
| S-B4 | A. Farnell, *Designing Sound* (MIT Press) | Book | B | Procedural synthesis of real-world sounds | Pure Data examples |
| S-B5 | D. Sonnenschein, *Sound Design* ; R. Viers, *The Sound Effects Bible* | Book | B | Layering, perception, recording-free design | — |
| S-B6 | Real-time VFX community resources (realtimevfx.com) | Community | B | Shape, timing and layering conventions | Variable quality; techniques only |
| S-T1 | `roblox-vfx-animation` skill references (MIT) | Third-party skill | E (read locally) | Measured Roblox VFX practice: palettes, layer timing, budgets, crescent and ring meshes, flipbooks | Third-party; referenced, never copied into the repository |
| S-E1 | COMBAT-001 Rev 2.1; issue #20; `evernight-animation` v1.0; AN-SWD-001 / AN-LOC records; EVN-ANIM-EVT-001 draft; CGA-04 r2 audio framework | Evernight | E | All binding directions | Several items pending (proposal §1.3) |

## 2. Findings

### 2.1 Animation (S-B1, S-B2, S-B3, S-E1)

| ID | Finding | Practical application in Evernight |
|---|---|---|
| F-A1 | The 12 principles still define believable motion. For blocky rigid R15 bodies, **staging, arcs, timing / spacing, anticipation, follow-through and exaggeration of pose** matter most. Squash and stretch is unavailable (rigid parts) | Already mapped in `evernight-animation` §4; keep it as the reference table |
| F-A2 | **Weight comes from the centre of gravity**: the pelvis moves first and furthest, the body's mass shifts over the support foot before the strike, and settles after it | Plot the pelvis path; require visible weight shift inside the windup |
| F-A3 | **Kinetic chain**: hips → torso → shoulder → elbow → wrist → blade, each peaking slightly later than the last (*drag*) | Check peak-velocity order per joint in QA; a blade peaking with the hips reads robotic |
| F-A4 | **Game anticipation is short.** Readability must come from pose, not from long holds. The windup sells intent with a strong silhouette and a fast settle | 140 ms windup: one clear coil pose, no hold |
| F-A5 | **Momentum and recovery**: a heavy blade overshoots past the target and is recovered by the body, not stopped by the wrists | Overshoot in the first part of recovery; ease out; blend into defence (COMBAT-001) |
| F-A6 | **Foot planting**: planted feet must not slide; foot sliding is a main cause of floaty motion | Existing foot-residual check on interpolated samples |
| F-A7 | **IK / FK**: IK for planted feet and two-handed grips; FK for arcs and overlap; switch without pops | Already in EVN-CTRL-R15 |
| F-A8 | **Curves**: Bézier overshoot between keys causes floaty motion and limb penetration; linear spacing causes robotic motion | Spacing by arc length with eases per phase (Stage C r3 lesson) |
| F-A9 | **Common causes of poor motion**: everything moving at once (robotic); slow ease-in and ease-out on every key (floaty); no settle; sliding feet; arcs that cut through the body; symmetrical "twinning" poses | Checklist in the quality framework (A-01…A-11) |
| F-A10 | **Roblox playback**: animations interpolate between keyframes using each key's easing; priorities and weights decide blending; markers carry an optional string value (S-R6) | Keep exact-second events in Blender; markers created at export (EVN-ANIM-EVT-001) |

### 2.2 VFX (S-I3, S-R4, S-R5, S-T1, S-E1)

| ID | Finding | Practical application |
|---|---|---|
| F-V1 | **Readability first**: every effect has one primary read (shape) and lower-priority secondary detail. Clutter and constant high brightness destroy readability in group combat | Each effect declares its primary element. Other players' effects are reduced (COMBAT-001 Ch12) |
| F-V2 | **Shape language**: crescents and arcs read as cuts; rings and circles as areas; spikes and jagged shapes as danger | Hit 1 = thin crescent (#20); hostile telegraphs differ from friendly circles by shape and outline (COMBAT-001) |
| F-V3 | **Value and colour**: brightness draws the eye; a bright core with a darker, saturated edge reads against both bright and dark backgrounds. Colour alone never carries meaning | #20 palette: white core, cyan body, deep blue edge; cue colours always backed by shape and sound |
| F-V4 | **Timing: anticipation → impact → dissipation.** Fast in, short peak, slower fade. Trails only in the real swing window | Trail enabled 0.140–0.240 s; fade timing tied to recovery |
| F-V5 | **Layering**: few strong layers beat many weak ones; usually core, body, sparks or debris, and a lingering wisp | Layer budget in the quality framework |
| F-V6 | **Roblox primitives**: `Trail` between two moving attachments (WPN-001 has `TrailBase` / `TrailTip`); `Beam` between two attachments with curve control; `ParticleEmitter` with flipbooks (2×2, 4×4, 8×8, custom); mesh effects for crescents | Slash = trail plus crescent mesh; impact = particles; no custom engine |
| F-V7 | **Transparency and overdraw**: large overlapping transparent surfaces are the main GPU cost of effects; lifetime and particle count multiply it | Budget per effect and a count with 10 / 20 players |
| F-V8 | **Procedural assets in Blender**: crescent ribbons, rings and gradients can be built from numpy and rendered to textures and flipbooks | Verified by probe (proposal §6) |

### 2.3 SFX (S-B4, S-B5, S-I1, S-I2, S-I4, S-R1, S-R7)

| ID | Finding | Practical application |
|---|---|---|
| F-S1 | **Synthesis building blocks**: oscillators (sine, saw, square), noise (white, pink, brown), FM for metallic and magical timbres, filters, envelopes (ADSR) | All available in numpy and Blender's `aud` module |
| F-S2 | **Transient design**: the first 5–20 ms decides whether a hit feels sharp. A clear transient followed by a body and a tail reads as impact | Impacts built in three layers: transient, body, tail |
| F-S3 | **Whooshes**: band-passed noise whose centre frequency and level follow the blade speed; the peak aligns with peak tip speed, not with the start of the clip | Drive the whoosh envelope from the authored blade-speed curve |
| F-S4 | **Magic charge and release**: rising pitch or filter for charge, then a bright transient with a decaying tonal tail for release | For ability-production; release on the release marker |
| F-S5 | **Mixing tools**: EQ (separate layers by frequency), compression and limiting (control peaks), reverb (space; usually provided at runtime, not baked) | Keep SFX dry; spatial and reverb at runtime |
| F-S6 | **Loudness consistency**: measure in LUFS with BS.1770 gating; keep true peak below −1 dBTP | Proposed category targets, director to approve (quality framework) |
| F-S7 | **Repetition**: variants plus random pitch and volume prevent machine-gunning | CGA-04 r2 framework already varies pitch and volume and avoids immediate repeats |
| F-S8 | **Spatial audio**: Roblox has two systems, the legacy `Sound` (roll-off modes) and the newer `AudioEmitter` / `AudioListener` (distance attenuation curves) | Follow whichever the #117 framework uses |
| F-S9 | **Roblox audio requirements**: single-track MP3, OGG, WAV or FLAC; under 20 MB and 7 minutes; 48 kHz or lower; mono or stereo; legal rights required; monthly import limits that depend on ID verification (S-R1, S-R2; the figures differ between pages) | Author at 48 kHz, 16- or 24-bit WAV; count uploads before asking approval |
| F-S10 | **Permissions**: animations and audio must be usable by the experience (owner or group, or a granted permission) (S-R3) | Upload under the experience's owner; never grant permissions without approval |
