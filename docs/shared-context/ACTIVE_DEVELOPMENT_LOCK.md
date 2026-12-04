# Active development lock

**A coordination record, not a technical lock.** Roblox Studio (Team Create) does not read this file. Every session must still check for other open sessions and Studio instances before it edits the place.

| Field | Value |
|---|---|
| Authorized Studio owner | **Main Development — core gameplay development** (director decision 2026-12-03: UI development hold; Studio released by UI Development and handoff recorded here before any further Studio edit). Next roadmap item CGA-04 Swordsman reference class, subject to its own open gates |
| Active development checkpoint | **CGA-04 r3 design reconciliation (documentation only).** r3 v312 / `8fe2b460` is **conditionally director-accepted as the working Swordsman ability-system development checkpoint** (2026-12-04; not class completion, ability approval or production readiness). Swordsman Ability Design Specification (`design/SWD_ABILITY_DESIGN_SPEC_PROPOSAL.md`): r1 direction accepted for refinement; **r2 submitted for director review; not authorized for implementation**; no mechanic implemented. CGA-04 r2 audio framework (v308 / `05f17ea0`) is the recovery checkpoint the director's continuation assignment built on. CGA-04 r1 (v304 / `8f07b030`) is **conditionally director-accepted as the working equipment and locomotion development baseline** (not full CGA-04 completion or production readiness). Animation uploads held until the revised audio-marker exports. UI development on hold |
| Latest approved baseline | **EVN-UII-b01 r3 / v204 / `fac50648`** (UI-I Gameplay HUD Checkpoint 1; approved development baseline). Recovery: r2 / v200 / `1ff29908`; previous approved baseline CGA-02 r2 / v187 / `c95115d0` |
| Working baseline at handoff | **EVN-UID2-b01 r3 / v296 / `9d5eba38`** (147 scripts; local asset manifest UID-R2-ASSETS-r3; director floor-circle and aura artwork removed from the interface but kept registered; asset IDs in the local manifest; development switches saved off; not published). Director-accepted as the working System Menu baseline. Recovery: r2 v285 / `a5018bb0`; r1 v273 / `3cc51772`; v267 / `43aead40` (CGA-03B r3, director-accepted) |
| Handoff status | **Held** by Main Development; **Studio not edited during design reconciliation**; stopped for director review of the ability design specification r2. Working checkpoint: Saved as **EVN-CGA04-b01 r3 / v312 / `8fe2b460`** (156 scripts; switches saved off; not published; no uploads). Recovery: r2 v308 / `05f17ea0`; r1 v304 / `8f07b030`; v296 / `9d5eba38`. No further Studio edits until the director decides |
| Queued workstreams | Open CGA-03 gates: the #86 moving-enemy residual; MMB targeting edge cases (MMB polish deferred); approved fallback / underarmour assets; independent audit. **Two-client validation deferred by director instruction (2026-12-02) until multiplayer functionality is implemented.** Main Development resumes core gameplay (CGA-03B follow-ups, CGA-04 subject to its gates). **UI-D Rev 2.0 remaining pages, aesthetic refinements and mobile development deferred** (backlog in `CURRENT_BUILD_STATE.md`, #100). UI-I Checkpoint 2 and permanent world production remain deferred |
| Blender | Asset production session owns the Blender files. Development sessions only read them |
| Last recorded update | 2026-12-04 - CGA-04 r3 conditionally accepted (working checkpoint v312 / `8fe2b460`; recovery v308 / `05f17ea0`); Swordsman Ability Design Specification r2 (after Director Review r1) submitted for director review; no Studio edits; stopped before Chapter 1 implementation |

## Rules

1. Only the owner named above edits the Roblox place. Everyone else reads.
2. Taking ownership needs a director instruction. Record it here (owner, checkpoint, baseline, date) **before** opening Studio for edits.
3. Releasing ownership: set handoff status to "Released", give the final Studio version and fingerprint, and update `CURRENT_BUILD_STATE.md`.
4. Never run development and an independent Studio audit at the same time (`memory/AGENT_RULES.md`).

Director conditionally accepted CP2 as working development baseline v239 / 7d0a1c70 (141 scripts); not full L2 or final CGA-03 acceptance. #86 residual C2-07b remains failing; #88/#89 corrections accepted for development, independent verification pending; #69 F8 and MMB basic functionality director verified; #73 assets pending. Two-client tests deferred until CGA-10 multiplayer. All five issues remain open. No new Main Development Studio assignment authorized.
