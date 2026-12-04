# UI-D Rev 2.0: Arcane Manifestation (System Menu redesign)

> **ON HOLD (director decision, 2026-12-03):** **EVN-UID2-b01 r3 / v296 / `9d5eba38`** is accepted as the **working System Menu development baseline**. Further UI development is paused to prioritize core gameplay; Studio is released to Main Development. This is not Checkpoint 1 and not Production Ready. The deferred backlog for resuming is §12.
>
> **Implementation status (2026-12-03):** Studio was transferred to UI Development (PR #102). The initial visual review (Phases A + B: shared framework + Character page) is **submitted for director review** as **EVN-UID2-b01 r1 / v273 / `3cc51772`**. It uses native stand-ins for all UIA assets (none received), the provisional D9 slot positions, a centred crest (0.00 px) and the scoped overrides D1–D5. **Update r3 (2026-12-03):** r2 is superseded by the arcane visual refinement and the proportion & arcane effect refinement, **submitted for director review** as **EVN-UID2-b01 r3 / v296 / `9d5eba38`**.
  - The shell is 66 × 80 % and the outer frame is the nine-sliced section-frame artwork with an orbiting border highlight.
  - The summoning system is procedural: the rear rune ring and a perspective floor circle come from one rune specification, with shared spin and illumination. The director's floor-circle and aura artwork are removed from the interface but kept registered.
  - The preview is about 10 % smaller and the close button 25 % larger.

**Update (2026-12-03):** r1 is superseded by the consolidated visual correction and the navigation & summoning circle refinement, **submitted for director review** as **EVN-UID2-b01 r2 / v285 / `a5018bb0`**. Director-supplied artwork replaces the stand-ins for the section frames, background, aura, navigation bar and summoning circle. The rear rune ring stays native (no artwork supplied). The table below records the plan as written before implementation.

| Item | Value |
|---|---|
| Workstream | UI Development: **UI-D Rev 2.0, Arcane Manifestation** (issue #100) |
| Director authorization | 2026-12-03, for the initial implementation, subject to Studio ownership and the development lock |
| Status | **Preparation complete. Implementation is awaiting the Studio handoff.** Main Development holds Studio (`ACTIVE_DEVELOPMENT_LOCK.md`). UI Development has not opened, modified or saved Studio for this work |
| First milestone | **Initial visual review:** the shared System Menu framework plus the Character page. This is a visual review milestone, not Checkpoint 1 |
| Visual reference | "Evernight — System Menu UI Concept (Rev 2.0), Arcane Manifestation UI, Final Concept + Asset Package for Implementation". Received 2026-12-03 and analysed in §1A. **Repository registration is pending director confirmation:** the image shows a player character name, and this repository is public. Until then it is held in the local project folder (`Development/Phase Reports/UI-D Rev 2.0 Arcane Manifestation/Reference/`) |
| Supplied PNG assets | The concept sheet lists the UI Asset Library UIA-001 to UIA-014 (§8). **The individual PNG files have not been received**; only the composite concept image was supplied |
| Director amendment (2026-12-03) | **The SYSTEM title crest must be centred on the menu.** The concept draws it slightly off-centre; implementation centres it on the shell (§1A) |
| Baseline audited | GitHub `main` `aea4d54`; UI-A Theme v0.2.0 / UI-D v143 / CGA-02 r2 v187 implementation records. The current Studio source (CGA-03B r2 v264) was **not** inspected because Main Development holds Studio; it is re-verified at handoff (§11) |

## 1. Director direction (recorded)

The concept art governs composition, ornamentation, magical effects and navigation. Approved Evernight standards govern the implementation. Where they conflict, the approved standard is kept and the discrepancy goes to the director (§9).

**Visual target.** A magical system summoned by the player, not a website, dashboard or generic Roblox interface:
- glowing purple arcane outer frame with intricate angular corner ornaments;
- centred SYSTEM title crest;
- dark translucent obsidian surfaces and thin illuminated dividers;
- floating character projection: a circular rune ring behind the character, a glowing summoning circle beneath, vertical rising energy particles;
- diamond-shaped navigation sigils;
- gold highlights for important information and equipped items;
- compact, supernatural fantasy appearance.

**Footprint.**
- About **72 % of the viewport width × 76 % of its height** on desktop, centred, with the game world visible around it.
- The Evernight logo is removed from the in-game System Menu.
- No unnecessary negative space; consistent padding.
- Text is never shrunk excessively; scroll where needed.

**Navigation.** Six evenly spaced diamond sigils along the bottom, in this exact order:
1. Character
2. Inventory
3. Map
4. Quests
5. Social
6. Settings

Each sigil has a distinct icon, a readable label, a hover state and an illuminated selected state. Only the selected category glows.

**Organization.** Existing pages are relocated, never dropped:

| Category | Sub-pages | Comes from (UI-D v143) |
|---|---|---|
| Character | Overview · Equipment · Skills · Detailed Stats | Character, Skills |
| Inventory | All Items · Weapons · Armor · Consumables · Materials · Quest Items · Crafting | Inventory, Crafting |
| Map | World Map · Regions · Map Layers | Map (Regions shares Codex region data) |
| Quests | Active · Completed · Codex · Main Story / Side Quest groupings | Quests, Codex |
| Social | Friends · Party · Guild | Social, Guild |
| Settings | Audio · Graphics · Controls · Accessibility | Settings (shared `Entry.SettingsView`) |

**Character page.** A three-part composition.
- Left: character information, progression and core statistics.
- Centre: live 3D projection with the magical effects.
- Right: equipment slots arranged around a character silhouette.
- The projection shows the player's real Evernight appearance and equipment.
- Additional statistics go behind a **Detailed Stats** button.
- No fabricated statistics or progression.

**Equipment.**
- The approved slot system and permanent slot positions are kept.
- The two accessory positions are **Ring I** and **Ring II**: the same ring icon, independently identifiable.
- No bracelet, necklace or generic accessory slot.
- Hands / Gloves mapping preserved.
- Schema findings are in §6.

**Projection effects.**
- Rune ring with slow rotation; luminous floor circle; subtle rising purple particles; gentle pulsing light.
- Smooth appear and disappear transitions.
- Effects never obscure armour, weapons or the face.
- Reduced motion is respected.

**Typography targets at 1920 × 1080.**

| Use | Size |
|---|---|
| Main title | 30–32 px |
| Page headings | 24–28 px |
| Section headings | 20–22 px |
| Navigation labels | 18–20 px |
| Body | 16–18 px |
| Statistics | 18–20 px |
| Secondary text | 14–16 px |

Fonts: Accanthis ADF Std Bold for decorative headings, Builder Sans for body, navigation and statistics, Balthazar only for cinematic presentation. Fractional scaling, TextScaled, heavy strokes, duplicate text layers and other rendering artefacts must be investigated. No blanket TextScaled.

**Quests and map.**
- Quests stays a primary category.
- Track on Map / Untrack only where the backend supports it.
- The menu, HUD tracker and minimap share one quest-tracking state.
- No fabricated coordinates, objectives or completion records; unsupported features are shown as unavailable.

**Animation.**
- About 150–200 ms menu and sub-menu transitions.
- Subtle manifestation effects; no excessive bloom, flashing, distracting particles or slow animation.

**Functional preservation.**
- Tab open / close, P player list, native Escape.
- Movement and combat input suppression.
- Inventory and equipment connections, character statistics, existing settings.
- Server-authoritative data.
- No changes to combat, progression, economy or unrelated systems.

## 1A. Concept art analysis (received 2026-12-03)

**Main window (Character page)**
- Arcane frame: a glowing violet double border with angular, spiked corner ornaments and a diamond close button (×) at the top right.
- **Title crest "SYSTEM"**: an ornate plaque on the top edge with a diamond finial above and below.
  - **Director amendment:** it is centred on the shell horizontally, within 1 rendered pixel of the shell's centre, at every resolution and during resizing.
  - Checked by the rendered-bounds audit in the same way as the HUD ability diamond.
  - The concept's slight off-centre placement is not reproduced.
- **Left panel "CHARACTER"** (diamond emblem heading):
  - name with an edit (pencil) icon;
  - the line "⚔ Lv. N | Class";
  - Hunter Rank;
  - EXP bar with "current / next (percent)";
  - "CORE STATS" (gold diamond bullet): Health, Stamina, Damage per Hit, Gold;
  - a **Detailed Stats »** button.
- **Centre projection:**
  - the live character standing on a glowing summoning circle with runic text;
  - a large rune ring behind the character;
  - vertical violet energy streaks and soft aura wisps;
  - a halo-like ring above the head (part of the projection effect, not equipment).
- **Right panel "EQUIPMENT":**
  - a body silhouette, with **eight** slot frames placed around it: helmet at the top; tunic at the upper left; gauntlet at the upper right; chest on the torso; weapon at the middle left (equipped, gold frame); a ring with circular arrows at the middle right; boots at the bottom left; a ring at the bottom right.
  - Equipped slots have a gold frame; empty slots have a violet frame with a muted icon.
- **Navigation:** six diamond sigils with labels underneath (Character, Inventory, Map, Quests, Social, Settings), in a bottom band that overlaps the frame's lower edge. The selected sigil has a brighter fill and outer glow.

**Satellite windows (page previews):** Inventory, Map and Quests, each drawn as a separate "SYSTEM" window.
- **Implementation decision:** they are sub-pages inside the one centred menu (the directive's organization and 72 × 76 % footprint). The concept's note "Panels: modular, stackable, toggleable" is read as modular page panels, not several floating windows.
- **Inventory:** a category list (All Items, Weapons, Armor, Consumables, Materials, Quest Items), a 6 × 4 grid, and a details card with Equip / Drop. Gold appears top right.
- **Map:**
  - zoom + / −, plus a recentre button;
  - region shapes (Whisperwood, Lumen's Rest) with diamond markers;
  - a **Map Layers** list: Quest Tracking (active), NPCs, Resource Nodes, Points of Interest.
- **Quests:**
  - tabs Active / Completed / Codex;
  - Main Story (n) and Side Quests (n) groups;
  - a detail card: title, "Given by", description, Objectives with progress, Rewards (XP, Gold);
  - a **Track on Map** button.

**Concept sheet specifications**

| Sheet item | Concept value | Approved standard / handling |
|---|---|---|
| Layout specs | Base 1280 × 720 – 1920 × 1080; menu about 72 % W × 76 % H (centred); panels modular, stackable, toggleable; transitions 150–200 ms (fade + slide); 8 px grid; "Responsive: TextScaled + automatic layout" | Footprint and timing adopted (scoped). 8 px grid fits `Theme.SpaceScale`. **TextScaled is not used across the interface** (directive §9 and UI-01); fixed sizes with constraints, D11 |
| Colour palette | #080B15 Obsidian, #15192B Midnight, #292849 Abyss, #503188 Arcane Purple, #9964ED Ascension, "#8EC77D" Ancient Gold, "#D5C4FF" Light Text | Matches `UI.Theme` except Abyss (#292849 vs theme #292B49), Ancient Gold (sheet "#8EC77D", a green; theme #E8C77D, the gold shown in the art) and Light Text (sheet #D5C4FF = theme Moonlight; theme LightText #E9EAFF). **Theme values kept**, D10 |
| Typography | Trajan Pro / Cinzel (headings and titles); Inter / Source Sans (body, 16–20 px) | Not available in Roblox. Approved substitutes per the directive and UI-A: **Accanthis ADF Std Bold** (headings), **Builder Sans** (body), Balthazar (cinematic only) |
| Implementation notes | Use the provided PNG assets (9-slice) for frames and panels; build six-icon navigation buttons; keep modular sub-menus (Quests: Active / Completed / Codex); integrate quest → map tracking (Track on Map button); use a ViewportFrame for the live character preview; recreate the rune circle and aura with layered images and UI animations | Adopted, subject to receiving the PNG files (§8), backend support for tracking (§10), and the ViewportFrame limits (no particles or bloom) |

**Values in the concept are illustrative.** Name, level, class, Hunter Rank, statistics, Gold, quest text, objectives and rewards come only from live authoritative data. "Swordsman" is not shown for a character without a class (binding CGA-03B correction: no default class). The pencil (rename) control appears only if an approved rename feature exists (none does), D12.

## 2. Existing foundation (audit)

### 2.1 Framework to reuse (UI-02)

| Module | Reused for |
|---|---|
| `UI.Theme` v0.2.0 | Palette, semantic colours, type families, spacing, layers (System Menu = `Layer.Menu` 60, modals 70), motion tokens. **No global token changes** |
| `UI.Components` | `Panel` (Cinematic variant: gold corner brackets and crest), `Divider{Ornate}`, `SectionHeader`, `Button`, `IconButton`, `Modal`, `Tooltip` / `AttachTooltip`, `Checkbox`, `Toggle`, `Slider`, `ResourceBar` / `ExperienceBar`, `UI.Screen` / `BindResponsiveScale`, `UI.Ornament.Corners` / `Crest` |
| `UI.Motion` | `Motion.To` (one tween per instance and channel), reduced-motion state shared with the main menu |
| `UI.Icons` | Frame-built pictograms; `Theme.Icons[name].Image` takes uploaded art without code changes. Character, Map and Codex shapes already exist |
| `SystemMenu.*` | `MenuController` (gating, Tab / P / gamepad, input isolation, test hook): **kept**. `MenuView`: rebuilt shell. `PageKit`, `GameData`, `ItemCatalog`, `PlayerList`, `InventoryClient`, `ItemVisuals`, `ItemInspector`, `CharacterPreview`: reused. `Pages.*`: relocated as sub-pages |
| `Entry.SettingsView` | Settings sub-pages (shared with the main menu) |
| HUD conventions (UI-I) | Rendered-bounds spacing standard (UI-03) and the `HudLayoutAudit` approach for validation |

### 2.2 Approved tokens that map onto the concept

| Concept element | Token |
|---|---|
| Obsidian surfaces | `Obsidian #080B15`, `Midnight #15192B`, `Abyss #292B49` (translucent via panel transparency) |
| Purple arcane glow / frame | `ArcanePurple #503188` (fill), `AscensionPurple #9964ED` (glow, selected sigil), `Moonlight #D5C4FF` (soft light, focus) |
| Gold highlights / equipped | `AncientGold #E8C77D`. Usage rule: gold = importance and equipped state; purple = selection and magic |
| Text | `LightText #E9EAFF`, plus the theme's muted / disabled roles |
| Rarity and semantic colours | `ItemCatalog` rarity mapping and `Theme.Severity`: unchanged |

The new decorative colours (glow gradients and particle tint) are **scoped to the System Menu** (`SystemMenu.ArcaneStyle`), derived from the tokens above.

### 2.3 Existing System Menu state (UI-D v143, as amended by CGA-02 r2)

- Ten tabs; the shell is 92 × 88 % (97 × 95 % on compact screens); a header with the logo; lazy pages.
- Character tab (CGA-02 r2): stats on the left, preview in the centre, equipment on the right. It already matches the Rev 2.0 composition, with eight equipped slots and gear bonuses (displayed, not applied).
- Inventory: 8-column fitted grid, details panel, server-authoritative Equip / Unequip / Use.
- Known defects and QoL items: §7.

## 3. Implementation plan (after the handoff)

**Phase 0: handoff and baseline.**
1. Confirm the lock names UI Development and the director instruction covers the work.
2. Record the current version and fingerprint, take a recovery save, and record the commit SHA.
3. Re-run §11 against the actual source.

**Phase A: shared framework** (initial visual review).
1. **`SystemMenu.ArcaneStyle` (new):** scoped decorative builders, built from Theme tokens.
   - Arcane frame: layered `UIStroke`s, gradient glow, angular cut corners.
   - Corner ornaments, title crest, illuminated divider, diamond sigil.
   - Projection effect host.
   - Native-first construction, with an image override per element (same pattern as `UI.Icons`).
2. **`MenuView` rebuild:**
   - Shell at 72 × 76 % of the viewport, centred, with a compact breakpoint (§5).
   - The scrim is lightened so the world stays visible.
   - Title crest "SYSTEM" (no logo), **centred on the shell** (director amendment; audited within 1 rendered pixel). Diamond close button (×) at the top right, keeping the existing close behaviour.
   - Content host, and a bottom sigil bar of six diamonds.
   - Sub-page tabs per category; lazy build and cleanup kept.
   - Open / close manifestation at about 180 ms; sub-page switch at about 150 ms; instant under reduced motion.
3. **`MenuConfig` v2:**
   - Six categories with their sub-pages (table in §1); default Character → Overview.
   - Gamepad LB / RB cycle the six categories; a new pair (LT / RT or the D-pad) cycles sub-pages, to be confirmed so existing bindings don't conflict.
4. **Text pass** (§4): one type ramp scoped to the menu; no TextScaled on body or statistics; one stroke layer at most.

**Phase B: Character page** (initial visual review).
1. **Left column:**
   - Name, level and XP from the authoritative source (BUG-UI-002 fixed here, §7).
   - Class line shows "No class" until a class is earned through the Chapter 1 quest (no default class).
   - Core statistics from the existing sources only.
   - A **Detailed Stats** button opens a sub-page or modal with the remaining existing statistics.
2. **Centre projection:**
   - `SystemMenu.CharacterPreview` (real appearance and equipment, kept).
   - Effects host:
     - rune ring: an image rotating slowly behind the ViewportFrame;
     - summoning circle: a flattened ellipse image beneath the feet;
     - rising particles: a small pooled set of 2D sprites (Roblox ParticleEmitters do not render in ViewportFrames);
     - a pulsing light gradient.
   - All effects sit outside the character silhouette area, scale down at compact sizes and stop under reduced motion.
3. **Right column:**
   - Silhouette panel with nine permanent slots: MainHand, OffHand, Helmet, Chest, Hands (`Gloves` slot), Legs, Boots, Ring I (`Accessory1`), Ring II (`Accessory2`).
   - The concept shows eight positions, and two of them read as chest pieces (the tunic at the upper left and the torso). The approved system needs nine. **Proposed mapping, D9, for director confirmation:**

     | Concept position | Approved slot | Icon |
     |---|---|---|
     | Top centre (helmet) | Helmet | Helmet |
     | Torso centre (chest) | Chest | Chest |
     | Upper left (tunic) | **Legs** | Greaves / legs (tunic icon replaced) |
     | Upper right (gauntlet) | Hands (`Gloves`) | Gauntlet |
     | Middle left (weapon, gold) | MainHand | Weapon |
     | Middle right (ring with arrows) | **Ring I** (`Accessory1`) | Ring (same style as Ring II, numeral I) |
     | Bottom left (boots) | Boots | Boots |
     | Bottom right (ring) | **Ring II** (`Accessory2`) | Ring (numeral II) |
     | *Added:* bottom centre, below the silhouette | **OffHand** | Shield / off-hand |

   - Gold frame on equipped slots, violet frame on empty ones, rarity border, tooltip, existing Unequip action.
4. **Validation:**
   - Rendered-bounds audit adapted from `HudLayoutAudit`: no decoration over functional elements, no text clipping.
   - The desktop resolution set plus continuous resizing; input-isolation regression; the standing test suites.

**Initial visual review evidence** (directive §14):
1. Full Character page at 1920 × 1080.
2. Projection close-up.
3. Equipment close-up.
4. Navigation sigils.
5. Typography and statistics close-up.
6. 1280 × 720.
7. 2560 × 1440.
8. Continuous resize results.
9. Side-by-side with the concept, listing every significant difference by cause: missing asset, Roblox limitation or implementation choice.

**Stop** after the submission. The remaining pages are rebuilt only after the director approves the shared framework.

**Phase C (later, separately approved):**
- Inventory, Map, Quests, Social and Settings sub-pages.
- Track on Map / Untrack and the shared tracking state.
- Completed quests where the backend allows.

## 4. Typography plan

| Directive level | Size at 1080p | Family | Theme reference |
|---|---|---|---|
| Main title (SYSTEM crest) | 31 | Accanthis ADF Std Bold | Theme "screen heading" is 36 (32–40). **Scoped override, §9** |
| Page heading | 26 | Accanthis ADF Std Bold | Within range |
| Section heading | 21 | Accanthis ADF Std Bold | Theme section heading 24 (22–26). **Scoped override, §9** |
| Navigation label | 19 | Builder Sans (bold weight) | Theme button 19 ✓ |
| Body | 17 | Builder Sans | ✓ |
| Statistics | 19 | Builder Sans | ✓ (numbers always Builder Sans) |
| Secondary | 15 | Builder Sans | Theme supporting 14 (13–14). **Scoped override, §9** |

**Rendering fixes to investigate at handoff:**
1. Text that inherits fractional `UIScale` values: round the effective text size to whole pixels at each breakpoint.
2. Any `TextScaled` on body or statistics text (UI-D used scaled labels at least on the Map page): replace with fixed sizes plus `UITextSizeConstraint` only where a box can shrink.
3. Stroke weight: measure the text strokes in the current pages; use one subtle stroke, or none on dark panels.
4. Duplicate text layers: audit for shadow-label pairs.
5. First-open blurriness (issue #36, UI-E note): check font and asset preload.

## 5. Responsive layout

- Reference 1920 × 1080; the shared scale rule clamp(min(vx / 1920, vy / 1080), 0.75, 1.5) (UI-01 / UI-03).
- Shell at 72 × 76 % of the viewport down to the compact breakpoint. Below it (about 1366 px effective width, or whenever text would fall under the 0.75 floor) the shell grows towards 90 × 90 % instead of shrinking the text. **Implementation choice, §9.**
- Columns reflow proportionally; long lists scroll; live resizing without reopening; state preserved.
- Validation set: 1280 × 720, 1366 × 768, 1920 × 1080, 2560 × 1440, 3840 × 2160, 2560 × 1600, 3440 × 1440, plus continuous resizing.

## 6. Ring I / Ring II backend compatibility audit

Sources: CGA-02 `EQUIPMENT_SPECIFICATION.md`, `ITEM_REGISTRY_SPECIFICATION.md`, the CGA-02 r2 reports, and the Hands / Gloves retention decision. Studio source was not inspected (see the header table).

| Finding | Detail |
|---|---|
| Slots exist | `Accessory1` and `Accessory2`. `ItemConfig.AccessorySlots = 2` (director decision D-02: 2, expandable). Model slots `Armour_Accessory1/2` |
| Labelling | Showing `Accessory1` as **Ring I** and `Accessory2` as **Ring II** is **presentation only**. Slot ids, stored records and persistence are unchanged. **No migration needed** |
| Item-type restriction | **Not present.** Item definitions use `Slots = Accessory`, which resolves to the first free `Accessory1..N`. Any Accessory-slot item can enter either "ring" slot |
| Current accessory items | Only the Studio-only test item `DEV-ACC-CLK-001` (Test cloak), which is stripped outside Studio. No production accessory or ring items exist |
| Dependency (report, do not implement) | Enforcing "rings only" needs a backend definition change: a `Ring` subcategory or slot type in the item registry plus a slot-validity rule in `ItemConfig` / `InventoryOps`. That needs separate authorization. With no production accessory items, it would need no data migration |
| Conflict | The test cloak would appear in a ring slot, and capes are prohibited by EQP-04. **Recommendation:** retire or reclassify `DEV-ACC-CLK-001` in a separately authorized change |
| Hands / Gloves | Unchanged: the `Gloves` slot is shown as "Hands" (gloves, gauntlets, bracers) per the 2026-12-02 amendment |

## 7. Consolidated System Menu bug and QoL backlog

| ID | Item | Rev 2.0 disposition |
|---|---|---|
| QOL-UI-001 | Remove the logo from the System Menu | **In scope**, Phase A (title crest replaces it; entry-screen branding untouched) |
| QOL-UI-002 | Excessive negative space | **In scope**, Phases A and B (72 × 76 % shell, proportional columns) |
| QOL-UI-003 | Text readability | **In scope**, Phase A (§4 ramp; rendering fixes) |
| QOL-UI-004 | Category sidebar width and button heights; Inventory 17 / 48 / 35 | Phase C (Inventory sub-pages), later approval |
| QOL-UI-005 | Larger item icons, slots and preview | Phase B for equipment slots and preview; Phase C for the Inventory grid |
| BUG-UI-001 (High) | Live viewport resizing, misalignment, overflow, clipping | **In scope**, Phase A for the shell and Phase B for Character; validated on the full set plus continuous resizing |
| BUG-UI-002 | Character page level / XP out of sync with the server and HUD | **In scope**, Phase B. Diagnose the data source at handoff; read the same authoritative progression the HUD uses |
| UI-D deferred | Character three-column layout with permanent slot positions | **Superseded by Rev 2.0:** information left, projection centre, equipment right (matches the CGA-02 r2 layout and the new concept) |
| UI-D deferred | Map mouse wheel also zooms the gameplay camera | Phase C (Map), or a separate bug pass; approved camera code is not changed without authorization |
| UI-E note | First-open blurriness | Investigated in Phase A (§4) |
| UI-B deferred | Remove the title-screen subtitle | Out of scope (entry screens); stays in #36 |
| #83 | Minimap direction follows the camera instead of the character | **Tracked separately** (HUD, not the System Menu); not in this scope unless the director includes it |

## 8. Decorative assets (UI Asset Library UIA-001 to UIA-014)

The concept sheet defines the package ("PNG, transparent, 9-slice ready"). **The PNG files themselves have not been received.** Native construction stands in where it matches the concept; uploads need director authorization. Assets are registered through the existing architecture:
- `Theme.Icons[name].Image` overrides (UI-A);
- `SystemMenu.ArcaneStyle` image slots;
- asset-manifest and registry entries per the asset pipeline.

No competing registry is created.

| ID | Asset (concept spec) | Use | Native stand-in until the PNG arrives | Fidelity without the PNG |
|---|---|---|---|---|
| UIA-001 | Main Frame (9-slice) | Outer arcane frame with spiked corners | Layered `UIStroke` + `UIGradient`, cut corners, diamond studs | Frame good; spiked corner filigree only approximated |
| UIA-002 | Title Crest (2048 × 512) | SYSTEM plaque, centred | Frames, diamonds and text | Approximate |
| UIA-003 | Panel Frame (9-slice) | Character / Equipment / sub-page panels | `UI.Panel` Cinematic variant | Good |
| UIA-004 | Panel Background (1024 × 1024) | Translucent obsidian surface texture | Theme gradient surface | Good (no texture grain) |
| UIA-005 | Nav Diamond (256 × 256) | Sigil base | Rotated frame + strokes | Good |
| UIA-006 | Nav Diamond Active (256 × 256) | Selected sigil glow | Glow strokes + gradient | Good |
| UIA-007 | Nav Icons (6 × 256) | Character, Inventory, Map, Quests, Social, Settings | Frame pictograms exist for Character and Map only | **Weak: needs the PNGs** |
| UIA-008 | Summon Circle (1024 × 1024) | Floor circle under the projection | None | **Needs the PNG** |
| UIA-009 | Rune Ring (1024 × 1024) | Rotating ring behind the projection | None | **Needs the PNG** |
| UIA-010 | Aura Particles (512 × 512) | Rising energy streaks / wisps | Pooled gradient frames | Approximate |
| UIA-011 | Equip Slot (256 × 256) | Slot frame | Angular frame (HUD / UI-A style) | Good |
| UIA-012 | Equip Icons (8 × 256) | Slot icons | Frame pictograms | **Weak: needs the PNGs.** The sheet shows 6 visible icons for 9 approved slots: Legs, OffHand and the Ring I / II pair need confirmation (D9) |
| UIA-013 | *Not shown on the sheet* | — | — | **Gap: confirm whether UIA-013 exists** |
| UIA-014 | Divider (1024 × 128) | Illuminated dividers | `Divider{Ornate}` + gradient | Good |
| — | Equipment silhouette | Body outline behind the slots | Not in the listed package | **Gap: confirm the source (part of UIA-003 / UIA-012, or a new asset)** |

**Roblox limitations:** ViewportFrames render no particles, no post-process bloom and no SurfaceGuis, so glow, aura and particles are drawn as 2D layers around the projection.

## 9. Discrepancies for director review

| # | Topic | Concept / directive | Approved standard | Proposed handling |
|---|---|---|---|---|
| D1 | Main title size | 30–32 px | Theme screen heading 36 (32–40) | Scoped System Menu override (31); Theme unchanged |
| D2 | Section heading size | 20–22 px | Theme section heading 24 (22–26) | Scoped override (21) |
| D3 | Secondary text size | 14–16 px | Theme supporting 14 (13–14) | Scoped override (15) |
| D4 | Transition timing | 150–200 ms | Theme panel open 0.30 s, close 0.20 s, selection 0.22 s | Scoped menu timings at 150–200 ms; Theme motion tokens unchanged |
| D5 | Footprint at small viewports | 72 × 76 % | UI-01: never shrink text into unreadability | Grow the shell below the compact breakpoint instead of shrinking text |
| D6 | Crimson token | — | `UI.Theme` `#8B1E3F` vs HUD `#9B1E3F` (open) | Not changed; the menu uses the theme value |
| D7 | Ring-only accessories | Ring I / Ring II | Generic accessory slots (D-02) | Labels only now; the restriction is a separately authorized backend change (§6) |
| D8 | Earlier UI-D layout note | Information left, equipment right | Issue #36 note: equipment left, information right | Rev 2.0 direction supersedes it (newer director instruction) |
| D9 | Equipment positions | Eight positions, two of which read as chest | Nine approved slots (MainHand, OffHand, Helmet, Chest, Hands, Legs, Boots, Ring I, Ring II) | Mapping in §3 Phase B: the upper-left tunic becomes Legs, an OffHand position is added below the silhouette, and the two ring positions are Ring I / II. **Needs director confirmation** |
| D10 | Palette sheet values | Abyss `#292849`; Ancient Gold "`#8EC77D`"; Light Text `#D5C4FF` | Theme Abyss `#292B49`, AncientGold `#E8C77D`, LightText `#E9EAFF` (Moonlight `#D5C4FF`) | Theme values kept; the sheet values read as typos or rounding (the art shows the theme gold) |
| D11 | Text sizing | "Responsive: TextScaled + automatic layout" | Directive §9: no blind TextScaled; UI-01 readable minimums | Fixed type ramp with constraints; TextScaled only for isolated labels that must fit a fixed box |
| D12 | Illustrative values | Swordsman class, rename pencil, sample stats and quest | No fabricated data; no class at creation (binding CGA-03B correction); no approved rename feature | Live data only; "No class" until a class is earned; pencil omitted unless a rename feature is approved |
| D13 | Window structure | Separate floating "SYSTEM" windows for Inventory, Map and Quests | Directive: one centred menu with categories and sub-pages | Sub-pages inside the single menu |
| D14 | Title crest position | Drawn slightly off-centre | **Director amendment 2026-12-03:** centred on the menu | Centred within 1 rendered pixel; audited |
| D15 | Selected sigil in the concept | Character page shown while the Quests sigil glows | Directive: only the current category glows | The selected category's sigil glows; nothing else |

## 10. Unavailable or unsupported features (shown as unavailable, never faked)

- Class: "No class" until a class is earned in-game (binding CGA-03B correction).
- Skills: no class abilities yet (CGA-04 / 05). The existing combat and movement reference stays.
- Completed quests: the UI-D record says QuestService does not send turned-in quests; re-verify at handoff.
- Track on Map: quests have no authoritative map coordinates yet, so it stays unavailable until they exist.
- Friends, Party and Guild systems: not implemented, so they stay as placeholders.
- Map Layers and illustrated map art: absent (`MISSING_DOCUMENTATION.md`).
- Equipment stats: displayed, not applied to gameplay, until the director enables them.

## 11. Handoff checklist (run before any edit)

1. The lock names UI Development; the director instruction for UI-D Rev 2.0 implementation is confirmed.
2. Record the Studio version, fingerprint and script count; take a recovery save.
3. Verify against the actual source:
   - `MenuConfig` / `MenuView` / `MenuController` / Pages after CGA-03 and CGA-03B;
   - `ItemConfig.AccessorySlots` and the accessory definitions;
   - the BUG-UI-002 data source;
   - QuestService completed-quest data;
   - the HUD quest-tracker state API.
4. Obtain the individual UIA PNG files (§8); confirm UIA-013 and the silhouette source; register the concept in `docs/concept-art/` once the director confirms it may be public; get upload authorization for the textures.
5. Director confirmation of the equipment-position mapping (D9).
6. Baseline screenshots of the current menu for the before / after comparison.

## 12. Hold status and deferred backlog (2026-12-03)

**Working baseline:** EVN-UID2-b01 r3 / v296 / `9d5eba38` (147 scripts). Recovery: r2 v285 / `a5018bb0`; r1 v273 / `3cc51772`; CGA-03B r3 v267 / `43aead40`.

**Implemented and preserved (r3):**
- 66 × 80 % shell; nine-sliced section-frame outer frame with an orbiting border highlight that clears the crest, close button and navigation;
- navigation bar with six sigils, thin divider, transparent section frames;
- procedural summoning system: rear rune ring and perspective floor circle from one rune specification, synchronised spin and illumination, sparks, motes and feet glow; reduced motion supported;
- Character page: 29 / 40 / 31 columns, pinned Detailed Stats, character preview with constant camera through equipment changes, rotation;
- close button 62 units anchored to the frame interior; responsive sub-tab widths;
- the earlier QOL-UI-001 to 003, BUG-UI-001 and BUG-UI-002 fixes.

Deferred UI-D Rev 2.0 work (preserved for resumption; each item needs a new director instruction):
- **Remaining page redesigns:** Inventory (seven sub-pages; QOL-UI-004 sidebar and button sizing, QOL-UI-005 grid icon and slot sizes), Map (including the mouse-wheel camera-zoom bug), Quests, Social, Settings. These currently show the UI-D v1 content inside the Rev 2.0 framework.
- **Aesthetic refinements:** any further frame, orbit, summoning-system, typography or animation polish; the D9 equipment-slot positions (still provisional); possible reuse of the registered but unused floor-circle and aura artwork.
- **Mobile and device development:** touch layout, controller navigation, real-device performance and memory, phone and tablet aspect ratios.
- **Outstanding defects and validation:**
  - Inventory text renders at 8.25 px at 1280 × 720 (pre-existing; fixed only with the Inventory redesign);
  - the Character list scrolls at 1280 × 720 (Gold below the fold; scrolling by design, to revisit with the page pass);
  - physical controller, mobile and real-device validation not done;
  - independent verification of r3 not established;
  - remaining #36 items not folded into the first milestone (UI-B title-screen subtitle);
  - known test residuals outside UI: ItemSystemLiveTests P3 (order-dependent; passes alone) and CombatCP2Tests C2-07b (#86).
- **Resume point:** open Studio only after the lock records a transfer to UI Development; verify fingerprint `9d5eba38` (or a later recorded baseline) first; local evidence and the asset manifest (UID-R2-ASSETS-r3) are in the local project folder `Development/Phase Reports/UI-D Rev 2.0 Arcane Manifestation/` and `Assets/UI/SystemMenu_R2/`.
