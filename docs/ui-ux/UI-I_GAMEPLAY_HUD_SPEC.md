# EVERNIGHT DEVELOPMENT DIRECTIVE
## UI-I — Gameplay HUD
**Visual Revision:** 1.0  
**Design Status:** Director Approved  
**Reference Resolution:** 1920 × 1080  
**Target:** Checkpoint 1 — Development Complete

> **Checkpoint 1 director-approved 2026-12-02: EVN-UII-b01 r3 / Studio v204 / `fac50648`.** The permanent spacing standard and the responsive layout rules in this document remain binding for future HUD work.
>
> Received 2026-12-02 and recorded verbatim. Approved concept artwork: `docs/concept-art/UI-I_APPROVED_CONCEPT_v1.0.webp`. **Amended by Visual Revision 1.2 (end of this document); its reference image `docs/concept-art/UI-I_REVISION_1.2_REFERENCE.webp` is authoritative where the two differ.** Implementation status: `docs/shared-context/CURRENT_BUILD_STATE.md`.

## 1. Development objective

Implement Evernight's official gameplay HUD using the attached approved concept artwork as the primary visual reference.

The HUD must closely replicate the artwork's visual identity, component placement, proportions, borders, typography and presentation while remaining fully functional and responsive.

The objective is a premium dark-fantasy MMORPG interface inspired by Sword Art Online and Solo Leveling.

The HUD must complement the gameplay environment rather than obstruct it.

Do not reinterpret or rearrange approved components without a demonstrated technical necessity or director approval.

## 2. Development authorization

Before modifying Roblox Studio:

- Verify that Main Development has completed its current checkpoint.
- Identify the latest approved shared baseline.
- Review the current build state and script fingerprints.
- Establish a recovery checkpoint.
- Confirm that no other development session is modifying the same Roblox place.
- Review all relevant gameplay systems and their integration requirements.

Do not overwrite approved development work.

If this directive is received before implementation authorization, register it in the project documentation and await the development handoff.

## 3. Approved HUD layout

The gameplay HUD consists of the following components:

| ID | Component | Position |
|---|---|---|
| HUD-01 | Character portrait and resources | Top-left |
| HUD-02 | Active status effects | Beneath character resources |
| HUD-03 | Directional compass | Top-center |
| HUD-04 | Circular minimap | Top-right |
| HUD-05 | Current region | Beneath minimap |
| HUD-06 | Quest tracker | Right side |
| HUD-07 | Chat interface | Bottom-left |
| HUD-08 | Class ability hotbar | Bottom-center |
| HUD-09 | Separate consumable hotbar | Bottom-right |
| HUD-10 | Experience progress bar | Across bottom edge |

Preserve the open central gameplay area.

Do not introduce a permanent shortcut guide, additional navigation panel or Evernight logo.

## 4. Visual identity

Reuse the established Evernight UI architecture:

- UI.Theme
- UI.Components
- UI.Motion

### Approved color palette

| Token | Hex |
|---|---|
| Obsidian | #080B15 |
| Midnight | #15192B |
| Abyss | #292B49 |
| Arcane Purple | #503188 |
| Ascension Purple | #9964ED |
| Moonlight | #D5C4FF |
| Light Text | #E9EAFF |
| Ancient Gold | #E8C77D |
| Crimson | #9B1E3F |
| Emerald | #4CAF86 |
| Azure | #4BA3FF |

### Typography

- Balthazar: cinematic and ceremonial presentation.
- Accanthis ADF Std Bold: headings and character identity.
- Builder Sans: numerical values, quantities, cooldowns and gameplay information.

### Styling

Closely replicate the attached artwork's:

- Metallic silver and violet borders.
- Angular medieval fantasy frames.
- Diamond-shaped ornaments.
- Dark translucent backgrounds.
- Purple highlights.
- Restrained luminous accents.
- Gold main quest indicators.
- Consistent decorative detailing.

Avoid generic rectangular Roblox interfaces.

Do not sacrifice readability for decorative styling.

## 5. HUD-01 — Character portrait and resources

### Character portrait

