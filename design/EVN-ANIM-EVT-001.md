# EVN-ANIM-EVT-001 — Animation event marker convention

**Rev 0.1 (2026-12-03): draft, submitted for director review.** Written by Animation and coordinated with Main Development. Applies to every Evernight animation delivered to Roblox: locomotion, combat, class, enemy and boss clips.

## 1. Purpose

Animation clips announce **what happens in the motion** (a foot lands, a swing starts) through Roblox `KeyframeMarker`s. Runtime systems decide **what to do about it** (which sound, which effect).

- Animation owns the event's name and timing.
- The runtime audio, VFX and camera controllers own the response.
- Markers are presentation only. Gameplay timing (hits, i-frames, cancels, damage) stays server-authoritative and comes from the Combat Design Bible, never from a marker.

## 2. Names

| Rule | Detail |
|---|---|
| Form | `<Event>` or `<Event>_<Qualifier>` |
| Event | PascalCase, naming the physical or animation event, never the effect played: `Footstep`, not `FootstepSound` or `StepSFX` |
| Qualifier | Side `L` / `R` (character's left or right), or one short PascalCase token, e.g. `Land_Heavy` |
| Characters | ASCII letters, digits and one `_` separator; at most 32 characters; case-sensitive |
| Stability | A released name is never renamed or reused for a different meaning. Changes go through a PR with Main Development acknowledgement |

## 3. Value field

- The `Value` field is **empty by default**.
- It may carry non-asset parameters as `key=value` pairs separated by `;`, with lowercase keys, for example `strength=0.5`.
- It **never** carries audio or other asset IDs, sound names, file paths, or gameplay values such as damage, reach or timing windows.

## 4. Placement

| Rule | Detail |
|---|---|
| Frame | On an authored keyframe at 60 fps. Every delivered KeyframeSequence has a keyframe on every frame |
| Physical events | At the frame where the event visibly happens in the approved motion. Example: a foot contact is the first frame where the sole reaches the ground. The timing table records the measured frame and the method |
| Combat events | Follow the Combat Design Bible. When a Bible time falls between frames, the clip's specification states the rounding, and the timing table reports the offset in ms |
| Looping clips | Markers only on keyframes `0 … N−1`, never on the closing keyframe `N`, which repeats frame 0 at the loop wrap. Each event fires once per cycle |
| One-shot clips | Any keyframe, including the last |
| Motion | Adding markers never changes transforms. Delivery proves it by comparing poses with the previous release |

## 5. Runtime contract (Main Development)

- **Subscribe** per track with `AnimationTrack:GetMarkerReachedSignal(name)`. Ignore unknown names, so that new markers never break older controllers.
- **Speed:** markers scale with `AdjustSpeed`, so footstep cadence follows the playback rate automatically.
- **Cross-fades:** two locomotion tracks overlap during a fade and both reach markers. To avoid duplicate footsteps, act only on markers from the track with the largest current weight (or the target track of the fade). Any debounce interval is a runtime decision, not part of this convention.
- **Audio selection:** the controller chooses the sound from the event and its own context (surface material, armour set, speed, character). Animation files never contain audio IDs.

## 6. Registry

| Name | Clips | Meaning | Status |
|---|---|---|---|
| `Footstep_L` | AN-LOC-001B walk, AN-LOC-002 jog, AN-LOC-003 sprint | Left foot contact | **Delivered** (AN-LOC r2, pending review) |
| `Footstep_R` | Same | Right foot contact | **Delivered** (AN-LOC r2, pending review) |
| `Swing` | Combat | Start of the visible weapon swing (trail and swing sound cue) | Reserved; replaces the draft `SwingFX` / `SwingSFX` pair |
| `HitStart` / `HitEnd` | Combat | Presentation window matching the Bible's active phase | Reserved |
| `RecoveryEnd` | Combat | End of the recovery pose | Reserved |
| `CancelOpen` / `CancelClose` | Combat | Presentation of cancel windows (the server decides eligibility) | Reserved |
| `Land` / `Jump` | Future locomotion | Landing and take-off contact | Reserved; no clip authorized |

Reserved names need director approval before use. AN-LOC-001A idle carries no markers.
