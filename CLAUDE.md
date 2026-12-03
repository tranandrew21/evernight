# Evernight: instructions for every Claude session

This repository (`tranandrew21/evernight`, branch `main`) is the **single source of truth** for Evernight and its shared synchronization and version-control layer. Conversation history and local folders are not authoritative. The director's Obsidian vault (Evernight Nexus) is the primary project brain for reading and navigation. It is mirrored automatically from this repository; see [Documentation workflow](#documentation-workflow-obsidian).

## Before any implementation

1. Check GitHub access: `gh auth status`, then `gh repo view tranandrew21/evernight`.
2. Sync: `git fetch` and `git pull --ff-only` on `main` in your clone, or read files with `gh api repos/tranandrew21/evernight/contents/<path>`. Never overwrite local changes silently.
3. Read, in order (role- and section-specific retrieval is permitted; see [Selective retrieval](#selective-retrieval)):
   - this file;
   - [`docs/shared-context/DOCUMENT_INDEX.md`](docs/shared-context/DOCUMENT_INDEX.md);
   - [`docs/shared-context/CURRENT_BUILD_STATE.md`](docs/shared-context/CURRENT_BUILD_STATE.md);
   - [`docs/shared-context/ACTIVE_DEVELOPMENT_LOCK.md`](docs/shared-context/ACTIVE_DEVELOPMENT_LOCK.md);
   - [`docs/shared-context/DEVELOPMENT_STANDARDS.md`](docs/shared-context/DEVELOPMENT_STANDARDS.md).
4. Read the task's approved specifications through the index, plus the latest entries in `memory/PROJECT_CONTEXT.md`.
5. List unresolved dependencies ([`MISSING_DOCUMENTATION.md`](docs/shared-context/MISSING_DOCUMENTATION.md)) and report the ones that block your task.
6. Confirm you are authorized: a director instruction for this task, **and** the lock file names your workstream as Studio owner (for Studio work).
7. Record the commit SHA you read (`git rev-parse HEAD`) in your checkpoint report.

## Source-of-truth order

1. Recorded director decisions.
2. Canonical documents in the index.
3. Command Center app content.
4. Issue proposals.
5. Local files and hand-written Obsidian content. Synchronized vault notes are copies of items 1–4, not a separate source.

## Selective retrieval

Role-specific and section-specific retrieval is permitted and is the default. It never relaxes the ownership, authorization, security, approval or freshness requirements in this file.

- **Always read in full:** this file, [`ACTIVE_DEVELOPMENT_LOCK.md`](docs/shared-context/ACTIVE_DEVELOPMENT_LOCK.md), and every instruction or specification your assignment depends on. Read any document in full when the task requires it.
- **Read by section:** the parts of [`DOCUMENT_INDEX.md`](docs/shared-context/DOCUMENT_INDEX.md), [`CURRENT_BUILD_STATE.md`](docs/shared-context/CURRENT_BUILD_STATE.md) and [`DEVELOPMENT_STANDARDS.md`](docs/shared-context/DEVELOPMENT_STANDARDS.md) that your role and task need. Open further sections only when they become relevant.
- **Freshness:**
  - A local read-only copy of this repository may be used only while it is fresh: synchronized within the last 10 minutes, at the current `main` commit for the files you read.
  - Otherwise read from GitHub directly.
  - Freshness is not director approval. Record the commit SHA you read.
- **Never current state:** the vault's `Sources/` snapshots, hand-written vault notes, and `memory/HANDOFF.md`. Synchronized vault notes (those with an `evernight_id`) are current only when their `source_commit` matches `main`. Read GitHub or the fresh cache for implementation.
- **Not loaded by default:**
  - `index.html` in full: read single tabs such as `section#combatBible`;
  - `memory/PROJECT_CONTEXT.md` in full: read entries by heading, newest first;
  - historical reports.
- **Measured startup retrieval** (EVN-STD-AI-001, 2026-12-02): characters printed by `Get-StartupContext.ps1 -Role <Role>`, divided by 4. These are estimates, not total session usage or guaranteed savings. They include each role's registry categories and role section; the earlier v2.1 figures (Main ~3,300) had drifted to ~6,100 as the build state grew.

  | Role | Tokens |
  |---|---|
  | Main Development | ~6,700 |
  | UI Development | ~6,150 |
  | Independent Audit | ~5,650 |
  | Weapons and Armor | ~5,450 |
  | Documentation | ~4,900 |
  | Environment and Assets | ~4,100 |
  | Animation | ~4,000 |
  | VFX | ~3,650 |

- Don't repeat full infrastructure diagnostics during normal startup.

## Standards and agent protocol

- **Registry:** [`docs/shared-context/STANDARDS_REGISTRY.md`](docs/shared-context/STANDARDS_REGISTRY.md) indexes every permanent production standard by ID, with its status and **one canonical definition**.
- **Binding:** every applicable standard binds even when an assignment doesn't mention it. A prompt can narrow scope but never waive a standard; exceptions need a recorded director decision.
- **Protocol (EVN-STD-AI-001):** [`AGENT_PROTOCOL.md`](docs/shared-context/AGENT_PROTOCOL.md) covers responsibilities, delta-only assignments, retrieval, compact reports and handoffs.
- **Roles:** [`AGENT_ROLES.md`](docs/shared-context/AGENT_ROLES.md) lists which registry categories each role reads.
- **Templates:** [`ASSIGNMENT_TEMPLATES.md`](docs/shared-context/ASSIGNMENT_TEMPLATES.md).
- **Open questions:** conflicts and items awaiting director confirmation are in [`STANDARDS_RECONCILIATION.md`](docs/shared-context/STANDARDS_RECONCILIATION.md) → Director decision register. Until the director decides, follow the stricter reading and report the conflict.

## Scope and ownership

- **Roblox Studio:** only the owner in `ACTIVE_DEVELOPMENT_LOCK.md` edits the place. Others read only. Take a recovery save before edits. Never run development and an audit at the same time.
- **Blender:** owned by the asset production session. Development sessions read only. A separate Animation Blender instance is in use; its ownership awaits confirmation (decision register DEC-04). Never edit another workstream's instance or global MCP settings.
- Do only what the current authorization covers.
- Never publish the game, spend Robux, enable live products, enable live persistence, or expose credentials.

## Gameplay values

**Never invent gameplay values or mechanics.** Abilities, resources, cooldowns, damage, XP curves, consumable effects, status effects and item stats come only from:
- the [Game Design Bible](docs/game-design-bible/GAME_DESIGN_BIBLE.md);
- the [Game Balance Studio dataset](docs/game-balance-studio/evernight-balance.json), which is DRAFT, so its values are not approved.

When a value is missing, hide or stub the feature behind a documented contract and report the gap.

## Approval and evidence

- Two checkpoints: **Checkpoint 1, Development Complete**, and **Checkpoint 2, Production Ready** (see `DEVELOPMENT_STANDARDS.md`).
- UI must be responsive across the desktop resolution set. Use the existing `UI.Theme` / `UI.Components` / `UI.Motion` framework.
- Every checkpoint needs regression results (passed / total), screenshot evidence, and simulated tests labelled as such.
- No session approves its own work. Builds stay **pending** until a director decision is recorded.

## Documentation workflow (Obsidian)

Every agent follows the same workflow, so the vault stays a complete, current picture of development.

- **The flow is one way: GitHub → Obsidian.** A synchronizer on the director's PC mirrors this repository into the vault at sign-in and every five minutes. It covers issues and pull requests (with comments), the roadmap, build state, the development lock, standards, director decisions, design bibles, balance data, lore, UI and asset specifications, and an index of local validation records. Nothing flows back automatically.
- **Make every documentation change here**, through issues or a branch and pull request, never only in the vault. The vault shows the change within five minutes.
- **Never edit the managed blocks** (`<!-- evernight-sync:begin -->` … `<!-- evernight-sync:end -->`) in vault notes. Edits inside them are reported as conflicts and not saved. Personal annotations go outside the blocks.
- **Record things where the sync can find them.** [`DEVELOPMENT_STANDARDS.md`](docs/shared-context/DEVELOPMENT_STANDARDS.md#documentation-records-and-obsidian-synchronization) gives the conventions.
- **Keep confidential material out of this public repository.** That covers local reports, evidence, Studio or asset IDs and credentials. The vault indexes local records by link only.

## After a checkpoint

Update in the same change:
- `CURRENT_BUILD_STATE.md` (as pending);
- `ACTIVE_DEVELOPMENT_LOCK.md`;
- the roadmap (`api/issues.js`) and the related issues, per `memory/AGENT_RULES.md`;
- limitations and missing dependencies.

Commit on a branch and open a pull request for director review. No force-pushes; preserve history.