Position the portrait in the upper-left corner using the diamond-shaped frame shown in the approved artwork.

The portrait must represent the player's actual selected Evernight character.

Support available:
- Facial appearance.
- Hairstyle.
- Hair color.
- Skin tone.
- Equipped headgear.
- Appearance customization.

Do not use a permanent generic anime portrait or substitute the default Roblox avatar.

Use an optimized ViewportFrame or another appropriate cached rendering solution.

### Character identity

Display:
- Current character name.
- Current character level.
- Class icon when applicable.

Do not duplicate class icons unnecessarily.

Characters who have not completed Awakening must use the appropriate Unawakened presentation.

### Health

- Crimson resource bar.
- Angular metallic frame.
- Current and maximum health values.
- Smooth depletion and recovery.
- Restrained low-health feedback.

### Stamina

- Emerald resource bar.
- Current and maximum stamina values.
- Smooth depletion and regeneration.

### Class-specific resources

Support additional resource bars where required by approved class mechanics.

Do not invent mana, energy, rage, Ward or other resource systems.

Hide unsupported resources and adjust the layout accordingly.

### Restrictions

Do not place an experience bar inside the character status panel.

The experience bar belongs exclusively at the bottom of the screen.

## 6. HUD-02 — Status effects

Position active status effect icons beneath the character resource bars.

Each supported status effect must display:
- Appropriate effect icon.
- Remaining duration.
- Stack count when applicable.
- Tooltip containing the actual effect information.

Support beneficial and harmful effects.

Use distinct visual indicators where appropriate.

Hide this section when no effects are active.

Do not display fictional status effects from the concept artwork.

## 7. HUD-03 — Directional compass

Implement the horizontal compass shown at the top-center of the approved artwork.

### Appearance

- Thin horizontal metallic violet frame.
- Cardinal and intercardinal directions.
- Central illuminated diamond.
- Subtle directional tick marks.
- Transparent or minimally intrusive background.

### Functionality

- Update according to the player's camera heading.
- Smoothly transition between directions.
- Maintain correct directional ordering.
- Handle heading wraparound without visual snapping.
- Keep the central indicator aligned.

Support future quest, waypoint and location markers through an extensible interface.

Do not display unapproved tracking information.

The compass must be functional rather than a static decorative image.

## 8. HUD-04 — Circular minimap

Position the circular minimap in the upper-right corner.

Closely reproduce the approved artwork's:
- Circular metallic frame.
- Violet highlights.
- Cardinal direction ornaments.
- Purple player position indicator.
- Stylized map presentation.

### Functionality

Display supported:
- Player position.
- Player orientation.
- Relevant NPC locations.
- Quest objectives.
- Merchants.
- Discovered locations.
- Approved world markers.

Use actual Evernight map data.

Do not display fictional geography from the artwork.

### Explicit design restriction

Do not include plus or minus zoom buttons.

Do not add external minimap controls that are absent from the approved concept.

The full world map remains accessible through the Map tab in the System Menu.

Any future minimap interaction or zoom functionality requires separate design approval.

## 9. HUD-05 — Current region

Display the player's current region directly beneath the minimap.

Use the approved angular location plaque with a location marker icon.

Example:
Lumen's Rest

Update automatically when the player enters a different supported region.

Do not permanently hardcode the example location.

## 10. HUD-06 — Quest tracker

Position the quest tracker on the right side beneath the current region plaque.

### Main quests

Use Ancient Gold for:
- Section heading.
- Quest marker.
- Main quest title.

Display actual quest objectives and completion progress.

### Side quests

Use Moonlight and Ascension Purple for:
- Section heading.
- Quest marker.
- Side quest presentation.

### Functionality

- Display tracked quests.
- Update objective progress automatically.
- Support collapsing and expanding.
- Support multiple tracked quests within appropriate layout limits.
- Provide objective completion feedback.
- Hide empty sections.
- Introduce scrolling when necessary.

Prevent the quest tracker from expanding into the central combat area.

Use actual quest data rather than the illustrative quests in the artwork.

## 11. HUD-07 — Chat interface

