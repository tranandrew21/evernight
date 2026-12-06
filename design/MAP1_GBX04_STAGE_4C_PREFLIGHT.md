# Map 1 GBX-04 Stage 4C — preflight and integration plan (summary)

**Status: PAUSED (2026-12-04).** The director paused Stage 4C, including the conditional staging-import authorization, for the Blender-first environment priority (`MAP1_WORLD_SPEC.md` §2h). All tooling, data, checkpoints and validation evidence are preserved for later use; resumption needs fresh authorization and a re-check against the then-current build.

**Earlier status:**
- Preflight reviewed on 2026-12-04. Decisions 4C-D01 to D04 are **approved**, and D05 is **conditionally approved** for an isolated staging copy only (`MAP1_WORLD_SPEC.md` §2g).
- **Execution is waiting for the coordination gate:** Main Development's CGA-04 Batch 1 checkpoint, its version and fingerprint, and a documented integration window.
- The tooling is prepared and self-tested offline.
- **No import has been performed. Roblox Studio has not been accessed.**
**Authority:** director, Stage 4B acceptance and 4C handoff (2026-12-04, `MAP1_WORLD_SPEC.md` §2f). Stage 4C is limited to preflight and implementation preparation.
**Execution gate:** both conditions are required.
- The director explicitly authorizes 4C execution.
- The Studio lock owner (Main Development) grants a window, recorded in `docs/shared-context/ACTIVE_DEVELOPMENT_LOCK.md`.

**Privacy:** coordinates, the world origin value, place identifiers, internal paths, hashes and the full plan are kept local. This page summarizes them.

## Accepted input

- The MAP1-EXPORT-1.0 data from Stage 4B r1, frozen as a read-only accepted checkpoint with SHA-256 hashes.
- The accepted Stage 4A r3 Blender checkpoint.
- The coordinate-transform contract MAP1-XFORM-1.0. The world origin stays **provisional** until it is re-confirmed in Studio.

**Offline preflight (no Studio): 15 of 15 checks pass.**
- The accepted hashes match, and a fresh rebuild is byte-identical.
- Counts and preservation figures are unchanged.
- Attributes and CFrames are Roblox-compatible.
- The float32 position error at world coordinates is below 0.001 studs. Post-import verification therefore uses a 0.002-stud tolerance.
- Each of the 262 null fields has a handling rule.

## Integration plan

| # | Area | Plan |
|---|---|---|
| 1 | Source build and manifest | Re-verify the frozen export. Record the target Studio build. The export derives from an earlier Studio extraction, and the build has advanced since. Re-extract the story-marker, construction-reservation and origin data from the target build read-only, and stop on any drift |
| 2 | Place identity and origin | Record the place identity and confirm that the staging copy is an isolated local file. The origin must be one uniform offset across all 55 existing story-marker parts and must equal the contract value; on a mismatch, stop and ask the director |
| 3 | Duplicate prevention | The place already holds 55 generator-owned story-marker parts and 32 construction reservations. The import never creates a second claimant to those identities. Records go only into a **new namespace folder**, keyed by an `EvnId` attribute. The existing parts stay untouched. Any other instance carrying an exported ID is a conflict that stops the import. Main Development reports that the architecture build tool destroys and rebuilds the whole reservations folder, so the namespace is placed **beside** it, outside every generator-owned folder |
| 4 | Attribute and CFrame compatibility | Inert anchored parts with no collision, query or touch, transparent and locked. Hooks are configuration children of their markers. Positions use the world CFrame; NPC and object parts are raised by half their height because their reference point is the feet or base |
| 5 | Isolated staging import | Recommended: Main Development saves a local-file copy from its own session (no change to the live place), and the Map 1 session opens it as a separate instance. No Team Create, no publishing. The import is additive and adds no scripts |
| 6 | Snapshot and rollback | Pre-import inventory and file hash. The import runs as one undoable recording with no partial writes. Rollback options: undo, delete the single namespace folder, or restore the file copy. Rollback is rehearsed in staging before any decision about the development place |
| 7 | Idempotency | Keyed by `EvnId`, inside the namespace only. Records are created, updated or left unchanged. Unknown instances in the namespace are reported, never deleted. A second run must report zero changes |
| 8 | Validation | A read-only verifier compares all 138 instances with the expected state: positions within 0.002 studs, rotations, attribute digests and placement. Nothing changes outside the namespace. The 41 unmoved markers equal the existing parts, and the 14 corrected markers differ only by their logged corrections |
| 9 | Existing-system conflicts | Read-only scan for scripts that reference the reservation folders or identity attributes, for tools that rebuild the Chapter 1 world, and for NPC binding. Exported NPC reservations deliberately do not use the existing NPC-binding attribute |
| 10 | Null gameplay dependencies | Null values are never written as attributes; each record lists them. Consumers must treat a record that needs a null value as incomplete and fail closed, never substituting a default. No logic, prompts, spawners or loot are added |
| 11 | 4C versus GBX-05 | 4C proves faithful placement: counts, CFrames, attributes, namespace, idempotency, rollback and a staging smoke run. GBX-05 accepts runtime collision, streaming, camera, lighting, performance, traversal, encounter, NPC and camera behaviour. A 4C pass does not accept gameplay or runtime geometry |

