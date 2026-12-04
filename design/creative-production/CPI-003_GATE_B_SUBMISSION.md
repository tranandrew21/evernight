# CPI-003: Offline creative production benchmark — Swordsman opening slash (Gate B submission)

| Field | Value |
|---|---|
| Status | **Submitted for the director's artistic review at Gate B.** Not approved. Nothing integrated, uploaded or published |
| Authority | Director decision at Gate A, 2026-12-04 ([CPI-002 §9](CPI-002_GATE_A_SUBMISSION.md#9-director-decision-at-gate-a-2026-12-04)) |
| Read against | `main` @ `508531d`; COMBAT-001 opening slash 0–0.140 / 0.140–0.240 / 0.240–0.450 s; Light advance 0.65 studs is server-applied (the clip stays in place) |
| Scope | Offline only: animation authored from scratch, original VFX and synthesized SFX, review package. No Studio, uploads, installs, plugins, purchases or merges |
| Evidence | Kept in the local development folder (videos, strips, sheets, charts, QA, mesh contacts, audio files and reports, integrated previews), as the standing public-repository rule requires |

**Perception.** The agent viewed rendered stills, contact sheets and frame strips. It did not listen to any audio and gives no artistic score. Feel, sound and acceptance are the director's to judge.

## 1. Process

- **Skills:** `evernight-animation` v2.0, `evernight-vfx`, `evernight-sfx`, `evernight-creative-qa`, `evernight-ability` (baseline accepted at Gate A). Versioned backups were taken before the work; no skill was edited.
- **Blender:** separate headless Blender 5.3 processes. The Animation Blender was confirmed for this work, but it holds unsaved edits from another task, so it was probed read-only and left untouched (decision B-6). No other instance was used.
- **Baseline:** AN-SWD-001 Stage C r3, unchanged. Its locked files were hashed before and after (unchanged); comparison renders came from a hashed scratch copy.

## 2. Cue sheet

| Time (s) | Marker or server event | Animation | VFX | SFX |
|---|---|---|---|---|
| 0.000 | `WindupStart` | Guard; weight moves to the back leg | — | — |
| 0.000–0.140 | — | Lift and coil: hips and chest counter-rotate, blade cocked behind the right shoulder | — | — |
| 0.140 | `Swing` = `HitStart` | Launch: hips lead, then chest, grip, tip | Trail on | `Combat.Swing` |
| 0.150 | — | Tip passes overhead into the diagonal cut | Crescent reveals with the tip | — |
| 0.160 | — | Tip peak speed | — | Whoosh peak |
| confirmed hit | Server event | — | Impact flash | `Hit` |
| 0.240 | `HitEnd` | Cut completes low-left | Trail stops (gone by 0.285); crescent fades by 0.340 | Tail |
| 0.240–0.450 | — | Follow-through, hold, turnover, return; back heel pivots on the toe | — | Faint recovery swish |
| 0.450 | `RecoveryEnd` | Guard = first frame | — | — |

## 3. Results (measured; not a quality verdict)

**Animation (candidate r19, after 19 internal revisions; r20 tested and rejected).**

| Check | Result |
|---|---|
| Events and in-place root | Exact (0.0 ms); root static |
| Foot sliding | Planted foot 0.00001 stud; pivoting toe 0.00013 stud |
| Grip | Weld 0.00003, off-hand 0.0094 (limit 0.05) |
| Kinetic chain | Hips 0.119 → chest 0.131 → grip 0.156 → tip 0.160 s (baseline: hips → tip → chest → grip) |
| Arc | One continuous diagonal through the active window; no blade reversal after the strike (baseline 1); strike tip speed an even plateau |
| Joint spikes | Highest 8.4× clip median (baseline 14.2×) |
| Weight transfer | Centre of mass travels 0.03 → 0.60 of the way from the front foot to the back toe (baseline 0.09 → 0.46) |
| Mesh contacts | Above the baseline (depth × duration 4.24 vs 2.49); armour-only contacts equal to the baseline. Defects D-1…D-3 |
| Envelope | One flag: right upper-arm twist 36.8° in the turnover (D-2) |

**VFX** (issue #20 Arcane Crescent, hit 1): a thin crescent laid on the authored tip path (camera-facing, like a `FaceCamera` trail), a short supporting blade trail limited to `HitStart`–`HitEnd`, and an impact flash on the confirmed hit. Sampled palette: 0 % off-palette pixels (all cyan to deep blue, with a white core). Reviewed over bright, dark and busy backgrounds, layer by layer, after 5 internal iterations. No gameplay values applied (no hitstop, shake or scale). Budgets, cleanup and multiplayer checks are Gate C items.

**SFX:** `Combat.Swing` (3 variants: band-passed air following the authored tip-speed curve, low body, faint arcane shimmer) and `Hit` (3 variants: transient, body, tail). Every file is 48 kHz, 24-bit, mono, with 0 clipped samples. All whoosh peaks fall within one frame of the tip's peak speed. LUFS and true peak are not measured (CPI-B15; installation not approved).

## 4. Defects found

| ID | Defect | Proposed fix |
|---|---|---|
| D-1 | Turnover (0.36–0.39 s): weapon passes into both forearms | Carry the blade up the outside of the right forearm; re-refine the turnover keys |
| D-2 | Turnover: right upper-arm twist 36.8° (> 30°) | Same change, plus a wider elbow pole |
| D-3 | Body contacts above the baseline, from the larger coil and arm raise | Director decision B-2 |
| D-4 | Chest windup speed close to its strike speed | Director's view |
| D-5 | From the 3/4-rear gameplay camera the strike is partly hidden behind the body (0.19–0.215 s) | Director: accept or adjust the strike line |

## 5. Decisions requested at Gate B

1. **B-1:** artistic review of the animation against Stage C r3: weight, anticipation, momentum, recovery.
2. **B-2:** coil size versus clipping on blocky R15 arms.
3. **B-3:** authorize the D-1/D-2 turnover fix.
4. **B-4:** VFX: the diagonal crescent as authored, versus issue #20 "horizontal" (CPI-B14); the camera-facing crescent; the impact design; the edge over bright backgrounds.
5. **B-5:** SFX after listening: whoosh character, the shimmer layer, impact weight.
6. **B-6:** the Animation Blender's unsaved edits from another task, before the CPI-003 file is opened there.
7. Score sheet (readability, weight, impact, style fit, polish; acceptance requires an average ≥ 8 and no score below 7), left blank for the director.

Still open: CPI-B13 (VFX-D02…D09 wording), B14, B15, B17 (marker names, with #116), B5 (#117), B6 (presentation values).

Stop: Gate B.
