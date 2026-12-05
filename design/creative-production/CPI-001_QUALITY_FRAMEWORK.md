# CPI-001 artistic and technical quality framework

**Status: PROPOSED (CPI-001 design review).** Not binding until the director approves it.

## 1. Principles

1. **Two separate verdicts.** *Technical* checks are measured and repeatable, and an agent may run them. *Artistic* review is subjective, and only the director gives it. A technical pass never implies artistic acceptance.
2. **Motion is judged in motion.** Numbers and single frames support review; they never replace it (extends ANI-02). Every animation and VFX review includes rendered motion: video plus frame strips.
3. **Honest perception.** Agents can view rendered stills and frame strips. Agents cannot hear. A report says exactly what was viewed, and never claims audio was listened to by an agent.
4. **No self-approval.** The producing session submits; the director decides. An independent audit runs in a separate session.
5. **Values come from authority.** Thresholds marked *proposed* below need director approval before they gate anything.

Legend: **A** = automated measurement · **S** = subjective review (director; agents may pre-screen visually where marked *S/v*).

## 2. Animation validation

| ID | Check | Type | Method | Pass (proposed unless cited) |
|---|---|---|---|---|
| A-01 | Foot sliding | A | Foot residual on interpolated samples, planted phases | ≤ 0.005 stud drift (Stage C r3 reached 0.0016) |
| A-02 | Ground penetration | A | Bare body box minimum z, 120 Hz | ≥ 0 on planted feet (existing skill rule) |
| A-03 | Joint discontinuities | A | Angular velocity and acceleration spikes per joint; pops at blends and loops | No spike above 3× the clip median without a reason |
| A-04 | Weapon grip consistency | A | Weld and left-hand error every evaluated frame | ≤ 0.05 (existing skill rule) |
| A-05 | Equipment clipping | A | Asset team's mesh suite, six contact classes, 120 Hz / 240 Hz active window | All contacts listed with time and class; new contacts need a defect ID |
| A-06 | Weight transfer | A + S | Pelvis path and centre-of-mass projection over the support foot | Visible shift in windup; director judges |
| A-07 | Motion arcs | A + S/v | Blade tip, grip, wrist and elbow trails plotted from the camera views | No chord through the body; smooth curvature |
| A-08 | Silhouette readability | S/v | Black silhouettes of key poses from the gameplay camera (10–15 studs, 70° FOV) | Each phase identifiable from the silhouette alone |
| A-09 | Anticipation and recovery | A + S | Phase timing table; blend into defence | Boundaries exact to 0.5 ms (existing rule); director judges feel |
| A-10 | Gameplay camera readability | S | Gameplay-camera video, front and rear | Director |
| A-11 | Marker accuracy | A | Exported markers versus exact-second events; runtime firing log | Within one frame at 60 fps; fires once per play, dominant track only |
| A-12 | Kinetic chain order | A | Time of peak angular speed: hips → chest → upper arm → forearm → hand → blade | Monotonic order, or a documented exception |

**Evidence:** videos from 4 angles plus the gameplay camera, frame strips per phase, silhouette sheet, arc plots, QA script output, contact table.

## 3. VFX validation

| ID | Check | Type | Method | Pass |
|---|---|---|---|---|
| V-01 | Shape readability | S/v | Grey-scale and silhouette strips of the effect over bright, dark and busy backgrounds | Primary shape readable in all three |
| V-02 | Effect timing | A | Per-layer enable and disable times versus COMBAT-001 phases | Trail only during the active window; impacts only on confirmed hits |
| V-03 | Layer composition | S/v | Layer-by-layer strips | One primary read; secondary layers support it |
| V-04 | Colour consistency | A + S | Sampled core, body and edge colours versus the governing record (issue #20 until a VFX record exists) | Within the approved palette; cue colours always backed by shape |
| V-05 | Gameplay visibility | S | Gameplay-camera video with enemies and telegraphs | Never hides a telegraph or the target |
| V-06 | Transparency artifacts | S/v | Close-up strips: sorting errors, hard edges, banding | None visible |
| V-07 | Particle budget | A | Instance, emitter and live-particle counts at peak; texture count and size | Proposed per-effect ceiling, director to set |
| V-08 | Multiplayer performance | A | Frame time with 1 / 10 / 20 simultaneous effects (COMBAT-001 test sizes) | Within COMBAT-001 Ch15 targets |
| V-09 | Effect cleanup | A | Instance count before and after 100 plays; pooled objects returned | No leak |
| V-10 | Combat timing compatibility | A | Effect events driven by markers or server events only | No damage or hit authority in effects |
| V-11 | Other players' reduction | A + S | Reduced variant exists and is used for non-local players | Present (COMBAT-001 Ch12) |

## 4. SFX validation

| ID | Check | Type | Method | Pass (proposed; director to approve) |
|---|---|---|---|---|
| S-01 | Clipping | A | Sample peak and clipped-sample count (`evn_audio_report.py`); true peak with an approved implementation (CPI-B15) | No clipped samples; true-peak target set with S-05 |
| S-02 | Frequency balance | A + S | Band energy (sub, low, mid, high-mid, air); spectral centroid | No unexplained band dominance; director listens |
| S-03 | Harshness | A + S | Energy at 2–5 kHz relative to the total; spectrogram review | Flag above a proposed ratio; director decides |
| S-04 | Transient clarity | A + S | Attack time and crest factor | Impacts: clear onset within the first 10 ms |
| S-05 | Loudness consistency | A | Integrated and short-term LUFS (BS.1770) per category, with an established implementation only | **Not measured until the director approves an implementation (CPI-B15)**; RMS reported meanwhile. Targets set by the director |
| S-06 | Layer separation | A + S | Per-layer spectra overlap | Layers occupy distinct bands or times |
| S-07 | Spatial playback | A + S | Runtime test at several distances; roll-off settings recorded | Audible at gameplay range; no cut-off pops |
| S-08 | Repetition | A + S | Variant count; pitch and volume ranges; no-immediate-repeat | ≥ 3 variants for frequent sounds |
| S-09 | Animation synchronization | A | Marker time versus waveform peak (whoosh peak to peak blade speed; impact to confirmed hit) | Within one frame at 60 fps (whoosh); impact on the server event |
| S-10 | Runtime cleanup | A | Sound instance count before and after 100 plays | No leak |
| S-11 | Technical format | A | 48 kHz or lower; mono for positional effects; WAV or OGG; within Roblox limits | Pass |

**Every SFX review ends with the director listening.** The agent's report covers only S-01…S-11 measurements and states that no agent listened to the audio.

## 5. Cross-discipline synchronization (ability level)

One cue sheet per action lists, for each marker time: pose, blade speed, VFX layer state, SFX layer, server event. The review video shows all three disciplines together with an on-screen timecode. Mismatches beyond one frame at 60 fps fail.

## 6. Artistic acceptance

The director scores each delivery on readability, weight, impact, style fit (Evernight identity and #20) and polish, using COMBAT-001 Ch15's baseline: **≥ 8 average, no category below 7**. Lower scores return the delivery with notes; they never block reporting.

## 7. Evidence package (per delivery)

Read SHA; authority quotes; what was and was not done; automated results table; list of rendered evidence (videos, strips, spectrograms) with what each shows; the perception statement; defects with proposed fixes; integrity hashes of locked sources; decisions requested; "stop for approval". Detailed evidence stays local unless the director approves publishing it.
