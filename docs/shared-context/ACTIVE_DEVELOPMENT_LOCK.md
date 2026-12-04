# Active development lock

**A coordination record, not a technical lock.** Roblox Studio (Team Create) does not read this file. Every session must still check for other open sessions and Studio instances before it edits the place.

| Field | Value |
|---|---|
| Authorized Studio owner | **UI Development — UI-D Rev 2.0 Arcane Manifestation (System Menu redesign, #100)** (director-authorized 2026-12-03; transfer recorded by UI Development on director instruction) |
| Active development checkpoint | **UI-D Rev 2.0 initial visual review** (shared System Menu framework + Character page): submitted in PR #104 at v273 / 3cc51772; awaiting review, latest local edits unverified. Not Checkpoint 1. Previous owner Main Development: CGA-03B r3 director-accepted (PR #96 merged); CGA-03 Checkpoints 1 and 2 conditionally director-accepted |
| Latest approved baseline | **EVN-UII-b01 r3 / v204 / `fac50648`** (UI-I Gameplay HUD Checkpoint 1; approved development baseline). Recovery: r2 / v200 / `1ff29908`; previous approved baseline CGA-02 r2 / v187 / `c95115d0` |
| Pending checkpoint | **EVN-CGA03B-b01 r3 / v267 / `43aead40`** (face whitelist reduced to the engine default face; on r2 v264 / `6d6f6ab0`, classic standardized head and layered hair; r1 v259 / `87738318` superseded; 144 scripts; asset manifest v2 `57516d18` unchanged, hair library outside the manifest; no uploads; development switches saved off; entry flow on; not published), director-accepted gameplay handoff baseline, not independently verified. Recovery: v264 (r2); v259 (r1); v243 (identical scripts to v239 / `7d0a1c70`). Working development baseline (CGA-03 CP2, conditionally accepted): EVN-CGA03-b02 r1 / v239 / `7d0a1c70` |
| Handoff status | **Released** by Main Development and **transferred to UI Development** on 2026-12-03 by director instruction. State verified read-only before the transfer: EVN-CGA03B-b01 r3, fingerprint `43aead40` (computed = recorded), 144 scripts, development switches (`EVN_DevGrounds`, `EVN_DevMemoryPersistence`, `EnableQAHooks`, `EnableUIDemo`) off; Studio v267 per Main Development's record. UI Development takes a recovery save before its first edit. **Main Development must not edit Studio until the lock records a transfer back** |
| Queued workstreams | Open CGA-03 gates: the #86 moving-enemy residual; MMB targeting edge cases (MMB polish deferred); approved fallback / underarmour assets; independent audit. **Two-client validation deferred by director instruction (2026-12-02) until multiplayer functionality is implemented.** Main Development (CGA-03B final-acceptance follow-ups, CGA-04) waits for a director instruction and a recorded transfer back. UI-I Checkpoint 2, CGA-04 and permanent world production remain deferred |
| Blender | Asset production session owns the Blender files. Development sessions only read them. Environment and Assets builds NEX-001 (Nexus Stage A, director assignment 2026-12-03) in its own Blender instance and new Nexus file only; no other workstream's files touched |
| Last recorded update | 2026-12-03 — Studio transferred from Main Development to UI Development for UI-D Rev 2.0 (#100) |

## Rules

1. Only the owner named above edits the Roblox place. Everyone else reads.
2. Taking ownership needs a director instruction. Record it here (owner, checkpoint, baseline, date) **before** opening Studio for edits.
3. Releasing ownership: set handoff status to "Released", give the final Studio version and fingerprint, and update `CURRENT_BUILD_STATE.md`.
4. Never run development and an independent Studio audit at the same time (`memory/AGENT_RULES.md`).

Director conditionally accepted CP2 as working development baseline v239 / 7d0a1c70 (141 scripts); not full L2 or final CGA-03 acceptance. #86 residual C2-07b remains failing; #88/#89 corrections accepted for development, independent verification pending; #69 F8 and MMB basic functionality director verified; #73 assets pending. Two-client tests deferred until CGA-10 multiplayer. All five issues remain open. No new Main Development Studio assignment authorized.
