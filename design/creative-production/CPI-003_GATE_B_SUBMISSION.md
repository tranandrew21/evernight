# CPI-003: Offline creative production benchmark — Swordsman opening slash (Gate B submission)

| Field | Value |
|---|---|
| Status | **Director review in progress at Gate B.** The animation is approved after director notes (r24b, 2026-12-04); VFX and SFX were rebuilt on it and await review. Nothing integrated, uploaded or published |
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

## 6. Director review after submission (2026-12-04)

| Director note | Change | Revision |
|---|---|---|
| Once the swing starts the sword must not rotate any further; the blade is set for the cut when the swing starts | Cutting-plane lock: from `Swing` the blade only turns inside one cutting plane, edge leading, with no roll about its own axis | r21b; director: the slash is fine |
| No semicircle rotation in the recovery; when held (not slashing) the sword tilts the same way as the slash | Guard, windup, swing and recovery all stay in the cutting plane; the recovery returns along the plane | r22 |
| Guard a little higher, tip closer to the helmet; idle sword leaned in toward the character, not held outwards | Guard angle rotated up and in within the plane (blade near-upright beside the helmet); hands 0.15 stud higher. A variant with the hands higher was rejected internally because the hands covered the face | r23, then r24b; **director: "r24b is right"** |
| Class assignment | Per COMBAT-001 this two-handed slash is the **Swordsman** opening slash (a one-handed reading was raised, then withdrawn by the director in favour of the Bible). The Guardian one-handed sword-and-shield opening slash is **on hold** (director) | — |

**Approved animation r24b (measured, not a quality verdict):** events exact; root static; grip weld and off-hand ≤ 0.007 stud; blade roll 0 °/s and cutting plane fixed from `Swing` to the end of the cut; no blade reversal after the strike; tip peak speed at 0.185 s. The turnover defects D-1 and D-2 no longer apply (there is no turnover). Still open: right upper-arm twist 35° in the windup (frames 7–8, envelope 30°), and small guard contacts of the blade with the forearms (≤ 0.075 stud). Mesh-contact maximum by category is unchanged from r22.

**VFX and SFX rebuilt on r24b** with the same designs (VFX v5, SFX v1): sampled palette 0 % off-palette over bright, dark and busy backgrounds; all three swing variants peak 4–13 ms before the tip's peak speed (within one frame at 60 fps). No agent listened to the audio. Awaiting the director's review (B-4, B-5).

**Director review of the VFX and SFX (2026-12-04), both on hold:**
- **VFX (B-4):** the effect should not follow the exact direction of the authored slash; the VFX will be built mainly in Roblox (runtime effects through the existing VFX controller) rather than as an offline crescent laid on the blade path.
- **SFX (B-5):** the synthesized swing does not sound like a sword slash.
- Next: the following attack in COMBAT-001, the Swordsman **Reverse slash** (0.42 s, 100 % ATK, reference advance 0.45 stud). COMBAT-001 gives its total duration only; **the director set its phases on 2026-12-04: windup 0–120 ms, active 120–220 ms, recovery 220–420 ms**, and gave the motion brief: from the combat idle, drop the sword toward the left hip while loading hips and torso; hip-led strike rising across the forward space from low-left to high-right; natural follow-through; recover into combat idle ready for the third attack; distinct from the opening slash; animation only (no VFX, SFX, uploads or asset changes). Internal candidate r6 sent for the director's review with multi-angle, gameplay-camera and Opening → Reverse combo previews.

