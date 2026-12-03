# Active development lock

**A coordination record, not a technical lock.** Roblox Studio (Team Create) does not read this file. Every session must still check for other open sessions and Studio instances before it edits the place.

| Field | Value |
|---|---|
| Authorized Studio owner | **Main Development — CGA-03B Character Creation & Selection** (director-authorized 2026-12-02) |
| Active development checkpoint | **CGA-03B Character Creation & Selection (target L2 Visually Complete): r3 face cleanup submitted for final director acceptance** (2026-12-03; r2 conditionally accepted for continued development; baseline EVN-CGA03-b02 r1 / v239 / `7d0a1c70`). Previous: CGA-03 Checkpoint 2 (L2): **conditionally director-accepted for development** (2026-12-02). Checkpoint 1 (L1, including DEV-01 #69 and CHAR-01 #73) remains conditionally director-accepted; final CGA-03 signoff pending |
| Latest approved baseline | **EVN-UII-b01 r3 / v204 / `fac50648`** (UI-I Gameplay HUD Checkpoint 1; approved development baseline). Recovery: r2 / v200 / `1ff29908`; previous approved baseline CGA-02 r2 / v187 / `c95115d0` |
| Pending checkpoint | **EVN-CGA03B-b01 r3 / v267 / `43aead40`** (face whitelist reduced to the engine default face; on r2 v264 / `6d6f6ab0`, classic standardized head and layered hair; r1 v259 / `87738318` superseded; 144 scripts; asset manifest v2 `57516d18` unchanged, hair library outside the manifest; no uploads; development switches saved off; entry flow on; not published), submitted for review, not independently verified. Recovery: v264 (r2); v259 (r1); v243 (identical scripts to v239 / `7d0a1c70`). Working development baseline (CGA-03 CP2, conditionally accepted): EVN-CGA03-b02 r1 / v239 / `7d0a1c70` |
| Handoff status | **Held** by Main Development and stopped for director review of CGA-03B. Baseline v239 / `7d0a1c70` was verified before the first edit. No further Studio edits until the director decides |
| Queued workstreams | Open CGA-03 gates: the #86 moving-enemy residual; MMB targeting edge cases (MMB polish deferred); approved fallback / underarmour assets; independent audit. **Two-client validation deferred by director instruction (2026-12-02) until multiplayer functionality is implemented.** **UI-D Rev 2.0 Arcane Manifestation (System Menu redesign, #100; folds in the System Menu QoL items): director-authorized 2026-12-03, plan prepared, awaiting a Studio handoff to UI Development** (no transfer recorded; Main Development is not interrupted). UI-I Checkpoint 2, CGA-04 and permanent world production remain deferred |
| Blender | Asset production session owns the Blender files. Development sessions only read them |
| Last recorded update | 2026-12-03 — CGA-03B r3 final face cleanup submitted for final director acceptance (EVN-CGA03B-b01 r3 / v267 / `43aead40`) |

## Rules

1. Only the owner named above edits the Roblox place. Everyone else reads.
2. Taking ownership needs a director instruction. Record it here (owner, checkpoint, baseline, date) **before** opening Studio for edits.
3. Releasing ownership: set handoff status to "Released", give the final Studio version and fingerprint, and update `CURRENT_BUILD_STATE.md`.
4. Never run development and an independent Studio audit at the same time (`memory/AGENT_RULES.md`).

Director conditionally accepted CP2 as working development baseline v239 / 7d0a1c70 (141 scripts); not full L2 or final CGA-03 acceptance. #86 residual C2-07b remains failing; #88/#89 corrections accepted for development, independent verification pending; #69 F8 and MMB basic functionality director verified; #73 assets pending. Two-client tests deferred until CGA-10 multiplayer. All five issues remain open. No new Studio assignment authorized.