Position the chat interface in the bottom-left corner above the experience bar.

Match the approved artwork's:
- Compact dark translucent panel.
- Angular violet borders.
- Channel tabs.
- Minimal inactive presentation.
- Readable text input.

The concept includes:
- General.
- Guild.
- Party.

Only enable channels supported by existing gameplay systems.

Use Roblox-supported chat architecture and required text filtering.

Do not implement an independent unfiltered messaging system.

Preserve:
- Chat focus behavior.
- Platform moderation.
- Appropriate gameplay input suppression while typing.

The chat panel must not obstruct the ability hotbar or experience bar.

## 12. HUD-08 — Class ability hotbar

Position the ability hotbar at the exact horizontal center of the screen, above the experience bar.

### Visual design

Closely reproduce:
- Angular metallic outer frame.
- Central purple diamond ornament.
- Square ability slots.
- Dark recessed slot backgrounds.
- Purple ability icon treatment.
- Individual keybind plaques.

The central diamond is decorative unless a gameplay function is separately approved.

### Ability capacity

The approved concept currently illustrates six equipped ability slots.

Provisional keybinds:
1, 2, 3, 4, 5, 6.

Before finalizing capacity, consult the Evernight Game Design Bible and approved class documentation.

Distinguish between:
- Total learnable abilities per class.
- Maximum simultaneously equipped abilities.
- Passive abilities.
- Ultimate abilities.
- Basic attacks.

Do not assume every class has exactly six total abilities.

Do not invent or alter class mechanics to match the artwork.

If authoritative class documentation specifies a different equipped ability capacity, report the discrepancy before modifying the approved visual layout.

### Ability slot states

Support:
- Available.
- Empty.
- Locked, when applicable.
- Active.
- On cooldown.
- Insufficient resources.
- Temporarily unavailable.

### Cooldowns

Display:
- Visual cooldown overlay.
- Remaining cooldown duration.
- Clear availability feedback.

Use actual gameplay cooldown values.

### Unawakened characters

Display only actions available before Awakening.

Do not grant class abilities prematurely.

The hotbar must adapt to approved progression and class-specific loadouts.

## 13. HUD-09 — Separate consumable hotbar

The consumable hotbar must remain completely separate from the class ability hotbar.

Position it in the lower-right area, above the experience bar.

Do not attach consumable slots to the ability hotbar.

### Appearance

- Independent angular metallic frame.
- Centered Consumables heading.
- Three square item slots.
- Actual item icons.
- Visible item quantities.
- Individual keybind plaques.

### Proposed keybinds

| Slot | Key |
|---|---|
| Consumable 1 | Z |
| Consumable 2 | X |
| Consumable 3 | C |

Audit existing input bindings before activation.

Do not introduce conflicts with combat, movement, dialogue, menu navigation or other gameplay systems.

Support future keybind customization through the existing Settings architecture.

### Item icons

Use the actual model-based item icon system established during inventory and equipment development.

The displayed icon must represent the actual assigned consumable.

Do not use unrelated stock illustrations or generic placeholder images as final assets.

### Functionality

Support:
- Assigning eligible consumables from inventory.
- Replacing assigned consumables.
- Removing assignments.
- Displaying available quantities.
- Activating assigned consumables.
- Displaying applicable cooldowns.
- Empty slot states.
- Unavailable item states.
- Quantity updates following consumption.

Assignments must reference actual inventory items or approved item identifiers.

Do not duplicate inventory items when assigning them to the hotbar.

All consumption, inventory deductions and gameplay effects must remain server-authoritative.

Do not invent consumable effects, cooldowns or item statistics.

If consumable functionality is unavailable, document the missing dependency.

## 14. HUD-10 — Experience progress bar

Position a thin experience bar across nearly the entire bottom edge of the screen.

Match the approved artwork:
- Long horizontal metallic frame.
- Purple progress fill.
- Experience values on the left.
- Completion percentage on the right.
- Angular decorative end caps.

Display:
- Current experience.
- Experience required for the next level.
- Progress percentage.

Update automatically when experience is gained.

