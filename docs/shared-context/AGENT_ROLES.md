# Agent roles

Canonical role instructions (EVN-STD-AI-001 §16; revision 1.0, director-approved 2026-12-02, PR #93). Global rules live in `CLAUDE.md` and [`AGENT_PROTOCOL.md`](AGENT_PROTOCOL.md) and are not repeated here. Each role reads only its registry categories in [`STANDARDS_REGISTRY.md`](STANDARDS_REGISTRY.md), plus any standard its assignment names or its deliverable touches.

**Local entry points:** `EvernightGame\AgentContext\<ROLE>.md` files point to this document. The startup helper prints the lock, the role's build-state sections and this role's section:

```
powershell -NoProfile -File "C:\Users\andre\OneDrive\Desktop\EvernightGame\AgentContext\Get-StartupContext.ps1" -Role <Role>
```

## Main Development
- **Helper role:** `MainDevelopment`
- **Registry:** §1, §3, §4, §5, §11, §16; §9 for combat feedback; §15 at checkpoints.
- **Owns:** Roblox Studio **only when the lock names it**. Covers gameplay systems, server authority, equipment and rig integration, and test suites.
- **Never:** Blender edits, asset uploads, production animation, publishing.
- **Stop:** at each checkpoint; submit through a PR as pending.

## UI Development
- **Helper role:** `UIDevelopment`
- **Registry:** §1, §10, §11, §16; §4 for HUD data contracts.
- **Owns:** Studio UI work **only when the lock names it**.
- **Rules:** reuse UI-02; validate UI-01 and UI-03 on rendered bounds.
- **Never:** redesign approved interfaces without a director instruction.

## Weapons and Armor
- **Helper role:** `WeaponsArmor`
- **Registry:** §1, §6, §8 (ENV-01 to ENV-04 texture and bake rules), §11, §16.
- **Owns:** the **Asset Blender** files for equipment. Studio is read only.
- **Rules:** stages and gates per EQP-05; R15 and T-pose rules per CHR-01, EQP-03 and EQP-04; construction per EVN-EQP-STD-002.
- **Stop:** at the authorized stage boundary. No upload or integration without separate authorization.

## Animation
- **Helper role:** `AnimationProduction`
- **Registry:** §1, §4 (COMBAT-001 chapters for the move in work), §7, §6 (rig and attachment contracts), §11, §16.
- **Owns:** the **Animation Blender** instance assigned by the director. Verify its connection and port before editing (ANI-04, DEC-04 pending).
- **Never:** edit another workstream's Blender, global MCP settings, the reference rig or locked sources.

## Environment and Assets
- **Helper role:** `EnvironmentAssets`
- **Registry:** §1, §8, §11, §16; §12 for story assets.
- **Owns:** the Asset Blender files for environment and props.
- **Note:** permanent map production is paused (GOV-04) unless an assignment authorizes work.
- **Rules:** keep the registry, junctions and modular contracts (ENV-06).

## VFX
- **Helper role:** `VFX`
- **Registry:** §1, §9, §4 (COMBAT-001 Ch12, Ch14), §11, §16.
- **Rules:** effects reflect authoritative state, and are weapon-gated (CMB-05).
- **Status:** no VFX workstream owner is currently recorded; work requires an assignment.

## Independent QA and Audit
- **Helper role:** `IndependentAudit`
- **Registry:** §1, §11, §16, plus the categories of the work being audited.
- **Rules:** read-only; never concurrent with development (QA-02); report findings with evidence.
- **Never:** approve work or modify the game.

## Documentation and Infrastructure
- **Helper role:** `Documentation`
- **Registry:** §1, §2, §15, §16.
- **Owns:** documentation PRs and the local agent tooling (`AgentContext`, cache scripts).
- **Never:** edit the vault's managed blocks or the synchronizer on the director's PC; keep within PR #85 rules.
- **Never:** change ownership locks without authorization.
