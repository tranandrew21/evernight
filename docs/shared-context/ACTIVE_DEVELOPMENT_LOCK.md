# Active development lock

**A coordination record, not a technical lock.** Roblox Studio (Team Create) does not read this file. Every session must still check for other open sessions and Studio instances before it edits the place.

| Field | Value |
|---|---|
| Authorized Studio owner | **None: awaiting the next director-authorized handoff.** UI Development released Studio on 2026-12-02 after director approval of UI-I Checkpoint 1 |
| Active development checkpoint | **None.** UI-I Gameplay HUD Checkpoint 1 is **director-approved** (2026-12-02). No development is authorized until a new director instruction records a handoff here |
| Latest approved baseline | **EVN-UII-b01 r3 / v204 / `fac50648`** (UI-I Gameplay HUD Checkpoint 1; approved development baseline). Recovery: r2 / v200 / `1ff29908`; previous approved baseline CGA-02 r2 / v187 / `c95115d0` |
| Pending checkpoint | None |
| Handoff status | **Released** by UI Development on 2026-12-02 after director approval of UI-I Checkpoint 1. Final state: Studio v204 / `fac50648` (128 scripts), development switches (`EVN_DevGrounds`, `EVN_DevMemoryPersistence`) saved off, asset manifest v2 `57516d18`, no uploads, not published. **Awaiting the next director-authorized handoff** |
| Queued workstreams | None authorized. Backlog (needs a director instruction): System Menu QoL and responsive pass with BUG-UI-001 / BUG-UI-002 (issue #36); UI-I Checkpoint 2 (see `CURRENT_BUILD_STATE.md`); Main Development CGA-03 combat (Combat Design Bible Rev 2.1 approved; implementation on hold) |
| Blender | Asset production session owns the Blender files. Development sessions only read them |
| Last recorded update | 2026-12-02 (UI-I Checkpoint 1 director-approved; Studio released by UI Development, awaiting handoff) |

## Rules

1. Only the owner named above edits the Roblox place. Everyone else reads.
2. Taking ownership needs a director instruction. Record it here (owner, checkpoint, baseline, date) **before** opening Studio for edits.
3. Releasing ownership: set handoff status to "Released", give the final Studio version and fingerprint, and update `CURRENT_BUILD_STATE.md`.
4. Never run development and an independent Studio audit at the same time (`memory/AGENT_RULES.md`).