Support:
- Smooth progress animations.
- Level-up transitions.
- Correct handling of multiple level gains.
- Maximum-level presentation when applicable.

Use actual progression values.

Do not create a second experience bar elsewhere in the HUD.

Do not invent experience requirements.

## 15. Explicitly removed components

The following elements are not part of the approved gameplay HUD:

- Permanent keybind reference panel.
- Bottom-right menu shortcut strip.
- Separate Inventory shortcut button.
- Separate Skills shortcut button.
- Separate Quests shortcut button.
- Separate Map shortcut button.
- Minimap plus and minus controls.
- Evernight logo.
- Duplicate experience bars.

These menu functions are already consolidated within the Tab System Menu.

Do not reintroduce removed elements.

Ability and consumable keybind labels must remain visible on their respective hotbars.

## 16. Reference dimensions and proportions

Use 1920 × 1080 as the primary desktop design reference.

The following dimensions are approximate starting targets derived from the approved visual layout.

| Component | Reference size |
|---|---|
| Character status | 580 × 200 px |
| Character portrait | 180 × 180 px |
| Compass | 720 × 75 px |
| Minimap | 260 × 260 px |
| Region plaque | 260 × 48 px |
| Quest tracker | 350 × 280 px |
| Chat interface | 500 × 135 px |
| Ability hotbar | 670 × 145 px |
| Consumable hotbar | 370 × 160 px |
| Experience bar | 1860 × 42 px |

Suggested edge margins: 20–30 px.

Adjust dimensions as necessary to preserve the approved composition, readability and spacing.

Do not interpret these measurements as fixed screen coordinates.

Maintain consistent alignment between the chat, ability and consumable sections above the experience bar.

## 17. Universal responsive layout

Responsive behavior is mandatory.

Do not implement the HUD as a fixed-resolution canvas.

Do not uniformly shrink the entire HUD until text becomes unreadable.

Use appropriate:
- Viewport-relative anchors.
- Proportional dimensions.
- UIAspectRatioConstraint.
- UISizeConstraint.
- UITextSizeConstraint.
- UIListLayout.
- UIGridLayout.
- Compact layout breakpoints.
- Safe-area and interface inset handling.

The HUD must adapt dynamically while the Roblox window is resized.

### Responsive priorities

1. Preserve essential health and resource information.
2. Preserve readable ability and consumable slots.
3. Preserve the experience bar.
4. Maintain usable compass and minimap presentation.
5. Compact secondary information where necessary.
6. Prevent overlap and clipping.
7. Preserve the central gameplay area.

Do not require reopening the interface after resizing.

Preserve active cooldowns, inventory quantities, quest progress and character state during layout changes.

### Required desktop validation

- 1280 × 720
- 1366 × 768
- 1920 × 1080
- 2560 × 1440
- 3840 × 2160
- 2560 × 1600
- 3440 × 1440
- Continuous dynamic window resizing

Physical mobile and controller testing remains part of Checkpoint 2.

## 18. HUD visibility and gameplay states

Implement appropriate HUD behavior during:
- Normal exploration.
- Combat.
- NPC dialogue.
- System Menu navigation.
- Character death.
- Respawning.
- Cinematics.
- Loading.
- Teleportation.
- Character selection.
- Awakening.

Hide the gameplay HUD during title screen, main menu, character selection and approved cinematic sequences.

Suppress conflicting HUD interactions while the System Menu is active.

Restore the correct HUD state when gameplay resumes.

Do not create duplicate HUD instances following respawn or character transitions.

## 19. Animation and feedback

Use the existing UI.Motion architecture.

Implement polished but restrained feedback for:
- Health depletion and recovery.
- Stamina depletion and regeneration.
- Ability activation.
- Cooldown completion.
- Consumable activation.
- Experience gains.
- Level-up events.
- Quest progression.
- Status effect changes.
- Region transitions.

Preserve reduced-motion settings.

Do not introduce excessive flashing, distracting effects or unauthorized sound assets.

## 20. Gameplay integration and authority

The HUD is a presentation layer.

All gameplay values must originate from approved gameplay systems.

