# EVN-EQP-STD-001 — Equipment production standard
Revision 1.1 — CGA-01 coordination, 2026-12-02. Rig stabilization and proposed armor architecture pending director approval.

## Director clarification — rounded R15 head (2026-12-03)
The Director confirms the character head changed from blocky to rounded. The rounded classic R15 head is the authoritative target for future asset fitting, not the obsolete blocky head proxy. This is a geometry change as well as the previously reported CGA-03B face/hair correction (r3 v267, fingerprint 43aead40). Development reports unchanged head dimensions, attachments, wrap cage, body proportions, joints and animation contracts; exact rounded mesh and Blender parity are not independently verified. Development must supply the current authoritative head/rig reference to Asset and Animation Production, with revision identification and fit evidence. Revalidate ARM-001 and ARM-002 helmets on non-destructive copies; use the rounded reference for ARM-003–006 hoods, masks and helmets. Hold new headwear fitting until reference synchronization; no automatic remodelling, source unlock, Guardian hold release, Studio edits or export authorized. Preserve prior checkpoints and record fit defects separately. This clarification does not grant final CGA-03B acceptance.

## Reference
EVN-CGA01-b01 / Studio v165 / fingerprint 98b55758 (reported by Development). Standardized blocky R15, height 5.64 studs; armored clearance reference 6.20 studs. Supersedes 5.18–5.20-stud proxy. Do not scale weapons automatically. Await validated Blender rig with exact dimensions, skeleton/rest transforms, grip, armor, hip/back stow, helmet/hair attachments, clearance envelopes and scale/axes. Do not invent coordinates or finalize fit.
## Weapons
Preserve concepts, IDs, palettes, tier distinctions. Existing weapon budgets: 400–3000 tris per asset subject to stricter individual limits; 512–1024 textures, one SurfaceAppearance, 1–3 meshes, massless/no collision. Required Grip, TrailBase, TrailTip metadata for sword; other weapon-specific points subject to validation. WPN-001 4.98 studs, 1334 tris, Stage A/B approved, Stage C authorized, opposite-side two-hand grip candidate only. Prior attachment and pose measurements provisional; no geometry change unless justified. Swordsman dedicated two-handed longsword. Revalidate proportions, handle, grip, pivot, stow, body/armor clipping and hand compatibility.
| Asset | Target | Status |
|---|---|---|
| WPN-001 | 4.5–5 studs; 2000 tris max | Model approved; textures pending verification; rig fit pending |
| WPN-002 | sword 3–3.5 studs; 2400 tris combined | Concept; offhand fit pending |
| WPN-003 | 1.8–2.3 studs each; 2000 tris combined | Concept; dual grip pending |
| WPN-004 | 3.8–4.2 studs; 1400 tris | Concept; hand fit pending |
| WPN-005 | 3.8–4.2 studs; 1800 tris | Concept; bow hand fit pending |
| WPN-006 | 3.6–4 studs; 1400 tris | Concept; grip fit pending |
## Armor
ARM-001–006 concept stage; final fit blocked. Proposed rigid modular 3D geometry on individual R15 segments, shared skeleton A/B, future deformable fabric, hair/helmet compatibility and joint clearance. Distinct silhouettes, not reskins. Five logical armor slots head/chest/hands/legs/feet proposed; 6000 tris per set, 1200 per mesh, up to 2048 atlas subject to existing asset standards reconciliation. Removable helmets; cosmetic visibility rules pending. Use asset palettes, clean UVs, documented color spaces and no unnecessary emission.

### ARM-001 status and armour production rules (director decisions, 2026-12-02)

