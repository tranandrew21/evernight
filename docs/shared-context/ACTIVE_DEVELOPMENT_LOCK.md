# Active development lock

**A coordination record, not a technical lock.** Roblox Studio (Team Create) does not read this file. Every session must still check for other open sessions and Studio instances before it edits the place.

| Field | Value |
|---|---|
| Authorized Studio owner | **Main Development — CGA-03** (director-authorized 2026-12-02) |
| Active development checkpoint | CGA-03 Checkpoint 1 (L1 Functional), including DEV-01 #69 and CHAR-01 #73: **implemented and submitted for director review** (2026-12-02). Checkpoint 2 not started |
| Latest approved baseline | **EVN-UII-b01 r3 / v204 / `fac50648`** (UI-I Gameplay HUD Checkpoint 1; approved development baseline). Recovery: r2 / v200 / `1ff29908`; previous approved baseline CGA-02 r2 / v187 / `c95115d0` |
| Pending checkpoint | **EVN-CGA03-b01 r1 / v216 / `ffc907c0`** (138 scripts; asset manifest v2 `57516d18` unchanged; development switches saved off; not published). Recovery: v213 / `24a09be8` (internal) and the approved baseline v204 / `fac50648` |
| Handoff status | **Held** by Main Development and stopped for director review of CGA-03 Checkpoint 1. Baseline v204 / `fac50648` was verified before the first edit. No further Studio edits until the director decides |
| Queued workstreams | CGA-03 Checkpoint 2 after Checkpoint 1 acceptance; System Menu QoL, UI-I Checkpoint 2, CGA-04 and permanent world production remain deferred |
| Blender | Asset production session owns the Blender files. Development sessions only read them |
| Last recorded update | 2026-12-02 — CGA-03 Checkpoint 1 submitted for director review (EVN-CGA03-b01 r1 / v216 / `ffc907c0`) |

## Rules

1. Only the owner named above edits the Roblox place. Everyone else reads.
2. Taking ownership needs a director instruction. Record it here (owner, checkpoint, baseline, date) **before** opening Studio for edits.
3. Releasing ownership: set handoff status to "Released", give the final Studio version and fingerprint, and update `CURRENT_BUILD_STATE.md`.
4. Never run development and an independent Studio audit at the same time (`memory/AGENT_RULES.md`).
