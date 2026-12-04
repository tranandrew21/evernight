# EVN-EQP-STD-002: Seamless armour construction and attachment standard

| Field | Value |
|---|---|
| Revision | 1.2 (2026-12-03): adds §Unified Armor Shell Construction (Director, ARM-203 Stage B breastplate reconstruction). 1.1 (2026-12-02): adds §360° equipment design continuity. Both pending review in PR #94 |
| Status | **Director-approved permanent standard** (EVN-STD-AI-001 §6.3; PR #93, 2026-12-02) |
| Applies to | Weapons and Armor (concept handoff, Stage B geometry, Stage C refinement, QA); Independent QA |
| Depends on | EVN-RIG-R15-r1; [EVN-EQP-STD-001](EVN-EQP-STD-001.md) (equipment production, joint rules); the armour production standard of 2026-12-02 (registry EQP-04) |
| Registry | [`docs/shared-context/STANDARDS_REGISTRY.md`](../docs/shared-context/STANDARDS_REGISTRY.md) → EVN-EQP-STD-002 |

## Purpose

Every armour piece must look physically worn, supported and connected. This standard adds the visual-construction rule to EVN-EQP-STD-001. It does not replace any other rule there.

## Prohibited (automatic visual QA failure)

- floating pauldrons, vambraces, chestplates or helmet ornaments;
- unsupported knee plates or raised plates;
- disconnected decorative trim and unsupported crystals or gems;
- unintended empty space between a piece and its mounting structure.

## Required

- Fitted armour shells with believable backing structures and mounting bands.
- Connected decorative layers and supported raised plates.
- Natural transitions between neighbouring components, with fitted underarmour where needed.
- Visual continuity around the whole character, from every viewing angle.

| Component | Rule |
|---|---|
| Pauldrons | Follow the shoulder and upper-arm contours, with physically believable support underneath |
| Helmet parts | Wrap around the helmet shell. Raised faceplates need connected sides or a mounting structure |
| Vambraces | Wrap around the forearm |
| Boots | Seat correctly around the foot |

## Limits of the rule

- **Articulation:** seamless construction never fuses independently moving body regions. Modular slots and joint articulation stay intact, and the EVN-EQP-STD-001 rule "no rigid geometry bridges a joint" still applies.
- **No concealment:** never inflate meshes arbitrarily, and never sink armour into the body to hide unsupported geometry.
- **Visual judgement first:** numerical collision results never override an obvious visual defect.

## Acceptance

Stage B and Stage C evidence must show supports and connections:
- pauldron underside views;
- helmet connection close-ups;
- front, rear, side and three-quarter views.

Unsupported floating geometry fails visual QA, whatever the collision metrics say.

## Existing assets

Previously approved armour is **not** modified automatically. Violations found in approved sets are recorded as future revision items in the asset's defect register (ARM-001, ARM-002 and later).

## Extension: 360° equipment design continuity (Rev 1.1, Director 2026-12-02)

Registered by the Director as a permanent extension of this standard. It applies to **all future equipment**, armour and weapons alike.

- **Intentional construction on every side.** Front, side, rear and upper surfaces are all deliberately designed. No unfinished side or rear surfaces.
- **Continuity.** Circumferential metallic bands and continuous energy channels keep consistent thickness, alignment and continuity, with no abrupt termination.
- **Trim.** Decorative trim follows the underlying geometry without clipping, burying or varying in thickness.
- **Permitted exceptions.** Intentional asymmetry and deliberate termination points are allowed when an approved design supports them, including the zero-clearance faces of the standardized R15 (inner legs, arm ↔ torso contact faces), where EQP-04 and EVN-EQP-STD-001 require armour to stop. Terminations there are finished caps.
- **Evidence.** Front, side, rear and upper views of each component; band and channel continuity views; trim clearance close-ups.
- **Existing assets.** Violations in approved or held assets are recorded as deferred revisions and never reopened automatically: ARM-001, WPN-001 and WPN-002 are not yet audited; ARM-002 items stay under the existing Director hold.

## Extension: Unified Armor Shell Construction (Rev 1.2, Director 2026-12-03)

Registered by the Director as a permanent extension of this standard (ARM-203 Stage B breastplate reconstruction). It applies to **future breastplates, helmets, vambraces, greaves and every other armour component that wraps a body region**.

- **Continuous primary shell.** Primary armour shells use continuous, fitted geometry round their intended body region: one connected, closed surface with real topology, not a set of plates that happen to meet.
- **No panel construction.** Circumferential armour is never built from disconnected front, rear and side panels.
- **Supported decoration.** Decorative plates and trim sit on the underlying shell and are physically supported by it (seated into it, never floating above it). They are layers on the shell, not the shell's construction.
- **Quality of the shell.** Consistent thickness, clean (rounded or deliberately angular) corner transitions and complete surface coverage of the region.
- **Joining is not enough.** Joining disconnected meshes into one object does not satisfy this requirement; the underlying topology must be continuous.
- **Articulation.** Independently articulating body regions stay separate pieces (for example UpperTorso breastplate and LowerTorso belt; upper arm and forearm), as §Limits of the rule and EVN-EQP-STD-001 already require.
- **Zero-clearance faces.** Where the shell crosses a zero-clearance face of the standardized R15 (arm ↔ torso sides), it keeps its constant thickness only where a Director exception allows armour there (ARM-203 C-1), and raised decoration on that face is kept flush. Inner-leg faces still follow EQP-04 (finished terminations).
- **Evidence.** Isolated views of the shell, wireframe of the primary shell alone (showing one connected component), side and corner close-ups, and articulation results for the neighbouring regions.
- **Existing assets.** Recorded below and never reopened automatically.

| Asset | Status | Recorded violation |
|---|---|---|
| ARM-001 Swordsman Recruit Set | Approved, locked | Breastplate is a front plate plus a separate back plate (torso sides left as underarmour). Deferred revision item |
| ARM-002 Guardian Recruit Set Rev 2.0 | Stage B under Director hold | Separate front chest plates and back plate; front-only greave plates. Recorded with the existing hold |
| ARM-203 Void Reaver Set | In Stage B review | Breastplate **rebuilt to this rule in r5**, belt **rebuilt in r7** (continuous 360 deg shell; attached to the breastplate as one Chest item of two rigid parts). Still panel-built: leg guards (separate shin, outer and calf plates joined by bands). Recorded for a Director-directed revision |
| Weapons (WPN-001, WPN-002, WPN-203) | — | Not applicable (no body-wrapping shells) |