**Second light attack, director notes (2026-12-04):**
- r6's recovery was "too clunky"; r7 smoothed it (slower cutting-plane release, no 180° grip flip, smoothed elbows; the tip speed in recovery became one rise and fall).
- Played after the opening slash, the rising cut read as the same motion (the opening slash's recovery already traces that rising diagonal). The director restarted the attack as a **horizontal swing from the character's right, following through to the left, same timing** (0–120 / 120–220 / 220–420 ms). Mechanics unchanged: 0.42 s, 100 % ATK, advance 0.45 stud.
- First horizontal draft h6b: sword drawn out to the right at chest height, a level right-to-left sweep, a left follow-through, recovery over the top. Events exact; no arm-twist flags; body overlap equal to the opening slash. Open: the sword passes upright in front of the helmet for about two frames near 0.34 s; fast chest turn.
- Chained preview: the second attack starts 0.30 s into the opening slash with a 0.08 s blend. The director kept 0.30 s **as a preview setting only, not a gameplay value** (COMBAT-001 cancel fractions remain a gap).
- Animation work stored; next focus is the SFX skill.

**SFX skill v2.0 and whoosh benchmark (2026-12-04, awaiting director listening):** the director asked for the `evernight-sfx` skill to be refined (physical authenticity, layering, material recognition, reference analysis, a grounded medieval identity). The skill now requires a design brief before any generation and drives weapon swings from the animation's exported blade kinematics and the measured blade (aeolian tone from sources along the blade, turbulent edge hiss, displaced air, grip, cloth and armour foley, Doppler and distance to the gameplay camera). Benchmark on the opening slash r24b: three candidates (A grounded, B weighted, C grounded with subtle cinematic enhancement), three variants each, with isolated layers, audition files and gameplay-camera review videos. Every level peak is within one 60 fps frame of the tip's peak speed; 0 clipped samples; LUFS still unmeasured (CPI-B15). No agent listened to the files. Decisions requested: the candidate, whether to keep the recovery attenuation, and whether to model the asset's stylized blade thickness or a real one.

**SFX whoosh direction approved (2026-12-04): B3.** The director found the v2 whooshes clunky and lacking fluidity, and redirected toward one smooth, clean, cohesive whoosh: no grip, armour, ring or cinematic pulses; pitched tones removed; smoothly evolving broadband noise; the animation's speed as a guide, not a rigid copy; no recovery whoosh. Review chain:
- v3 A/B/C, loudness-matched: B was closest but "too techno" (resonant swept bands).
- B2 (non-resonant filters, narrower movement, irregular air turbulence): "closer".
- B3 (B2 plus a slight Doppler pass-by, a darker decay, fine air grain and more even brightness): **approved**.

B3 measurements: level peak 11–16 ms before the tip's raw peak speed (inside one 60 fps frame); 0 clipped samples; sub-bass ≤ 1.2 %; spectral centroid 1.7–2.2 kHz. Loudness was matched with an in-house K-weighted estimate; LUFS is still unmeasured (CPI-B15). No agent listened to the files. The method is now the default whoosh in `evernight-sfx` (v2.1), and the v2 physical model is archived as a reference. Not integrated or uploaded; audio files kept locally.

**VFX skill v2.0 and Swordsman combo VFX benchmark (2026-12-04, awaiting director artistic review).** The director asked for the `evernight-vfx` skill to be overhauled into an anime-inspired production skill (fluid, sharp, layered effects in Evernight's medieval dark-fantasy identity) and for a cohesive VFX set on the three-hit Swordsman combo.

**Skill:** a concise SKILL.md, plus references for:
- art direction (shape language, hierarchy, timing, colour and value, intensity tiers);
- Roblox capabilities (native, baked approximation, Blender-only);
- techniques and recipes;
- production pipeline;
- validation.

Scripts extract the actual blade trajectory, generate original textures, flipbooks and meshes, and render a Roblox-faithful preview. The preview emulates the Trail sampled once per frame, chained Beams with ≤ 20 Transparency keypoints, particle orientation modes and the LightEmission blend, and stamps every frame RBX-NATIVE, RBX+BAKED or BLENDER-ONLY. v1.0 is kept as a backup.

**Benchmark:** built on the actual blade paths:
- hit 1: opening r24b, diagonal cut;
- hit 2: horizontal h6b, stored draft;
- hit 3: Overhead Cleave o24, vertical cut, awaiting review.

The three attacks share one texture vocabulary and the issue #20 palette and differ by silhouette:
- hit 1: a thin diagonal crescent;
- hit 2: a horizontal crescent;
- hit 3: a heavier vertical crescent with a translucent halo, directional streaks along the downward drive and a baked erosion dissolve.

Each crescent reveals with the blade tip (never ahead of it), holds briefly, fades from the tail, and is gone inside the recovery. Swing layers are separate from confirmed-hit layers (flash, sparks, and a ring on hit 3 only), and nothing plays on a miss. The preview's hit moments are illustrative.

Roblox route: Trail, chained `FaceCamera` Beams, ParticleEmitters. Per play: 2 Beams, 1 Trail and 2 emitters on hits 1–2; 8 Beams, 1 Trail and 3 emitters on hit 3. Texture set about 11 MB uncompressed (upper bound). Bloom is Blender-only.

**Decisions requested:**
- artistic review;
- how to treat cut planes that are nearly edge-on to the gameplay camera;
- the dissolve and flash routes (baked or native);
- the reduced variant for other players;
- budgets.

The previews are re-rendered if h6b or o24 change. No agent watched the videos in motion. Not integrated, uploaded or published; evidence kept locally.


**VFX v2.0 approved for now (2026-12-04).** The director approved the skill overhaul and the combo VFX benchmark "for now": a provisional approval. The decisions requested above stay open, and the shown defaults remain until the director rules on them. Not integrated or uploaded.


**VFX v2.1: finisher made to pop (2026-12-04; director: "Use v2.1").** Director note: the third attack did not feel more powerful than the first two. Only hit 3 changed:
- a new finisher crescent (thicker white core, brighter body, wider, held slightly longer);
- an outer echo crescent replaying the reveal 0.03 s later;
- a wider halo;
- six longer directional streaks;
- a short release glint riding the blade tip at HitStart (a proposed exception for the light-finisher tier);
- a larger confirmed-hit flash, ring and spark burst.

Hits 1–2 and all v2.0 assets are unchanged. Hit 3 costs 10 Beams, 1 Trail and 4 emitters per play. It still dissipates inside the recovery. No hitstop, shake or global bloom was used, because those need director or CombatDefs values. The director chose v2.1, so the current set is hits 1–2 from v2.0 and hit 3 from v2.1, and the finisher release glint is accepted for the light-finisher tier. The v2.0 open decisions are still open. Not integrated or uploaded.

**SFX v3.0: anime sword slash, Foley-first (2026-12-04; director: "Use A").** The director approved the "Anime SFX Skill Overhaul v3.0" for implementation: artistic quality over procedural complexity; royalty-free Foley and sample transformation where appropriate (earlier sword sounds were judged clunky, synthetic and lacking fluidity); one polished Opening Slash first, which becomes the permanent Swordsman audio reference, before the Reverse Slash, the Overhead Cleave or impacts.

- **Sources:** four CC0 Foley packs (real katana, dagger, seax and sabre swings, draws and sheaths; wooden-stick swishes), downloaded with the director's explicit approval. Provenance, licences and hashes are recorded locally; the files stay local.
- **Method (`evernight-sfx` v3.0):** decode and catalogue the takes; score them (SNR, envelope shape, clicks, resonances); check triage spectrograms; then transform each layer: spectral-gate denoise, filtering, varispeed, envelope reshaping, deflutter, per-layer level normalization, and each layer's peak placed on the blade's raw peak-speed time. A short synthetic diffusion tail follows. Nothing is used as recorded.
- **Unchanged:** the approved B3 procedural whoosh (v2.1) stays as the fallback.
- **Candidates on the Opening Slash r24b** (three variants each, original designs; "inspired" means character only):

  | | Character | Build |
  |---|---|---|
  | A | Clean, fluid | Katana core with air and a soft sheen |
  | B | Sharp, energetic, SAO-inspired | Fast dagger cut with a bright draw "shing" and a glint |
  | C | Powerful, smooth, Solo Leveling-inspired | Katana slowed to about 0.76× with a second take, weight and dark diffusion; C v3 tames the falling blade whistle for comparison |

- **Measurements:**
  - every level peak −0.7 to +5.9 ms from the blade peak (inside one 60 fps frame);
  - 0 clipped samples; sub-bass ≤ 1.2 %;
  - brightness centre A 1.2–1.7 kHz, B 3.2–3.3 kHz, C 0.75–0.85 kHz (B3: 2.2 kHz).
  - Auditions and videos are level-matched with the K-weighted estimate; LUFS is unmeasured (CPI-B15).
- **Internal refinement:** three rounds, fixing stick-body dominance and flutter, a layer-edge click, source-level mismatch, a double hump and a whistle smeared into a hum.
- **Review package:** a level-matched audition with B3 as reference; gameplay-camera videos with VFX v2.0 hit 1; three-quarter animation videos.
- **Perception:** no agent listened to these files.
- **Decisions requested:**
  - A, B or C (or a combination) as the permanent reference;
  - C's whistle;
  - whether the Foley route replaces B3 as default;
  - the CC0 source policy.
- **Director decision (2026-12-04): "Use A".** Candidate A (clean, fluid) is the Opening Slash sound and the permanent Swordsman audio quality reference; B and C stay as unchosen alternatives; B3 stays the procedural fallback. The Reverse Slash, Overhead Cleave and impacts follow, matched to A, once the director starts them.
- Not integrated or uploaded.

**SFX v3.0: Reverse Slash, matched to reference A (2026-12-04; director: "Approve it").** The director started the Reverse Slash after choosing A.
- **Animation:** the horizontal draft h6b, still awaiting its own review. Its kinematics were exported read-only: Swing 0.12 s, tip-speed peak 0.164 s at about 18 % faster than the Opening Slash. A second speed bump in the recovery gets no whoosh.
- **Build:** A's recipe and source family:
  - katana blade core at 1.03× (A 0.95×), slightly quicker and brighter for the faster, flatter cut;
  - stick-swish air; a soft sheen; the same light diffusion;
  - 0.31 s (A 0.34 s).
  Each of the three variants uses different recordings from the matching A variant, so the Opening → Reverse chain never repeats a recording.
- **Refinement:** two internal rounds; a choppy take was replaced and an early whistle shaped.
- **Measurements:**
  - level peaks −0.5 to +1.4 ms from the blade peak;
  - brightness centre 1.1–1.7 kHz (A 1.2 kHz);
  - 0 clipped samples; sub-bass 0 %.
  - In the muxed videos the sound peaks at 0.165 s against the 0.164 s blade peak, and at 0.465 s in the chain against an expected 0.464 s.
- **Review package:**
  - a level-matched audition: A then Reverse, per variant pair;
  - the gameplay camera with VFX v2.0 hit 2;
  - the Opening (A) → Reverse chain preview (the 0.30 s chain start is preview-only).
- **Perception:** no agent listened.
- **Approved by the director (2026-12-04).** Not integrated or uploaded. If h6b changes, the sound is rebuilt from the new kinematics with the same recipe.

**SFX v3.0: Overhead Cleave, very anime (2026-12-04; round 3 rejected by the director, round 4 below).** Director: "start it however I want a very anime feel to the sound effect".
- **Animation:** the draft o24 (awaiting its own review). Kinematics exported read-only: Swing 0.18 s; tip-speed peak 0.246 s at 201 studs/s, slower and heavier than hits 1–2.
- **Build:** reference A's katana family made heavier:
  - the blade at 0.86× with a second take, and a reverse swell rising 60 ms into the cut;
  - a prominent **double metallic "shing"** on the cut, from transformed blade-draw and sheath recordings;
  - a pitched-up **glint "ting"** at the release, matching the VFX v2.1 release glint;
  - a bright shimmer tail;
  - 0.56 s long.
- **Optional:** a separate **charge** cue, a rising blade-draw "shiiing" over the windup, triggered by WindupStart and ending at the Swing marker.
- **Variants:** three, with different recordings from the A and Reverse variants.
- **Refinement:** three internal rounds. The anime layers were first 12–20 dB too quiet; air flutter, an early whistle and a stuttering charge were also fixed.
- **Measurements:**
  - level peaks +0.1 to +3.3 ms from the blade peak;
  - brightness centre 2.0–2.5 kHz with 11–22 % air: clearly brighter than hits 1–2;
  - 0 clipped samples.
  - In the muxed videos the sound peaks exactly at the blade peak.
- **Review package:**
  - videos with VFX v2.1 hit 3, without and with the charge;
  - the full three-hit combo (A → Reverse → Overhead) with the chosen VFX;
  - a level-matched audition.
  The combo render shows the illustrative confirmed-hit flash, but there is no impact sound (impacts are confirmed-only and not built yet).
- **Pitched ringing:** the shing and glint ring by design for the anime brief. The earlier B3 brief excluded pitched tones.
- **Decisions requested:** approval or notes on the anime level; keep or drop the charge; keep or drop the glint ting.
- **Perception:** no agent listened.
- Not integrated or uploaded.

**SFX v3.0: Overhead Cleave round 4 (2026-12-04; approved by the director: "Approve round 4").** Director on round 3: "no i dont like it it sounds like chopsticks falling on the floor".
- **Diagnosis (measured):** a new roughness measure (flicker of the 2.5–12 kHz band) gave 0.39–0.43 for round 3, against 0.28–0.30 for the chosen reference A and 0.28 for the approved Reverse Slash. The click-like metal layers (the double shing and the glint ting, 0.57–0.96) and the stick-swish air were the roughest parts.
- **Rebuild:**
  - kept the heavy katana cut and its reverse swell, low-passed at 7 kHz and lightly deflutted;
  - replaced the stick swish with a smooth air body made with the approved B3 method on the o24 kinematics;
  - removed the shing, sheath and glint; replaced them with one smooth metallic sheen from a slow blade-draw scrape, sustained through the cut;
  - darker, shorter diffusion; dropped the optional charge (it measured as rough as round 3).
- **Measurements:** roughness 0.17–0.19 (below A); level peaks −1.2 to +2.0 ms from the blade peak; 0 clipped samples. In the muxed videos the Overhead peaks within 2 ms of the blade peak, alone and in the combo.
- **Review package:** a level-matched audition (round 4 variants, the combo for each set, then round 3 next to round 4); videos with VFX v2.1 hit 3 and the full combo. The combo render's confirmed-hit flash has no impact sound (impacts are confirmed-only and not built yet).
- **Director decision (2026-12-04): "Approve round 4".** Its three variants are the Overhead Cleave swing sound, on the o24 draft; if the animation changes, the sound is rebuilt from the new kinematics with the same recipe. No charge cue. Runtime binding waits for Gate C.
- **Perception:** no agent listened. The roughness measure is a proxy for clicks, not a quality judgement.
- Not integrated or uploaded.

**SFX v3.0: impact sounds, `Combat.Hit` (2026-12-04; approved by the director: "Approve the hits").** Director: "actually continue with impact sounds".
- **Sources:** four more CC0 packs, downloaded with the director's approval ("Yes, all four"): Still North Media weapon-on-weapon impacts (two archives), Independent.nu hits and punches, and qubodup wet-towel slaps (CC0 per the author's page, which overrides an older notice inside the archive). The source register stays local.
- **Trigger:** confirmed-only. Each file starts on the server-confirmed hit, and its contact lands 6 ms later. The current runtime framework has one `Combat.Hit` event, so splitting light and heavy is a Gate C wiring decision.
- **Build:** two weights, three variants each:
  - **light** (hits 1 and 2), 0.35 s: a punch body thump, a soft wet flesh texture, a short slice from the reference-A katana recording, and a damped metallic "kin" from a single clean blade-on-blade contact;
  - **heavy** (hit 3), 0.55 s: the same recipe slowed and deeper, with a low boom and a longer ring.
  No gore.
- **Refinement:** three internal rounds:
  - takes with a second clash, a bounce, a scrape-like attack or a pitch glide were rejected;
  - deflutter removed a pulsing low end;
  - the heavy hit's energy below 120 Hz was cut from 34–39 % to 24–33 % for small speakers.
- **Measurements:** roughness 0.20–0.31 (reference A 0.28–0.30); no clipped samples. In the muxed videos each hit's contact lands on the illustrative confirmed-hit moment of the VFX v2.1 renders (0.187 / 0.478 / 0.987 s in the combo).
- **Review package:** the audition (hits alone, each with its swing, the full combo, and the combo without and then with hits); videos of the combo (gameplay and three-quarter views) and of hit 3.
- **Director decision (2026-12-04): "Approve the hits".** The light and heavy hits are the Swordsman `Combat.Hit` sounds. Still open: the hit level against the swing, and two bindings (light and heavy) or one, at Gate C.
- **Perception:** no agent listened.
- Not integrated or uploaded.

Stop: Gate B.