Game Balance Studio and the Evernight Game Design Bible remain the authoritative references for gameplay design.

Do not independently define:
- Damage values.
- Resource capacities.
- Class abilities.
- Ability cooldowns.
- Consumable effects.
- Experience curves.
- Status effect durations.
- Quest progression.
- Item statistics.

Use server-authoritative or appropriately replicated gameplay state.

Use event-driven updates wherever practical.

Avoid unnecessary per-frame server requests.

## 21. Performance requirements

Maintain lightweight HUD performance during exploration and combat.

- Reuse UI instances.
- Cache portrait and icon assets.
- Clean up obsolete connections.
- Avoid unnecessary per-frame reconstruction.
- Optimize compass and minimap updates.
- Avoid duplicate event listeners.
- Preserve functionality across respawns.
- Avoid loading unrelated asset libraries.

Do not compromise gameplay performance for decorative effects.

## 22. Concept artwork interpretation

The attached artwork is authoritative for visual direction, layout and component styling.

The following are illustrative:
- Character name.
- Character level.
- Health and stamina values.
- Experience values.
- Status effects.
- Ability icons.
- Consumable quantities.
- Quest titles and objectives.
- Minimap geography.
- Character armor and cloak.
- Background architecture.

Do not modify world assets, character models or gameplay systems solely to recreate the artwork's background.

The objective is to reproduce the HUD.

## 23. Implementation dependency audit

Before implementation, verify readiness of:
- Character persistence and appearance.
- Health and stamina systems.
- Experience and progression.
- Inventory and equipment.
- Model-based item icons.
- Consumable functionality.
- Class abilities and loadouts.
- Status effects.
- Quest tracking.
- World map and region data.
- Chat architecture.
- Input management.

Identify missing dependencies and report their impact.

Do not classify placeholder functionality as complete.

Where appropriate, implement independent HUD components while preserving documented integration contracts for unavailable systems.

Do not introduce unauthorized gameplay mechanics to satisfy visual requirements.

## 24. Development approval standard

### Checkpoint 1 — Development Complete

Requires:
- Approved visual direction.
- Functional implementation.
- Integrated supported gameplay systems.
- Visual polish.
- Responsive desktop behavior.
- Appropriate animations and feedback.
- Error handling.
- Desktop playtesting.
- Regression testing.
- Documentation and evidence.

### Checkpoint 2 — Production Ready

Requires:
- Live multiplayer validation.
- Live persistence validation where applicable.
- Security and exploit testing.
- Performance optimization.
- Physical mobile and controller validation.
- Final release approval.

Do not intentionally defer available visual polish into a separate development checkpoint.

## 25. Required testing

Verify:
- Accurate character portrait and identity.
- Health and stamina updates.
- Class resource visibility.
- Status effect updates.
- Compass direction accuracy.
- Minimap position accuracy.
- Region transitions.
- Quest tracking.
- Ability activation and cooldowns.
- Consumable assignment and activation.
- Inventory quantity synchronization.
- Experience progression.
- Level-up behavior.
- Chat input suppression.
- Menu and cinematic visibility.
- Respawn behavior.
- Dynamic resolution scaling.
- Repeated navigation cycles.
- Connection and instance cleanup.

Regression-test all affected existing gameplay systems.

Clearly distinguish simulated test fixtures from actual functional gameplay tests.

## 26. Required screenshot evidence

Capture the following:

01 — Complete gameplay HUD at 1920 × 1080.
02 — Combat presentation.
03 — Low-health state.
04 — Stamina depletion.
05 — Active status effects.
06 — Ability cooldown state.
07 — Separate consumable hotbar.
08 — Empty and unavailable consumable states.
09 — Experience progression.
10 — Quest objective updates.
11 — Unawakened character presentation.
12 — Awakened character presentation, when available.
13 — Smaller desktop resolution.
14 — Ultrawide resolution.
15 — HUD visibility during System Menu navigation.

Capture additional evidence demonstrating dynamic resizing.

## 27. Documentation and deliverables

