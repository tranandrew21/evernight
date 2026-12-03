# Active development lock

**A coordination record, not a technical lock.** Roblox Studio (Team Create) does not read this file. Every session must still check for other open sessions and Studio instances before it edits the place.

| Field | Value |
|---|---|
| Authorized Studio owner | **UI Development**: UI-I Gameplay HUD (director priority correction, 2026-12-02) |
| Active development checkpoint | **UI-I Gameplay HUD, Checkpoint 1 (Visual Revision 1.2 + mandatory layout corrections): submitted for director review** (no further Studio edits until the review) |
| Latest approved baseline | **EVN-CGA02-b01 r2 / v187 / `c95115d0`** (UI development baseline; recovery v182 / `751cb088`) |
| Pending checkpoint | **EVN-UII-b01 r3 / v204 / `fac50648`** (development switches saved off). Recovery: r2 / v200 / `1ff29908`; r1 / v195 / `73266298` |
| Handoff status | **Released** by Main Development on 2026-12-02 after director approval of CGA-02 r2. Final state: v187 / `c95115d0`, development switches saved off, asset manifest v2 `57516d18`. Ownership transferred to **UI Development** by director instruction (2026-12-02) |
| Queued workstreams | None in the UI queue. System Menu QoL and responsive pass (issue #36) is **deferred to the backlog** (not started; no Studio changes were made for it). Main Development (CGA-03, CGA-03A Combat Design Bible first) waits for a director instruction and a recorded transfer back |
| Blender | Asset production session owns the Blender files. Development sessions only read them |
| Last recorded update | 2026-12-02 (UI-I mandatory layout corrections submitted as r3; UI Development still holds Studio pending review) |

## Rules

1. Only the owner named above edits the Roblox place. Everyone else reads.
2. Taking ownership needs a director instruction. Record it here (owner, checkpoint, baseline, date) **before** opening Studio for edits.
3. Releasing ownership: set handoff status to "Released", give the final Studio version and fingerprint, and update `CURRENT_BUILD_STATE.md`.
4. Never run development and an independent Studio audit at the same time (`memory/AGENT_RULES.md`).
