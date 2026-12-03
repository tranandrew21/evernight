# Active development lock

**A coordination record, not a technical lock.** Roblox Studio (Team Create) does not read this file. Every session must still check for other open sessions and Studio instances before it edits the place.

| Field | Value |
|---|---|
| Authorized Studio owner | **Main Development — CGA-03** (director-authorized 2026-12-02) |
| Active development checkpoint | CGA-03 Checkpoint 1 (L1 Functional), including DEV-01 #69 and CHAR-01 #73: **conditionally director-accepted at L1 Functional** (2026-12-02). Checkpoint 2 L2 authorized only for targeted verification and presentation; final CGA-03 signoff pending |
| Latest approved baseline | **EVN-UII-b01 r3 / v204 / `fac50648`** (UI-I Gameplay HUD Checkpoint 1; approved development baseline). Recovery: r2 / v200 / `1ff29908`; previous approved baseline CGA-02 r2 / v187 / `c95115d0` |
| Pending checkpoint | **EVN-CGA03-b01 r1 / v216 / `ffc907c0`** (138 scripts): conditionally director-accepted L1, not independently verified. Final L2, clothing visual coverage, MMB physical input, riposte two-client rerun and approved underarmour remain outstanding. Recovery: v213 / `24a09be8` and baseline v204 / `fac50648` |
| Handoff status | **Assigned** to Main Development for CGA-03 Checkpoint 2 L2 after conditional L1 director acceptance. Baseline v216 / `ffc907c0` is the conditional development checkpoint, not an independently verified release baseline. Check for other open Studio sessions before editing |
| Queued workstreams | CGA-03 Checkpoint 2 L2 authorized; mandatory recheck of real MMB lock-on, two-client riposte disconnect cleanup, appearance textures/fallback and independent audit; System Menu QoL, UI-I Checkpoint 2, CGA-04 and permanent world production remain deferred |
| Blender | Asset production session owns the Blender files. Development sessions only read them |
| Last recorded update | 2026-12-02 — CGA-03 Checkpoint 1 conditional L1 director acceptance; L2 authorized with open verification gates |

## Rules

1. Only the owner named above edits the Roblox place. Everyone else reads.
2. Taking ownership needs a director instruction. Record it here (owner, checkpoint, baseline, date) **before** opening Studio for edits.
3. Releasing ownership: set handoff status to "Released", give the final Studio version and fingerprint, and update `CURRENT_BUILD_STATE.md`.
4. Never run development and an independent Studio audit at the same time (`memory/AGENT_RULES.md`).