Provide:
- UI-I_CHECKPOINT_REPORT.md
- UI-I_IMPLEMENTATION_NOTES.md
- UI-I_TEST_RESULTS.md
- Screenshot evidence.
- Updated script fingerprints.
- Updated current build state.
- Updated development roadmap.
- Updated Command Center task statuses.
- Outstanding dependency register.
- Approved concept artwork reference.

Update the Game Design Bible's HUD section to reflect the approved layout without inventing gameplay mechanics.

Record all deviations from the concept artwork.

## 28. Restrictions

Do not:
- Publish Evernight.
- Enable unauthorized live persistence.
- Spend Robux.
- Introduce unapproved monetization.
- Modify unrelated world assets.
- Change approved gameplay statistics.
- Replace the existing UI framework.
- Reintroduce removed HUD components.
- Modify Studio concurrently with Main Development.
- Automatically approve your own implementation.

## 29. Final checkpoint report

Report:
- Build identifier.
- Studio save version.
- Recovery checkpoint.
- Previous and new fingerprints.
- Script count.
- Modified and unchanged scripts.
- Gameplay integration results.
- Responsive layout results.
- Regression test results.
- Performance observations.
- Known limitations.
- Missing dependencies.
- Differences from the approved artwork.
- Documentation synchronization status.

Submit the completed implementation for director review.

Await final approval before proceeding to another development checkpoint.

---

## Amendment: placeholders (director, 2026-12-02)

> FOR ANY ITEM NOT CURRENTLY IMPLEMENTED IMPLEMENT PLACEHOLDERS

## Director implementation decisions (2026-12-02)

These were approved with the readiness assessment and apply without further approval once implementation is authorized.

