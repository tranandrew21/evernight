# EVN-RIG-FID-001: Reference rig fidelity

| Field | Value |
|---|---|
| Revision | 1.0 (2026-12-03) |
| Status | **Director-approved permanent standard** (EVN-RIG-R15 head geometry correction, 2026-12-03) |
| Applies to | Weapons and Armor, Animation, Environment and Assets, Independent QA, Development (reference rigs only) |
| Depends on | CHR-01 (R15 character standard), EVN-EQP-STD-001, EVN-EQP-STD-002 |
| Registry | [`docs/shared-context/STANDARDS_REGISTRY.md`](../docs/shared-context/STANDARDS_REGISTRY.md) → EVN-RIG-FID-001 |

## Rule

Visual reference meshes used for production (fitting, concept comparison, review renders, QA) must match the **actual gameplay geometry**, not simplified collision proxies or placeholder primitives.

- **Source the real meshes.** Retrieve the gameplay part meshes (MeshId / MeshSize / Size) and reproduce them at the gameplay scale. Record each mesh's asset ID, format and hash.
- **Change visuals only.** Keep the authoritative dimensions, joint positions, attachment transforms and hierarchy. Fidelity corrections replace visual meshes only.
- **Keep collision separate.** Collision or limit boxes may stay as separate, clearly named technical volumes. They are never the visual reference.
- **Revisions.** A corrected rig is a new revision (r2, r3…). The previous revision is kept as a recovery checkpoint, and the new one becomes authoritative only after Director approval.
- **Impact assessment.** When a reference mesh changes, list the equipment and animation fits it affects: new intersections, new visible gaps, and freed space. Existing approved assets are not reopened automatically; findings become future revision items.

## Known application

- EVN-RIG-R15-r2 replaces the r1 cubic head with the gameplay rounded head (MeshPart, asset 123480233606534). Everything else is identical to r1. **Director-approved 2026-12-03:** r2 is the authoritative reference rig; r1 is kept as the recovery checkpoint.
