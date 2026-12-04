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
| WPN-203 | Void Reaver Dagger (dual, Transcendent): 4.00 studs (handle 1.20, blade 2.80), width 0.82, thickness 0.26; 3000 tris per dagger | Combined Stage A + B geometry submitted 2026-12-02, pending; 1410 tris per dagger; dimensions verified; handle section versus R15 hand depth open (D-1); grip orientation open (D-2) |
## Armor
ARM-001–006 concept stage; final fit blocked. Proposed rigid modular 3D geometry on individual R15 segments, shared skeleton A/B, future deformable fabric, hair/helmet compatibility and joint clearance. Distinct silhouettes, not reskins. Five logical armor slots head/chest/hands/legs/feet proposed; 6000 tris per set, 1200 per mesh, up to 2048 atlas subject to existing asset standards reconciliation. Removable helmets; cosmetic visibility rules pending. Use asset palettes, clean UVs, documented color spaces and no unnecessary emission.

### ARM-203 Void Reaver Set (Assassin, Transcendent)

- Combined Stage A + B geometry with WPN-203 submitted 2026-12-02; Stage B r1 not approved, r2 rejected, r3 + r3.1 reviewed (targeted refinement requested); r4 geometry refinement; breastplate reconstruction r5 (unified continuous torso shell, EVN-EQP-STD-002 Rev 1.2); final geometry refinement r6; r7 belt attachment (one Chest item: breastplate + 360 deg belt as two rigid parts); r8 ridged shoulder cap; r9 level arm bands + pauldron wrap; r10 360 deg pauldron layers; **r10 accepted 2026-12-03 as the development baseline with deferred revisions (#106); collection on indefinite director hold** (no Stage C, revisions, exports or integration).
- **Director exception (2026-12-03):** fitted torso side armour for ARM-203 overrides the zero-clearance rule above; the concealed at-rest overlaps with the arms (≤ 0.031) are recorded.
- Budget 9,500 tris (≤ 1,800 per piece); Stage B r7 16 meshes (hood + full fitted mask shell; unified breastplate including the back and top; 360 deg belt), 9,452 tris; slots Helmet / Chest / Gloves / Legs / Boots; shared 2048 master / 1024 runtime atlas planned.
- Built to [EVN-EQP-STD-002](EVN-EQP-STD-002.md) (supported, connected construction) and the strict T-pose rules; no inner-thigh geometry; strict T-pose with no helmet contact.
- Colour variants VOID_PURPLE (default), CRIMSON_SHADOW, AZURE_REAVER, SOLAR_ECLIPSE share geometry and UVs (proposed values; Stage C).

### ARM-001 status and armour production rules (director decisions, 2026-12-02)

**ARM-001 Swordsman Recruit Set:**
- Rev 1.4 geometry and Stage C materials / textures: **director-approved**.
- Movement envelope accepted for Blender asset completion only. The set is **not clipping-free**; its remaining movement defects are preserved for production animation and Roblox integration validation.
- Final inventory icons: five icons (Helmet, Chest, Hands-slot bracers, Legs, Boots) **director-approved** 2026-12-02 as delivered, including the existing lighting, highlights and bracer framing. Masters are kept locally; not uploaded or registered.
- Export, import, upload, production animation, Roblox integration and runtime validation: pending.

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
- **Hands / Gloves (director amendment 2026-12-02).** Retain the existing Gloves equipment slot as the single Hands category for gloves, gauntlets and bracers. Preserve the existing schema key and slot count; ARM-001 bracers occupy this slot, with the approved glove body texture unchanged. Development must verify item/icon mapping before registration (#52). No additional slot or locked asset revision authorized.
- **Inventory icons.**
  - Follow Development's EVN-ICON-r1 master standard: 512 × 512 transparent PNG; fixed orthographic three-quarter framing and three-point lighting; nothing baked in.
  - Render from the approved models only.
  - Use mannequin-supported presentation where armour would show open inner geometry.
  - No AI-generated replacement artwork.
  - One icon per actual approved inventory item.
## Production roadmap
A concept approval; B modeling/texturing; C standardized rig compatibility; D final weapon approval; E combat design approval (CGA-03A; COMBAT-001 Rev 2.1 director-approved 2026-12-02); F combat prototype validation; G animation specifications; H production animations; I armor compatibility; J Roblox combat integration; K gameplay approval. Existing WPN-001 internal Stage C means materials, not roadmap gate C. Continue approved sword work only; no environment restart, production combat animations, import or publication without approval. Swordsman first reference implementation.
Track separately concept approved, model completed, texture completed, rig compatibility verified, final asset approved, animation completed, Roblox integrated, gameplay validated. Preserve source checkpoints; deliver blend, FBX after authorized export, textures, manifest, previews and QA report. Asset team owns models/appearance and future approved animations; Development owns rig, equipment system, animation playback, combat, hit/damage validation and integration. Both use same approved rig. Master gameplay roadmap remains authoritative.
