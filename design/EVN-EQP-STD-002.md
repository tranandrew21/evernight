# EVN-EQP-STD-002: Seamless armour construction and attachment standard

| Field | Value |
|---|---|
| Revision | 1.0 (2026-12-02) |
| Status | **Director-mandated permanent standard.** Registered by EVN-STD-AI-001 §6.3; documentation pending director review |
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
