# Evernight: instructions for every Claude session

This repository (`tranandrew21/evernight`, branch `main`) is the **single source of truth** for Evernight. Conversation history, local folders and the Obsidian Command Center are not authoritative. Obsidian is optional and never required.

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
5. Local or Obsidian mirrors.

## Selective retrieval

Role-specific and section-specific retrieval is permitted and is the default. It never relaxes the ownership, authorization, security, approval or freshness requirements in this file.

- **Always read in full:** this file, [`ACTIVE_DEVELOPMENT_LOCK.md`](docs/shared-context/ACTIVE_DEVELOPMENT_LOCK.md), and every instruction or specification your assignment depends on. Read any document in full when the task requires it.
- **Read by section:** the parts of [`DOCUMENT_INDEX.md`](docs/shared-context/DOCUMENT_INDEX.md), [`CURRENT_BUILD_STATE.md`](docs/shared-context/CURRENT_BUILD_STATE.md) and [`DEVELOPMENT_STANDARDS.md`](docs/shared-context/DEVELOPMENT_STANDARDS.md) that your role and task need. Open further sections only when they become relevant.
- **Freshness:**
  - A local read-only copy of this repository may be used only while it is fresh: synchronized within the last 10 minutes, at the current `main` commit for the files you read.
  - Otherwise read from GitHub directly.
  - Freshness is not director approval. Record the commit SHA you read.
- **Never current state:** Obsidian or vault copies (including `Sources/` snapshots) and `memory/HANDOFF.md`.
- **Not loaded by default:**
  - `index.html` in full: read single tabs such as `section#combatBible`;
  - `memory/PROJECT_CONTEXT.md` in full: read entries by heading, newest first;
  - historical reports.
- **Measured startup retrieval** (2026-12-02): documentation tokens read at normal role startup. These are estimates, not total session usage or guaranteed savings.

  | Role | Tokens |
  |---|---|
  | Main Development | ~3,300 |
  | UI Development | ~3,400 |
  | Independent Audit | ~3,100 |
  | Asset Production | ~2,600 |
  | Animation Production | ~2,300 |

- Don't repeat full infrastructure diagnostics during normal startup.

## Scope and ownership

- **Roblox Studio:** only the owner in `ACTIVE_DEVELOPMENT_LOCK.md` edits the place. Others read only. Take a recovery save before edits. Never run development and an audit at the same time.
- **Blender:** owned by the asset production session. Development sessions read only.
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

## After a checkpoint

Update in the same change:
- `CURRENT_BUILD_STATE.md` (as pending);
- `ACTIVE_DEVELOPMENT_LOCK.md`;
- the roadmap (`api/issues.js`) and the related issues, per `memory/AGENT_RULES.md`;
- limitations and missing dependencies.

Commit on a branch and open a pull request for director review. No force-pushes; preserve history.
