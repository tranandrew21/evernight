# Assignment templates

Compact director assignment formats (EVN-STD-AI-001 §17; revision 1.0, director-approved 2026-12-02, PR #93).

**How these work:**
- Fill in only the bracketed fields.
- Every applicable standard in [`STANDARDS_REGISTRY.md`](STANDARDS_REGISTRY.md) binds automatically. The agent retrieves it ([`AGENT_PROTOCOL.md`](AGENT_PROTOCOL.md) §2).
- List a standard ID only to draw attention to it, or when a recorded exception applies.

**Common fields:**

```
Assignment: <ID>            Workstream: <role>          Authorization: <director, date / stage>
Scope: <what is authorized> References: <concepts, specs, decisions>
Specific: <asset / feature requirements, new decisions>   Deliverables: <list>   Stop: <condition>
```

| Template | Additional fields | Standards retrieved automatically |
|---|---|---|
| **Armor production** | Set ID, stage (A / B / C / D, or combined), slots, budget if not in spec | EQP-03, EQP-04, EVN-EQP-STD-001, EVN-EQP-STD-002, EQP-05, ENV-01 to ENV-04, EQP-10, CHR-01 |
| **Weapon production** | Weapon ID, stage, hand(s) and mount | EVN-EQP-STD-001 (weapons), EQP-05, EQP-08, ENV-01 to ENV-04 |
| **Combined collection** | `ARM-<n> + WPN-<n>`, simultaneous or sequential | Both rows above, plus the combined compatibility test (EQP-05) |
| **Animation** | Move ID, gate (G / H), clip list, armoured or unarmoured | COMBAT-001 (relevant chapters), ANI-01, ANI-02, ANI-04, CHR-01, EQP rig and attachment contracts |
| **Environment asset** | Asset / family ID, level (L1 / L2 / L3), kit | ENV-01 to ENV-08, APS-1.0, GOV-04 |
| **VFX** | Effect ID, trigger state | COM-D10-B, CMB-05, VFX-02 |
| **Gameplay implementation** | Batch ID, checkpoint (1 / 2), baseline build | DEV-01 to DEV-05, CMB-01 to CMB-06, COMBAT-001, QA-01 to QA-05, DOC-01 |
| **UI implementation** | Spec section, checkpoint | UI-01 to UI-05, DEV-01, QA-01 |
| **Bug correction** | Issue #, reproduction, expected behaviour | The feature's standards, plus QA-01 and QA-03 (root cause, before / after, regression test) |
| **Revision / polish** | Asset or build revision, defect list | The original stage's standards; never edit approved sources without authorization |
| **Independent audit** | Build / asset ID, scope, evidence required | QA-02 to QA-05, the audited work's categories; read-only |
| **Documentation update** | Records to change | DOC-01 to DOC-04, GOV-03 |
| **Director approval** | Decision: approve / conditional / reject; deferred defects; next authorization | GOV-02, GOV-03 (records updated by Documentation or the implementer) |
| **Session handoff** | — | [`AGENT_PROTOCOL.md`](AGENT_PROTOCOL.md) §6 format |

**Example:**

```
Assignment: ARM-203 + WPN-203     Workstream: Weapons and Armor     Authorization: Combined Stage A+B
Scope: simultaneous collection production   References: attached approved concepts
Specific: approved asset specifications     Deliverables: combined geometry + compatibility review
Stop: before Stage C
```