**ARM-001 Swordsman Recruit Set:**
- Rev 1.4 geometry and Stage C materials / textures: **director-approved**.
- Movement envelope accepted for Blender asset completion only. The set is **not clipping-free**; its remaining movement defects are preserved for production animation and Roblox integration validation.
- Final inventory icons: five icons (Helmet, Chest, Hands-slot bracers, Legs, Boots) **director-approved** 2026-12-02 as delivered, including the existing lighting, highlights and bracer framing. Masters are kept locally; not uploaded or registered.
- Export, import, upload, production animation, Roblox integration and runtime validation: pending.
- **Rev 1.5 (director-approved 2026-12-03):** helmet-only refit to the EVN-RIG-R15-r2 rounded head, with the face opening raised so the eyes and mouth are fully visible. 1,174 tris. Rounded head only. Three-slot grouping approved (Helmet / Chest / Legs, independent meshes). UV clean-up done and three-slot Stage D Rev 1.5 package exported for review 2026-12-03; final three-slot icons Director-approved 2026-12-03; package verified (PASS with findings); complete package and CGA-04 handoff Director-approved 2026-12-03. Rev 1.4 is preserved.
- **Rev 1.6 belt coverage correction (Director-approved 2026-12-03):** the belt covered only the front and back of the lower torso (originating in the Blender model). It is corrected in a separate Rev 1.6 working copy: the belt is corner-wrapped to the torso contact planes with no new triangles, and the Chest-owned lower-torso body appearance gains a leather belt band over the belt's height, giving continuous 360° coverage. Rev 1.5 sources and the approved package are preserved. Stopped before export, icon updates and Studio integration.
- **Rev 1.6 rounded helmet (Director-approved 2026-12-03):** Rev 1.5 had moved only the helmet liner onto the rounded head; the outer shell, brow band and cheek guards kept their cube-head size, leaving large gaps (up to about a third of a stud at the corners and front) and a tall crown. On Director direction the helmet is rebuilt as a rounded shell that follows the rounded head profile, with an even gap of about 0.03 all round. The visor is lowered and the bottom is a straight skirt that does not hug the jaw. It stays within budget (1,096 triangles), eyes and mouth stay fully visible, and the rest and core poses are clean. A few small head-motion contacts with the chest plates are deferred to production animation.
- **Stage D Rev 1.6 package (Director-approved 2026-12-03; supersedes Rev 1.5):** the Helmet icon is re-rendered to the unchanged icon standard; the Chest and Legs icons are kept (the belt change is not visible at icon size). Three FBX files, 33 MeshParts, 5,424 triangles; only the helmet and belt differ from Rev 1.5, and the texture maps change only inside the new helmet's area. The Rev 1.5 package is kept as an archived checkpoint. Not imported, uploaded or registered.
- **Rev 1.7 Valorbound Helmet (Stage A Director-approved 2026-12-04; Stage B geometry Director-approved as is 2026-12-04; materials not yet authorized):** a helmet redesign from the Director's concept, in a separate revision; Rev 1.6 stays current.
  - **Approved decisions:** hybrid fit (front, sides and back hug the head; only the crown is lifted); rim at 4.50 with a rear flare of at most 0.06; gold trim on the helmet; display name "Valorbound Helmet" (the id stays ARM-001_HELMET); material regions in one atlas; the concept's steel tone; about 1,000 triangles.
  - **Stage B:** 1,036 triangles. The cheek guards are part of the shell; the trim solids are seated on the shell's facet planes, with no visible gap.
- **Rev 1.8 Valorbound Chestplate (Stage A and Stage B Director-approved 2026-12-04; separate revision Rev 1.8):** a Chest redesign from the Director's concept, built from scratch (no existing chest meshes, UVs or maps reused); the current Chest item stays approved.
  - **Scope:** breastplate, backplate, pauldrons, bracers, belt, plus glove and undersuit appearance. Hanging waist cloth and tabards are excluded. Target 2,200 triangles.
  - **Director decision: every plate follows the encircling-component 360° standard below.** This covers the belt, breastplate, backplate, pauldron mounting bands and bracers. At rest the arms hang flush against the torso sides, so the geometry wraps to the corners and the remaining arc is completed by Chest-owned body appearance in each component's own material.
  - **Director change after Stage B approval (2026-12-04): real side plates.** The cuirass now carries steel side plates on the torso sides, joined to the breastplate and backplate on all sides, so all four cuirass faces are geometry. The Director accepted that they meet the arms, which rest flush against the torso sides at rest (recorded defect, up to 0.031 studs). The side plates were Director-approved 2026-12-04. The belt and pauldron mounting bands keep the appearance completion on their contact faces.
- **Rev 1.9 Valorbound Greaves (Stage A and Stage B Director-approved 2026-12-04; separate revision Rev 1.9):** a Legs redesign from the Director's concept, built from scratch. The one Legs item includes the thigh guards, knee guards, greaves and boots.
  - **360° straps:** the thigh, knee and calf straps, greave and boot wrap the front, outer side and back to end caps just short of the inner-leg contact plane (the legs touch at the centre line). The inner arc is completed by Legs-owned body appearance in each component's own material, so strap coverage is continuous through 360°.
  - No inner-thigh armour geometry and no hanging cloth. Target at most 1,800 triangles; built at 1,400.
