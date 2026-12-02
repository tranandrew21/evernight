# Evernight: instructions for every Claude session

This repository (`tranandrew21/evernight`, branch `main`) is the **single source of truth** for Evernight. Conversation history, local folders and the Obsidian Command Center are not authoritative. Obsidian is optional and never required.

## Before any implementation

1. Check GitHub access: `gh auth status`, then `gh repo view tranandrew21/evernight`.
2. Sync: `git fetch` and `git pull --ff-only` on `main` in your clone, or read files with `gh api repos/tranandrew21/evernight/contents/<path>`. Never overwrite local changes silently.
3. Read, in order:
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
