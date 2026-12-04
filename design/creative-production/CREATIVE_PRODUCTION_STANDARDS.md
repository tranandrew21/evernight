# Evernight creative production standards (shared)

**Status: PROPOSED (CPI-002, submitted at CPI Gate A, 2026-12-03).** One shared rulebook for the five creative skills (`evernight-animation`, `evernight-vfx`, `evernight-sfx`, `evernight-creative-qa`, `evernight-ability`). Skills cite this file instead of repeating it. It supplements the design bibles and never overrides a director decision. Check tables: [`CPI-001_QUALITY_FRAMEWORK.md`](CPI-001_QUALITY_FRAMEWORK.md). VFX decisions: [`VFX_DECISION_REGISTER.md`](VFX_DECISION_REGISTER.md).

## 1. Authority

1. Recorded director decisions.
2. Design bibles and approved records: COMBAT-001 (sole authority for combat timing and mechanics), Game Design Bible, EVN-EQP-STD-001, the VFX decision register, issue #20.
3. Standards registry (ANI-*, VFX-*, CMB-05).
4. This file.
5. The skills.
6. Individual assignments (narrow the scope; never waive a higher rank).

On conflict: follow the stricter reading and report it. **Presentation supports approved mechanics and never changes them**: no VFX, SFX or animation may alter timing, reach, damage, hit authority or balance.

## 2. Hard limits (all creative work)

- Studio edits only by the lock owner; Blender only in the owning workstream's instance; locked sources and accepted baselines are never edited in place.
- No uploads, publishing, spending, installs, plugins or MCP servers without director approval. Third-party skill scripts that upload (for example `roblox-vfx-animation/scripts/upload.mjs`) are not used.
- No gameplay values invented. Missing values (hitstop, camera shake, effect scale, budgets) are reported as gaps; existing prototype fixtures are used and labelled as such.
- Original work only: no copying of another game's animations, effects, sounds or signature moves; no third-party sound samples or textures without a recorded licence and approval.

## 3. Perception and evidence

- Agents can view rendered stills and frame strips. **Agents cannot hear audio** and cannot judge real-time feel reliably.
- A report states exactly what the agent viewed and never claims a listening or artistic judgement.
- Automated checks prove technical correctness only. **No session gives itself an artistic score or approval.** The director's acceptance standard: average ≥ 8, no category below 7 (COMBAT-001 Ch15).
- Evidence stays in the local project folder unless the director approves publishing it (the repository is public).

## 4. Director gates (creative benchmark and ability work)

| Gate | Submitted | Prerequisite |
|---|---|---|
| **A: Production readiness** | Skills, reconciled documentation, capability limits, plan | — |
| **B: Creative review** | Integrated offline preview: key poses, multi-angle renders, gameplay-angle footage with VFX and synchronized SFX, playable WAVs and separate layers, technical reports. Internal revisions are done **before** submission | Gate A approved |
| **C: Runtime acceptance** | Isolated Roblox test environment demonstration: marker firing, VFX and SFX through the existing runtime systems, cleanup, performance | Explicit authorization, Studio lock and upload approval |

Gates do not replace the animation stage gates in EVN-EQP-STD-001 for production assets; they consolidate the creative reviews of one deliverable.

## 5. Cue sheet (one per action)

| Time (s) | Marker or server event | Animation | VFX layer | SFX layer | Authority |
|---|---|---|---|---|---|

- Times come from COMBAT-001 and the authored clip; nothing else.
- **Markers are semantic** (EVN-ANIM-EVT-001, pending #116): one marker per physical event, consumed by every presentation system. `Swing` triggers both the swing trail and the swing sound when their timing is identical. A separate event is used only when the artistic timing genuinely differs, and the cue sheet says why. Released names are never renamed.
- **Confirmed-only:** impacts (VFX and SFX) play from server-confirmed events, never from a marker.
- Proposed reconciliation for the CGA-04 r3 handoff marker list (`Windup_End`, `Active_Start`, `Active_End`, `Recovery_End`, `Trail_On` / `Trail_Off`, `Swing`): use the EVN-ANIM-EVT-001 names `HitStart` / `HitEnd` for the trail window instead of a separate `Trail_On` / `Trail_Off` pair, since COMBAT-001 limits trails to the swing window. Not applied; for the director with #116.

## 6. Animation

`evernight-animation` v2.0 is the animation standard (artistic execution, review renders, QA). Accepted baselines are comparison references, never foundations unless the director says so.

## 7. VFX

- Direction: VFX-D01-C Progressive Cinematic Fantasy, COM-D10-B, CMB-05 and issue #20 (register §2).
- Every effect declares a **primary read** (shape) and supports it with at most a few secondary layers (core, body, sparks or debris, wisp).
- Timing: anticipation, impact, dissipation. Trails only in the active window; impacts only on confirmed hits; dissipation within the action's recovery.
- Colour never carries meaning alone (gold parry, crimson unblockable, violet hazard need shape and sound too).
- Runtime: the existing `Controllers.VFXController` and stable `Presentation.Vfx` keys (CGA-04 r3); WPN-001 `TrailBase` / `TrailTip` for blade effects. No new VFX runtime system.
- Budgets: per-effect instance and particle ceilings and other-player scaling come from `CombatDefs.Presentation` or director values; until set, report measured counts without claiming a pass.
- Assets: procedural meshes and textures from Blender (numpy, EEVEE with the *Standard* view transform for emissive textures); flipbooks as Roblox grid layouts.

## 8. SFX

- Runtime: the CGA-04 r2 framework (PR #117): `Shared.AudioCatalog` bindings, `Controllers.AudioEvents.Emit(eventId, ctx)`, marker listeners, variation, SoundGroups, spatial `Sound` emitters, confirmed-only combat events. **No other runtime audio system.** Production work swaps `Bindings[...].Id` and proposes variation ranges; event names stay stable.
- Delivery per event: WAV variants at 48 kHz, 16- or 24-bit, mono for positional effects; each layer as its own file; a proposed catalog entry (event id, variants, pitch and volume ranges, group).
- Measurements (technical only): sample peak, RMS, clipped-sample count, crest factor, spectral centroid and band energy, waveform and spectrogram images. **Integrated loudness (LUFS) and true peak** use an established BS.1770 implementation only; none is installed, so they are reported as *not measured* until the director approves one (CPI-B15).
- The director listens; the report says no agent listened.

## 9. Runtime (Gate C only)

Isolated test place or Development Grounds under the lock owner's agreement; existing VFX and audio controllers; marker firing log; instance counts before and after 100 plays; frame time with 1 / 10 / 20 effects; no publishing.
