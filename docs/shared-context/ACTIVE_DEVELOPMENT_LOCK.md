# Active development lock

**A coordination record, not a technical lock.** Roblox Studio (Team Create) does not read this file. Every session must still check for other open sessions and Studio instances before it edits the place.

| Field | Value |
|---|---|
| Authorized Studio owner | **Main Development — core gameplay development** (director decision 2026-12-03: UI development hold; Studio released by UI Development and handoff recorded here before any further Studio edit). Next roadmap item CGA-04 Swordsman reference class, subject to its own open gates |
| Active development checkpoint | None active. **UI-D Rev 2.0 r3 director-accepted as the working System Menu development baseline; UI development on hold** (2026-12-03; not Checkpoint 1, not Production Ready). Main Development resumes core gameplay from this build. Previous owner Main Development: CGA-03B r3 director-accepted (2026-12-03); CGA-03 Checkpoints 1 and 2 conditionally director-accepted |
| Latest approved baseline | **EVN-UII-b01 r3 / v204 / `fac50648`** (UI-I Gameplay HUD Checkpoint 1; approved development baseline). Recovery: r2 / v200 / `1ff29908`; previous approved baseline CGA-02 r2 / v187 / `c95115d0` |
| Working baseline at handoff | **EVN-UID2-b01 r3 / v296 / `9d5eba38`** (147 scripts; local asset manifest UID-R2-ASSETS-r3; director floor-circle and aura artwork removed from the interface but kept registered; asset IDs in the local manifest; development switches saved off; not published). Director-accepted as the working System Menu baseline. Recovery: r2 v285 / `a5018bb0`; r1 v273 / `3cc51772`; v267 / `43aead40` (CGA-03B r3, director-accepted) |
| Handoff status | **Released by UI Development and transferred to Main Development** on 2026-12-03 by director instruction (UI development hold). Final UI state: Studio v296, fingerprint `9d5eba38` (computed = recorded at save), 147 scripts, `EVN_DevGrounds` and `EVN_DevMemoryPersistence` saved off; no Studio play session left running by UI Development. Main Development verifies the fingerprint and takes a recovery save before its first edit. UI Development makes no further Studio edits until the lock records a transfer back. Previous transfer: Main Development → UI Development on 2026-12-03 at CGA-03B r3 / `43aead40` |
| Queued workstreams | Open CGA-03 gates: the #86 moving-enemy residual; MMB targeting edge cases (MMB polish deferred); approved fallback / underarmour assets; independent audit. **Two-client validation deferred by director instruction (2026-12-02) until multiplayer functionality is implemented.** Main Development resumes core gameplay (CGA-03B follow-ups, CGA-04 subject to its gates). **UI-D Rev 2.0 remaining pages, aesthetic refinements and mobile development deferred** (backlog in `CURRENT_BUILD_STATE.md`, #100). UI-I Checkpoint 2 and permanent world production remain deferred |
| Blender | Asset production session owns the Blender files. Development sessions only read them |
| Last recorded update | 2026-12-03 — Director UI development hold: EVN-UID2-b01 r3 / v296 / `9d5eba38` accepted as the working System Menu baseline (not CP1); Studio released by UI Development to Main Development for core gameplay |

## Rules

1. Only the owner named above edits the Roblox place. Everyone else reads.
2. Taking ownership needs a director instruction. Record it here (owner, checkpoint, baseline, date) **before** opening Studio for edits.
3. Releasing ownership: set handoff status to "Released", give the final Studio version and fingerprint, and update `CURRENT_BUILD_STATE.md`.
4. Never run development and an independent Studio audit at the same time (`memory/AGENT_RULES.md`).

Director conditionally accepted CP2 as working development baseline v239 / 7d0a1c70 (141 scripts); not full L2 or final CGA-03 acceptance. #86 residual C2-07b remains failing; #88/#89 corrections accepted for development, independent verification pending; #69 F8 and MMB basic functionality director verified; #73 assets pending. Two-client tests deferred until CGA-10 multiplayer. All five issues remain open. No new Main Development Studio assignment authorized.
