# Active development lock

**A coordination record, not a technical lock.** Roblox Studio (Team Create) does not read this file. Every session must still check for other open sessions and Studio instances before it edits the place.

| Field | Value |
|---|---|
| Authorized Studio owner | **Main Development** (Claude session "Roblox Dev", Core Gameplay Alpha) |
| Active development checkpoint | CGA-02 r2: implementation complete, **awaiting director approval** |
| Latest approved baseline | EVN-CGA01-b01 r2 / v170 / `548938b0` |
| Pending checkpoint | EVN-CGA02-b01 r2 / v187 / `c95115d0` |
| Handoff status | **Not released.** No other session may modify Studio. The next owner is decided by the director (candidates: CGA-03 by Main Development, or the UI-I HUD) |
| Queued workstreams | UI development: (1) System Menu QoL and responsive pass, (2) UI-I Gameplay HUD. Approved; waiting for CGA-02 r2 approval and a recorded ownership transfer |
| Blender | Asset production session owns the Blender files. Development sessions only read them |
| Last recorded update | 2026-12-02 (shared knowledge infrastructure setup) |

## Rules

1. Only the owner named above edits the Roblox place. Everyone else reads.
2. Taking ownership needs a director instruction. Record it here (owner, checkpoint, baseline, date) **before** opening Studio for edits.
3. Releasing ownership: set handoff status to "Released", give the final Studio version and fingerprint, and update `CURRENT_BUILD_STATE.md`.
4. Never run development and an independent Studio audit at the same time (`memory/AGENT_RULES.md`).