1. ~~Implement the System Menu QoL and responsive layout pass (issue #36) first, then UI-I.~~ **Superseded by the director priority correction (2026-12-02): UI-I is the immediate priority; the System Menu pass is deferred to the backlog.** Each checkpoint still has its own recovery save, regression tests and screenshot evidence.
2. **Six configurable ability slots** initially. Unavailable abilities appear as intentional empty or inactive slots.
3. **Three independent consumable slots** on Z, X and C.
4. Consumable assignments are **session-only** for now. The assignment architecture must allow character-specific persistence to be added later without rebuilding the interface.
5. A **neutral crest** stands in until the Awakening system exists.
6. **Hide** unsupported class resource bars and inactive status-effect containers.
7. Guild and Party chat tabs stay **visible but disabled**.
8. Use the **existing implemented XP progression** (`Shared.Config.XPToNext`, max level 30). Document it as implemented development values, not approved balance: see `docs/game-balance-studio/evernight-balance.json` → `implementedDevelopmentValues`.
9. Suppress conflicting hotbar input during dialogue (keys 1–4 select dialogue options) and other appropriate UI states.
10. Placeholders must **match the approved visual design**. No intrusive "Coming Soon", "Not Implemented" or developer debug labels during normal gameplay.
11. All components are **modular and data-driven**, so future gameplay systems connect without substantial visual redesign.
12. GitHub documentation keeps implemented functionality, approved design and unresolved gameplay decisions distinct.

**Start condition (unchanged):** no Studio modification until CGA-02 r2 approval and a formal Studio ownership transfer are recorded in `docs/shared-context/`.

---

## Amendment: Visual Revision 1.2 (director, 2026-12-02; EVN-UII-b01 r2)

Director revision directive after review of Checkpoint 1 r1 (v195). Final Checkpoint 1 approval was withheld pending this pass. Authoritative reference: [`../concept-art/UI-I_REVISION_1.2_REFERENCE.webp`](../concept-art/UI-I_REVISION_1.2_REFERENCE.webp). Where this amendment or the reference differs from Visual Revision 1.0 or the twelve implementation decisions above, **Revision 1.2 wins**. Decisions 2 and 3 are superseded as follows.

| Element | Revision 1.2 requirement |
|---|---|
| Status panel (HUD-01) | About 460 × 170. Name and level; class icon and class name beneath; health and stamina bars 24–28 px; class resource 22–26 px directly beneath stamina; status effects beneath that |
| Class resources | Data-driven per the Combat Design Bible (COMBAT-001 Rev 2.1): Guardian Fortitude (100, bar), Swordsman Resolve (5, diamonds), Assassin Momentum (100), Mage Arcane Energy (100), Ranger Focus (100), Cleric Grace (3, diamonds). Hidden until authoritative runtime state exists. Studio-only labelled fixtures allowed, off in saved builds. No class, character-record or schema changes |
| Compass (HUD-03) | Top margin 8–12 px; 680–720 × 40–48; centred |
| Ability hotbar (HUD-08) | **Supersedes decision 2.** 4 slots (keys 1–4) at 64 px plus a gold Ultimate (R) at about 72 px; spacing 8–10 px; panel about 460–500 × 90–100. States: Empty, Locked, Available, Active, Cooldown, Insufficient, UltimateReady. No new abilities |
| Consumables (HUD-09) | **Supersedes decision 3.** 2 slots, Z and C, 48 px (75 % of ability slots), spacing 6–8 px, no heading or enclosing frame. X no longer consumes; existing assignments are reconciled safely (nothing deleted) |
| Weapon stance indicator | X, 48 px, beside the consumables. States: drawn, sheathed, no weapon, unavailable. Inactive placeholder until the combat system supplies stance state; no simulated stance changes |
| XP bar (HUD-10) | 16–20 px total, 4–6 px track, 98 % width, 8–12 px bottom margin |
| Aiming dot | 8 × 8 diamond, fill `#FFF4DC`, 1 px outline `#80663E`, at the true camera centre. No glow, crossbars, rings, brackets, arrows or multiple dots. Hidden when aiming is unavailable |
| Minimap (HUD-04 / 05) | 190–210 px; region label beneath; no zoom or shortcut icons |
| Quest tracker (HUD-06) | 290–320 px wide; neutral heading when no Main / Side category exists |
| Chat (HUD-07) | Aligned with the hotbars; Guild / Party stay placeholders |
| Theme | Do not globally modify the shared Crimson theme token in this pass |

Out of scope for this pass: System Menu QoL (still deferred), inventory and equipment redesign, world assets, new classes or abilities, persistence schema changes, balance, CGA-03, uploads, Robux, publishing, Studio ownership transfer.

---

## Amendment: mandatory layout corrections and permanent HUD spacing standard (director, 2026-12-02; EVN-UII-b01 r3)

Mandatory for UI-I Checkpoint 1 approval; not QoL work.

1. **Ability bar outer frame:** tightly fits the five slots. Equal horizontal padding of 8–12 px and vertical padding of 6–8 px at 1920 × 1080. The width is calculated from the actual slot sizes and spacing. Slot sizes are never increased to fill space.
2. **Ability bar centre diamond:** centred on the complete bar (within one rendered pixel). Raised so its lowest point keeps at least 4–6 px of clearance from every ability slot; it may cross the frame's own border but never a slot. It may be reduced in size. Side ornaments stay symmetrical.
3. **Portrait and player information:** separate layout boundaries. Health, stamina, class resources, name, class icon and status effects start 6–10 px beyond the portrait's rightmost decorative boundary, with consistent left edges. Nothing enters the portrait. Portrait size is preserved unless responsive constraints require otherwise. ViewportFrame masking and framing must be correct.
4. **Permanent spacing standard (all HUD components):** decorative elements may intersect their own outer frame borders but must never obstruct functional elements, icons, text or resource indicators. Intersections are corrected in the layout geometry, never hidden with ZIndex or layering. Validation uses actual rendered bounds, including decorative extensions, not nominal container sizes.
5. **Acceptance:**
   - zero diamond / slot and portrait / bar intersection;
   - diamond centred within one pixel;
   - equal side padding with no excess frame space;
   - consistent clearance;
   - no unintended text clipping or overlap;
   - correct at all required desktop resolutions and during continuous resizing.

Implementation note: functional HUD elements carry the `EVN_Func` attribute and decorations carry `EVN_Decor` (plus `EVN_DecorOf` for a decoration that may cross a named element's own border). `HUD.HudLayoutAudit` checks the rules above on rendered bounds.
