# Standards reconciliation (EVN-STD-AI-001)

Revision 1.0, 2026-12-02. **Director-approved 2026-12-02 (PR #93).** The DEC items in §J remain open until the director decides each one.
- **Reconciled at:** `main` `3b1fe792e138ddef1833939abbb164f8077946ef`.
- **Open PRs read:** #70, #75, #77, #78, #79, #82, #85, #87, #90, #91.
- **Local sources read:** the OneDrive project folder (headings and status lines only), the vault structure and sync log, and the Command Center tabs.
- **Registry:** [`STANDARDS_REGISTRY.md`](STANDARDS_REGISTRY.md).

This file holds deliverables B and F to J. Deliverables A, C, D and E are separate documents (see §I).

## B. Reconciliation matrix

### B.1 Outcome summary

| Outcome | Items |
|---|---|
| **Preserved** (unchanged, now indexed) | GOV-01 to GOV-04, APS-1.0, AI-02, AI-03, AI-05, DEV-01 to DEV-05, COMBAT-001, GDB, CMB-01 to CMB-06, CHR-01, CHAR-01, BAL-01, BAL-02, EVN-EQP-STD-001, EVN-ICON-r1, EQP-05, EQP-06, ANI-01, ENV-07, ENV-08, COM-D10-B, UI-01 to UI-05, QA-01 to QA-05, LORE-01 to LORE-03, MON-01, MON-02, DSC-01, DOC-01, DOC-02, SEC-01 to SEC-05 |
| **Missing approved standard added** | **EVN-EQP-STD-002** (director-mandated by this assignment, §6.3), new file `design/EVN-EQP-STD-002.md` |
| **Missing on `main` but recorded elsewhere** (indexed, not duplicated) | EQP-03 (T-pose modelling) and EQP-04 (10-rule armour production standard): director decisions recorded in **open PR #75** · AI-06 and DOC-04 (Obsidian workflow): **open PR #85** · ANI-03: animation PRs |
| **Approved but local-only** (indexed by name and status; text stays local) | EVN-EQP-PROD; ENV-01 artistic texturing; ENV-02 bake isolation; ENV-03 isolated visual inspection; ENV-04 shared-atlas baking; ENV-06 VB001 modular contract |
| **Incomplete or corrected** | `CLAUDE.md` startup token table (stale: Main documented ~3,300, measured ~6,100); `CURRENT_BUILD_STATE.md` literal `\n\n` that hid the "Current development phase" heading from every role startup |
| **Duplicates consolidated** | CGA-03 CP1 build-state entry duplicated its `PROJECT_CONTEXT` entry: condensed to a pointer, follow-ups kept. Standards that were restated across `CLAUDE.md`, `DEVELOPMENT_STANDARDS.md` and the APS now have one registry ID each, pointing to one canonical section. No canonical text was deleted |
| **Duplicates found, not resolved** | Two divergent copies of `EVERNIGHT_ASSET_STANDARDS.md` (local; DEC-06) |
| **Conflicts found** | DEC-01 (checkpoint naming), DEC-02 (Obsidian authority wording), DEC-04 (Blender ownership), DEC-07 (agent responsibilities), DEC-15 (deformable fabric), DEC-16 (off-hand attachment name) |
| **Superseded** (kept as history) | PR #70 Combat Bible Rev 2.0 five-class assumptions (by Rev 2.1); default-outfit-only clothing proposals (by the CHAR-01 binding clarification); EVN-EQP-STD-001's 5.18–5.20-stud proxy (by EVN-RIG-R15-r1); ARM-002 Rev 1.0 (by Rev 2.0); UI-I Visual Revision 1.0 where it differs from 1.2; earlier "finish Lumen's Rest first" sequencing (by the gameplay-first pivot) |
| **Asset-specific decisions kept separate** | ARM-001 movement envelope accepted for Blender completion only (not clipping-free); ARM-002 B-02 / B-03 / B-11 director holds and the accepted concealed pauldron–helmet compromise; WPN-001 4.98 studs; WPN-002 D-19 to D-22, D-14; R3 D-01 to D-17 world decisions; UI-I HUD layout values. **None of these authorizes repeating a defect in future assets** |
| **Temporary exceptions and deferrals** (not standards) | CGA-03 two-client validation deferred until CGA-10; #86 residual (C2-07b); MMB polish; System Menu QoL #36; BUG-UI-002; #83 minimap direction; Audit 007 and 008 findings deferred |
| **Pending director confirmation** | DEC-03, DEC-05, DEC-08 to DEC-14, DEC-17 |

### B.2 Assignment checklist reconciliation (§5 to §14)

| Checklist item | Classification | Registry |
|---|---|---|
| §5 APS v1.0 (functional-first, batching, combined stages, delegation, L1/L2/L3, deferral, escalation, audits, ownership, recovery, gates) | Approved permanent: all present in APS v1.0 | APS-1.0, QA-05 |
| §6.1 Concept artwork protocol | Partly approved (rule 10 of EQP-04, pending merge); the rest needs confirmation | EQP-07, DEC-09 |
| §6.2 Authoritative R15 modelling protocol | Approved: CHR-01; EQP-03 and EQP-04 (pending merge); "stop if the rig is unavailable" from EVN-EQP-STD-001 Reference | CHR-01, EQP-03, EQP-04 |
| §6.3 EVN-EQP-STD-002 | **Approved permanent** (director-mandated here) | EVN-EQP-STD-002 |
| §6.4 Construction and articulation | Approved: STD-001 (no joint bridging, zero-clearance faces), EQP-04 (no inner-thigh geometry, no limb separation), STD-002 (no inflation or sinking) | EVN-EQP-STD-001, EQP-04, STD-002 |
| §6.5 Prohibited features | Approved: capes, tabards, hanging fabric, physics accessories (EQP-04, pending merge). Loincloths, chains and secondary motion fall under "hanging fabric / physics accessories". Simulated cloth conflicts with STD-001's "future deformable fabric" | EQP-04, DEC-15 |
| §6.6 Visual progression | Rarity approved; universal restraint and tier progression need confirmation | CMB-06, EQP-09, DEC-11 |
| §6.7 Weapon production | Approved: STD-001 weapons (Grip / Trail points, no auto-scaling, revalidation). The rest needs confirmation | EVN-EQP-STD-001, EQP-08, DEC-10 |
| §6.8 Materials and textures | Approved: STD-001 texturing plus local ENV-01, ENV-02, ENV-04 and EVN-EQP-PROD §2. Asset budgets stay asset-specific (no universal numbers set) | ENV-01, ENV-02, ENV-04, EVN-EQP-PROD |
| §6.9 Production stages | Approved | EQP-05 |
| §6.10 Equipment QA | Approved: gates and approval language (local EVN-EQP-PROD §3), ENV-03. Defect taxonomy and "no auto-waive" need confirmation | EQP-10, DEC-12 |
| §7 Animation | Approved: gates (ANI-01), no invented timing (CMB-01). Wording and root-motion rules need confirmation. Blender split conflicts | ANI-01 to ANI-04, DEC-04, DEC-13 |
| §8 Combat | Approved: reference COMBAT-001 and GDB in full; never summarize | COMBAT-001, GDB, CMB-01 to CMB-06 |
| §9 VFX-D01 Option C | Director statement 2026-12-03: VFX-D01…D09 approved as Option C. Directions recovered; D02…D09 wording missing (`VFX_DECISION_REGISTER.md`, PR #121) | VFX-D01-C, DEC-03 |
| §10 Environment | Approved, local-only kits and standards | ENV-01 to ENV-08, DEC-05 |
| §11 UI | Approved | UI-01 to UI-05 |
| §12 QA and audit | Approved | QA-01 to QA-05 |
| §13 Lore, monetization, Discord | Approved directions; specific product and bot rules need confirmation | LORE-01 to LORE-03, MON-01 to MON-03, DSC-01, DSC-02, DEC-14 |
| §14 Security and ownership | Approved | SEC-01 to SEC-05, DEV-03 |
| §15 EVN-STD-AI-001 | Director-mandated, documented | `AGENT_PROTOCOL.md` |

### B.3 Inaccessible or unread sources

- **Historical ChatGPT conversations:** not accessible to this session. Any decision made only there is not recovered.
- **Earlier Claude sessions:** transcripts were not reviewed; only their recorded outputs (GitHub, local reports) were.
- **Command Center browser drafts** (`localStorage`: balance, monetization): not reachable.
- **Hand-written vault notes:** not authoritative; not mined for decisions.
- **Local reports:** the full text of local Asset Team and Development reports was not read (headings and status lines only).
- **Not claimed:** that every historical standard has been recovered.

## F. Synchronization report

| Layer | Role | State (verified 2026-12-02) |
|---|---|---|
| GitHub `main` | Canonical records | Registry and protocol documents under `docs/shared-context/` and `design/`, director-approved and merged by PR #93 |
| Obsidian (Evernight Nexus) | Readable knowledge interface | A **one-way GitHub → vault synchronizer runs on the director's PC** at sign-in and every 5 minutes (`Tools/Sync`, `sync-map.json`). Its last run rendered `main` `3b1fe79` with 0 conflicts (vault Sync log) |
| Command Center (`index.html`, `api/issues.js`) | Visual status | Roadmap, bugs, approvals and design tabs are served from this repository. No registry tab exists |

**Automatic vs manual:**

| Operation | Mode |
|---|---|
| New docs in `docs/shared-context/*.md` and `design/*.md` → vault | **Automatic** after merge; both paths are already in `sync-map.json`. This is why the new files live there and not in a new folder |
| Decisions (`PROJECT_CONTEXT` headings), issues, PRs, roadmap → vault | Automatic (existing mapping) |
| Command Center roadmap → GitHub issues | **Manual**, per interaction (GOV-03) |
| Local-only standards → GitHub or vault | **Manual and blocked** on DEC-05; the vault indexes local records by link only |
| A Command Center "Standards" view | Not implemented (would be a Command Center change; not in scope). Recommended follow-up |

Nothing was written to the vault, the synchronizer or its map. Large binaries stay where they are.

## G. Token optimization report

All figures are **characters ÷ 4**. Startup figures are **measured** from the startup helper's actual output. Prompt and scenario figures are **estimates**. A shorter prompt does not mean lower total consumption, because reading the referenced documentation still costs context.

### G.1 Global and role startup (measured)

| Role | Before | After | Change |
|---|---|---|---|
| Main Development | ~6,080 | ~6,690 | +610* |
| UI Development | ~6,230 | ~6,150 | −80 |
| Independent Audit | ~5,830 | ~5,640 | −190 |
| Asset Production → Weapons and Armor | ~3,300 | ~5,430 | +2,130 |
| Environment and Assets (new) | (Asset Production ~3,300) | ~4,110 | +810 |
| Animation | ~3,080 | ~3,960 | +880* |
| VFX (new) | — | ~3,640 | new |
| Documentation (new) | — | ~4,880 | new |

\* Includes the "Current development phase" section, which the broken heading had been hiding (so the "before" figure under-read what the role should get).

**What changed:**
- **Added:** each role's registry categories and role section; the `CLAUDE.md` standards paragraph (~300 tokens, every role).
- **Saved:** ~760 tokens for Main, UI and Audit from the condensed CP1 entry.
- **Measurement method:** "after" was measured by running a copy of the helper against this branch.

### G.2 Assignment, handoff and repeated retrieval (estimates)

| Item | Before | After |
|---|---|---|
| Typical director assignment | 2,000–7,000 tokens. The CGA-03 CP2 directive was ~2,200; this directive is ~6,500, much of it restating standards | ~80–250 tokens of template fields plus the asset-specific requirements |
| Session handoff | Ad hoc, often a full report re-read (1,000+) | ~150–250 tokens (`AGENT_PROTOCOL.md` §6), then a normal startup |
| Standards retrieval per equipment assignment | Scattered: STD-001 ~1,460, local EVN-EQP-PROD ~2,060, library standards ~6,100, plus PR text | The same canonical sources are still read when the work needs them; the registry (in startup) tells the agent which ones. **No saving claimed on canonical reads** |
| Repeated reads within a session | Unrestricted | Reuse while the commit and freshness hold (`AGENT_PROTOCOL.md` §3.5) |

**Net:**
- Startup adds ~0 to 2,100 tokens per session.
- Each assignment prompt shrinks by an estimated ~2,000 to 6,000 tokens, and the director no longer has to retype standards.
- The registry's main value is **completeness**: omitted standards are still retrieved. Treat any saving as an estimate, not a guarantee.

## H. Validation scenarios (documentation only; no production run)

"Startup" is the measured G.1 figure; on-demand reads are estimated from measured section sizes.

| # | Scenario | Retrieved automatically | Authorization and ownership | Stage, QA, docs, stop | Est. retrieval |
|---|---|---|---|---|---|
| 1 | New armour set (Stage A) | Registry §6, §8 → STD-001, STD-002, EQP-03 and EQP-04 (PR #75), EQP-05, CHR-01, ENV-01 to ENV-04, EQP-10 | Director assignment; Asset Blender owner; Studio read only | Stage A preflight. QA: concept fidelity plan, R15 checks. Docs: PR as pending. Stop: before Stage B | 5,430 + ~1,460 + ~690 + ~2,060 (EVN-EQP-PROD, local) ≈ 9,600 (+ library standards ≈ 6,100 when texturing) |
| 2 | New weapon (Stage B) | STD-001 weapons, EQP-05, EQP-08 (pending), ENV texture rules | Same | Stage B geometry; grip and attachment validation; stop before Stage C | ≈ 7,000–9,000 |
| 3 | Combined armour and weapon (A+B) | 1 + 2, plus the combined compatibility test (EQP-05) | Same; one collection | Combined geometry and compatibility review; stop before Stage C | ≈ 10,000–16,000 |
| 4 | Animation revision | §7 → ANI-01 to ANI-04; COMBAT-001 chapters for the move; rig and attachment contracts | Director gate; **Animation Blender ownership unconfirmed (DEC-04): stop and ask** | Gate G or H; equipped and unequipped clip and armour checks; stop at the revision checkpoint | 3,960 + ~1,500 (Bible chapters of ~5,440 total) + PR record ≈ 6,000 |
| 5 | Environment asset | §8 → ENV-01 to ENV-08, APS-1.0, GOV-04 (map pause) | Director assignment required (map production paused) | L1/L2 per APS; modular and junction checks; stop at the level reached | 4,110 + local standards ≈ 8,000–10,000 |
| 6 | Gameplay implementation | §3, §4 → DEV-01 to DEV-05, CMB-01 to CMB-06, COMBAT-001 chapters, QA-01 to QA-05 | Lock must name Main Development; recovery save | Checkpoint 1; regression passed / total; build identity; DOC-01; stop at the checkpoint | 6,690 + ~2,000–5,400 (Bible) ≈ 9,000–12,000 |
| 7 | UI bug correction | §10 → UI-01 to UI-05, QA-01; issue text as evidence (AI-05) | Lock must name UI Development | Root cause, before / after, rendered-bounds audit, regression; stop at the PR | 6,150 + ~520 (spacing amendment) ≈ 6,700 |
| 8 | Independent audit | §11 plus the audited categories | Never concurrent with development (QA-02); read only | Findings with evidence; no approval; stop at the report | 5,640 + audited sections |
| 9 | Session restart | `AGENT_PROTOCOL.md` §6 handoff, then a normal startup and re-verification of the SHA, lock and build | Handoff never replaces canonical state | Resume at "Next action"; stop as stated | ~200 + role startup |
| 10 | Approval with deferred defects | GOV-02, GOV-03; template "Director approval" | Director only | Record approval and deferrals in `PROJECT_CONTEXT`, build state, roadmap and issues (kept open); **deferred defects never become precedent** (B.1) | ~300 + records touched |

**Result:** in every scenario the mandatory standards come from the role's registry categories and the deliverable's touched standards, not from the prompt. A two-line assignment (as in the `ASSIGNMENT_TEMPLATES.md` example) loses no requirement.

**Blocking gaps found:**
- **Scenario 4:** blocks on DEC-04 (Blender ownership).
- **Scenarios 1 to 3:** depend on PR #75's merge for EQP-03 and EQP-04 to be canonical on `main`. Until then the PR record governs, and the stricter reading applies.

## I. Migration report

| Action | Item |
|---|---|
| Created | `docs/shared-context/STANDARDS_REGISTRY.md` (A) |
| Created | `docs/shared-context/STANDARDS_RECONCILIATION.md` (B, F, G, H, I, J) |
| Created | `docs/shared-context/AGENT_PROTOCOL.md` (EVN-STD-AI-001, including E, the handoff format) |
| Created | `docs/shared-context/AGENT_ROLES.md` (C) |
| Created | `docs/shared-context/ASSIGNMENT_TEMPLATES.md` (D) |
| Created | `design/EVN-EQP-STD-002.md` |
| Modified | `CLAUDE.md`: standards and protocol section; Blender note (DEC-04); measured startup table |
| Modified | `docs/shared-context/DOCUMENT_INDEX.md`: rows for the new documents and EVN-EQP-STD-002 |
| Modified | `docs/shared-context/DEVELOPMENT_STANDARDS.md`: registry pointer (remains canonical for its standards) |
| Modified | `docs/shared-context/MISSING_DOCUMENTATION.md`: local-only library standards and duplicate asset standards listed |
| Modified | `docs/shared-context/CURRENT_BUILD_STATE.md`: literal `\n\n` fixed; superseded CP1 entry condensed to a pointer (follow-ups kept) |
| Modified | `memory/PROJECT_CONTEXT.md`: submission entry |
| Modified (local, not in Git) | `AgentContext\Get-StartupContext.ps1`: 4 new roles plus the legacy alias; role and registry sections; tolerant of the new docs being absent before merge; PS 5.1 native-stderr fix |
| Modified (local, not in Git) | `AgentContext\README.md` and the role files: point to `AGENT_ROLES.md`. Backup: `%LOCALAPPDATA%\Evernight\Backups\EVN-STD-AI-001_20261202_231523` |
| Not changed | Vault and synchronizer; Command Center code; open PRs #75 and #85; all asset, Studio and Blender files; the lock |
| Archived or deleted | None (no historical record removed) |

## J. Director decision register

| ID | Question | Sources in conflict or missing | Recommendation |
|---|---|---|---|
| DEC-01 | What does "Checkpoint 2" mean? | `CLAUDE.md`, `DEVELOPMENT_STANDARDS.md` and the UI-I spec say **Checkpoint 2 = Production Ready** (multiplayer, devices, release). CGA-03 used **Checkpoint 2 = L2 Visually Complete** (APS levels) | Define CP1 = L1 + L2 delivered for review and CP2 = Production Ready, or record per-workstream naming. Until then, cite the level (L1 / L2 / L3) with every checkpoint |
| DEC-02 | Obsidian's authority wording | Merged `CLAUDE.md`: "Obsidian optional, never required, not authoritative". PR #85 and this assignment: Obsidian is the **primary readable interface**, mirrored one way from GitHub | Merge PR #85 (GitHub stays canonical; synchronized notes are copies). The registry already follows this |
| DEC-03 | VFX-D01 Option C, "Progressive Cinematic Fantasy" | **Partly resolved 2026-12-03:** director states VFX-D01…D09 were approved as Option C; directions recovered from the EVN-STD-AI-001 assignment (`design/creative-production/VFX_DECISION_REGISTER.md`, PR #121) | Provide the original wording of VFX-D02…D09 (CPI-B13) and confirm the recovered directions |
| DEC-04 | Animation Blender ownership | `CLAUDE.md` and the local Animation role: Blender belongs to Asset Production. The animation PRs use a separate Animation Blender (port 9876); this assignment mandates separate ownership | Record the Animation Blender instance (owner, port) in the lock or `CLAUDE.md` |
| DEC-05 | Local-only approved standards | EVN-EQP-PROD, EVN-EQP-ATT-r2, ENV-01 to ENV-04 and ENV-06 are approved but not in the public repository | Choose: migrate curated text (no IDs or evidence), keep local and indexed, or make the repository private and migrate |
| DEC-06 | Duplicate technical asset standards | Two divergent `EVERNIGHT_ASSET_STANDARDS.md` copies (12,792 B and 11,064 B) | Name the canonical copy; archive the other |
| DEC-07 | Agent responsibilities | AGENT_RULES: ChatGPT reviews and drafts, Codex audits. AI-001 §15.1: ChatGPT also does design, concepts and specs; Codex is not mentioned | Confirm the merged list in `AGENT_PROTOCOL.md` §1 (Codex audit role preserved) |
| DEC-08 | Build identity as a formal standard | Practised in every checkpoint, never written as a rule | Approve DEV-04 as written |
| DEC-09 | Armour concept-art protocol | Only "no weapon-fit art in armour concept sheets" is recorded | Approve EQP-07 (§6.1 list) or amend |
| DEC-10 | Weapon production additions | No transform reuse, no orientation hacks, geometry never changes reach or hitboxes, off-hand and dual-wield grips | Approve EQP-08 or amend |
| DEC-11 | Universal equipment visual progression | Restraint recorded only for ARM-002 | Approve EQP-09 or amend |
| DEC-12 | Equipment QA taxonomy and "no auto-waive" | New wording; ARM-001's accepted movement envelope is asset-specific | Approve EQP-10 additions or amend |
| DEC-13 | Animation standard wording and root motion | §7 list; no approved root-motion requirements located | Confirm ANI-02 wording; point to the root-motion source or mark it open |
| DEC-14 | Monetization product rules and Discord system standards | Command Center shows drafts and implemented features; approval per item unclear | Confirm which items in MON-03 and DSC-02 are standards |
| DEC-15 | Deformable or simulated fabric | EVN-EQP-STD-001 rev 1.1 mentions "future deformable fabric" (proposed). EQP-04 and this assignment prohibit physics cloth | Confirm the prohibition; mark the STD-001 line superseded on the next revision |
| DEC-16 | Off-hand attachment name | `GripOffhand` (WPN-001 export) vs `OffhandGrip` (PR #77) | Choose one; Development and Animation align |
| DEC-17 | Merge PR #75 armour records | EQP-03 and EQP-04 are director decisions not yet on `main` | Review and merge #75 so the armour standard is canonical |