- **Valorbound set Stage C/D (Rev 2.0, Director-approved 2026-12-04):** the three items share one 1024 atlas at 85 px/stud. Body appearance owned by a slot (inner arcs, navy under-layer, hip panels) is delivered as a per-body-part specification in the package manifest: base colour, bands with heights relative to the body-part centre, a face condition, and panels with borders.
- **Rev 2.1 closed belt and body textures (awaiting Director review, 2026-12-04):** the Valorbound belt is one closed loop around the lower torso, following the encircling-component 360° standard; its sides pass into the resting arms like the accepted side plates. The body appearance is delivered as Shirt / Pants templates in the classic layout, alongside the manifest specification.

**Rules for all armour sets, established from ARM-001:**
- **Coverage hierarchy.** Use steel on suitable segment surfaces, leather where plates would restrict movement, and quilted underarmour at articulation zones.
- **No rigid geometry bridges a joint.**
- **Zero-clearance contact faces** on the standardized R15 (inner arms ↔ torso sides, inner legs) are completed through the equipment-controlled body appearance, never by armour interpenetrating at rest.
- **Texturing.**
  - Uniform texel density.
  - Checker-grid QA from six or more views.
  - Directional fabric patterns projected per face plane.
  - Bake margin below half the minimum UV island gap.
  - Palette and PBR ranges validated from the baked maps.
- **Three equipment slots (director decision 2026-12-03, supersedes the Hands / Gloves amendment below).** Helmet / Chest / Legs logical slots. Bracers, gauntlets and other forearm pieces belong to Chest, and boots and greaves to Legs; the glove look is an equipment-controlled body texture. Each MeshPart stays independent on its own R15 body part. Development reconciles the schema, catalogue and persistence mapping under #52 before registration.
- ~~**Hands / Gloves (director amendment 2026-12-02).** Retain the existing Gloves equipment slot as the single Hands category for gloves, gauntlets and bracers. Preserve the existing schema key and slot count; ARM-001 bracers occupy this slot, with the approved glove body texture unchanged. Development must verify item/icon mapping before registration (#52). No additional slot or locked asset revision authorized.~~ *Superseded 2026-12-03.*
- **Encircling components: continuous 360° coverage (director standard, ARM-001 Rev 1.6, 2026-12-03; permanent, all future sets).**
  - Every component that encircles a body segment (belts, arm bands, bracers, leg straps, boot cuffs, sleeves, trousers) covers the segment continuously: front, sides, rear and corners. No exposed side, abrupt end or floating segment.
  - Geometry wraps every face it can occupy, at constant thickness. At a zero-clearance contact face it runs to the corner and stops just short of the contact plane, with a flat end cap. It never sits on or through a contact plane and never bridges a joint.
  - Where geometry is unsuitable, the remaining arc is completed by the equipment-controlled body appearance, in the component's material, colour and height band, owned by the item's slot, and recorded in the Development handoff.
  - Gate before export: a per-face wraparound coverage audit, plus front, rear, left, right, three-quarter and elevated renders. An uncovered face blocks export.
  - Defects found in other components are reported before those components are modified.
- **Head-worn equipment (director direction 2026-12-03).**
  - Fit to the EVN-RIG-R15-r2 rounded head, with at least 0.020 clearance.
  - Face openings must leave the eyes and mouth fully visible, with margin. Measure from the front, both three-quarter views, above and below, and report before and after.
  - Hide hair unless the hair volumes are covered.
  - After any reshaping, re-check texel density against the approved UVs.
- **Inventory icons.**
  - Follow Development's EVN-ICON-r1 master standard: 512 × 512 transparent PNG; fixed orthographic three-quarter framing and three-point lighting; nothing baked in.
  - Render from the approved models only.
  - Use mannequin-supported presentation where armour would show open inner geometry.
  - No AI-generated replacement artwork.
  - One icon per actual approved inventory item.
## Production roadmap
A concept approval; B modeling/texturing; C standardized rig compatibility; D final weapon approval; E combat design approval (CGA-03A; COMBAT-001 Rev 2.1 director-approved 2026-12-02); F combat prototype validation; G animation specifications; H production animations; I armor compatibility; J Roblox combat integration; K gameplay approval. Existing WPN-001 internal Stage C means materials, not roadmap gate C. Continue approved sword work only; no environment restart, production combat animations, import or publication without approval. Swordsman first reference implementation.
Track separately concept approved, model completed, texture completed, rig compatibility verified, final asset approved, animation completed, Roblox integrated, gameplay validated. Preserve source checkpoints; deliver blend, FBX after authorized export, textures, manifest, previews and QA report. Asset team owns models/appearance and future approved animations; Development owns rig, equipment system, animation playback, combat, hit/damage validation and integration. Both use same approved rig. Master gameplay roadmap remains authoritative.
