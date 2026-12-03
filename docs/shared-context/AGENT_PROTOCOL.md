# EVN-STD-AI-001: Token-efficient agent protocol

Revision 1.0 (2026-12-02). **Director-mandated** by assignment EVN-STD-AI-001; this documentation is pending director review. Registry: [`STANDARDS_REGISTRY.md`](STANDARDS_REGISTRY.md) → §2.

**Principle:**
- Reduce repetition, not quality.
- Reduce context, not validation.
- Consolidate knowledge, not requirements.

Nothing here relaxes authorization, ownership, security, freshness or approval rules (`CLAUDE.md`).

## 1. Responsibilities

| Party | Owns |
|---|---|
| Director | Final decisions, scope authorization, production approvals, exceptions, release |
| ChatGPT | Design direction, concept artwork, system planning, technical specifications, production review, compact assignments, drafting patches from audit findings (AI-03) |
| Claude production agents | Implementation, asset and animation production, testing, technical execution, documentation updates. Never self-approval |
| Codex | Independent audits; never modifies the game (AI-03, QA-02) |
| GitHub | Canonical, version-controlled documentation, source, decisions, review and approval records |
| Obsidian (Evernight Nexus) | Human-readable knowledge interface. Mirrors GitHub one way (PR #85, pending); hand-written notes are never canonical |
| Command Center | Visual status: roadmap (`api/issues.js`), bugs, asset progress, approval states, design references |

## 2. Delta-only assignments

An assignment needs only:
- assignment ID, workstream, authorized scope and stage;
- standard IDs (optional; see below);
- concept or specification references;
- asset-specific requirements and new director decisions;
- deliverables and the stop condition.

Templates: [`ASSIGNMENT_TEMPLATES.md`](ASSIGNMENT_TEMPLATES.md).

**Every applicable standard binds even when the prompt omits it.** The agent retrieves:
- its role's categories from the registry ([`AGENT_ROLES.md`](AGENT_ROLES.md));
- every standard the assignment names;
- every standard its deliverable type touches.

A prompt can narrow scope, but it cannot waive a standard. Exceptions need a recorded director decision.

## 3. Selective retrieval

1. **Mandatory, always:** `CLAUDE.md` and `ACTIVE_DEVELOPMENT_LOCK.md` in full, plus the role startup (`AgentContext\Get-StartupContext.ps1 -Role <Role>`).
2. **Verify:**
   - authorization: a director instruction for this task;
   - ownership: the lock, for Studio; the Blender owner, for Blender;
   - current state: the build state's named sections;
   - the commit SHA, recorded.
3. **Retrieve only what applies:**
   - the role's registry categories;
   - the canonical sections of the named and touched standards;
   - the assignment's specifications;
   - the blocking dependencies (`MISSING_DOCUMENTATION.md`).
4. **Never by default:**
   - the whole repository, cache or vault;
   - all of `index.html` (use `-Section`);
   - all of `PROJECT_CONTEXT.md` (use `-Heading`);
   - historical reports, unrelated standards, or documents unchanged since the last read in this session.
5. **Reuse within a session** only while freshness holds: the same `main` commit, and the cache ≤ 10 min old for cache reads.
6. **Read a whole document** whenever partial retrieval would drop required context.

## 4. Efficient execution

- Batch related operations; avoid redundant tool calls and repeated diagnostics.
- Reuse existing validation scripts, QA checklists and evidence that hasn't changed.
- Use prompt caching where supported; keep recovery checkpoints.
- **Never skip required validation to save tokens.**

## 5. Compact checkpoint report

Use this order, one or two lines each:
1. What changed.
2. What passed (passed / total; real vs simulated).
3. What failed.
4. Outstanding defects.
5. Director decisions needed.
6. Evidence locations.
7. Next authorized action.

Full technical evidence goes in the checkpoint report and PR. It isn't repeated in chat unless requested.

## 6. Session handoff format

A handoff helps orient the next session. It **never replaces** current canonical state, which the next session re-reads at startup.

```
HANDOFF <workstream> · <assignment ID> · <date>
Stage:        <authorized stage / checkpoint>
Verified at:  main <sha7>; build <BuildId rN / vNNN / fingerprint> (or source revision)
Done:         <completed items, IDs>
Remaining:    <items>
Open defects: <issue #s / defect IDs, severity>
Dependencies: <blocking items>
Protected:    <locked files, manifests, owned instances>
Standards:    <registry IDs in play>
Next action:  <next authorized action>
Stop:         <stop condition>
```