## Compatibility checklist (summary)

17 items.
- **Pass offline (9):** hashes, determinism, attribute names and types, instance names, CFrame validity, float32 precision, inert-part specification.
- **Pending a Studio window:**
  - read-only (5): build drift, place identity, origin, ID conflicts, dependent scripts;
  - staging (3): idempotent re-run, post-import verification, outside-namespace diff and rollback rehearsal.

## Open validation requirements (preserved)

- CHEST1 climb and route accessibility with approved movement (VR-4A-05). Jump, step and slope values are still missing.
- E3 Ranger engagement from the usable off-centre area (VR-4A-06).
- E1 and E3 chase-boundary chokepoints (VR-4A-02 and VR-4A-03).
- E2 ranged combat clearance (VR-4A-01).
- World-origin alignment.
- NPC and interaction-camera clearances (VR-4A-04).
- Unresolved gameplay dependencies (GAP-01 to GAP-16).

## Outstanding dependencies

| Dependency | Owner |
|---|---|
| Authorization of 4C execution | Director |
| Integration window, staging method and lock record | Main Development / director |
| Target build (the CGA-04 Batch 1 checkpoint) and drift check | Main Development + Map 1 |
| Namespace kept outside the folder rebuilt by the architecture tool | Director / Map 1 (4C-D02) |
| World origin re-confirmation | Map 1 (read-only) → director |
| Vertical extents of encounter reservations. Only centres and radii are placed until they are decided; no heights are invented | Director / encounter design |
| Future of the existing story-marker parts, and the identity rule | Director + Main Development |
| Quest-hook format and a fail-closed quest registry | Main Development |
| Binding of the existing prototype NPCs to the Chapter 1 NPC IDs | Main Development |
| Movement baseline (jump, step, slope) | Director / Animation / Main Development |
| Encounter values, interaction distances, rewards, loot and other gaps | Director / Balance / Narrative |
| Training-target terrain edit (G4-D07; outside this import) | Director |

## Studio coordination

The Map 1 session asked Main Development, the lock owner, on 2026-12-04. Main Development replied with facts only and gave no approval on the director's behalf.

| Topic | Main Development response |
|---|---|
| Window | None now. Main Development is editing under the director-authorized CGA-04 Swordsman ability implementation, Batch 1. The earliest window is after that checkpoint is saved and stopped for director review |
| Staging | A local-file copy is its preferred isolation method. It can export one at the Batch 1 checkpoint, without changing the live place, if the director authorizes 4C staging |
| Target build | The Batch 1 checkpoint, not the earlier extraction build or the current working checkpoint. Version and fingerprint will follow |
| Conflicts | The architecture build tool destroys and rebuilds the reservations folder; it runs manually in Edit mode, never automatically. The terrain tool regenerates terrain only. No runtime script reacts to new Chapter 1 children. Quest NPC binding uses a different attribute from the exported reservations |
| Read-only inventory | Acceptable against the staging copy once 4C staging is authorized. Not against the live place while the lock is held, without the director and a lock entry |

The Map 1 session has not listed, read or opened any Studio instance.

## Decisions requested

1. **4C-D01:** staging method. Recommended: a local-file copy opened as a separate instance.
2. **4C-D02:** identity rule and location. Recommended: a new namespace keyed by `EvnId`, placed beside (not inside) the generator-rebuilt reservations folder, with the existing story-marker parts untouched.
3. **4C-D03:** encounter reservations as centres and radii only, until vertical extents are approved.
4. **4C-D04:** authorize the read-only Studio inventory on the staging copy of the Batch 1 checkpoint.
5. **4C-D05:** authorize staging execution after the read-only checks pass and the lock owner grants the window.
