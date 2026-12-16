---
name: doeazy-3d-gift
description: Designs personalised gift items with a 3D look from a short chat prompt - gift boxes, mugs, photo cubes, keychains, name plates, cake toppers, greeting pop-ups, phone cases and similar - as an interactive 3D preview page, a flat print template (dieline), or a printable 3D model file. Use when the user wants a custom gift, a product mockup, or a rotating 3D card. Works with no upload to any service. Follow doeazy-design-core first.
license: MIT
metadata:
  version: "0.2"
---

# Doeazy 3D Gift (v0.2)

Design a personal gift, show it in 3D, and give the user files they can use. Follow [`doeazy-design-core`](../doeazy-design-core/SKILL.md) for the method, safety rules and export steps.

```
Prompt ─► Gift type ─► Brief ─► Choose outputs ─► Design the artwork ─► Build 3D / template / model ─► Check ─► Export
```

## 1. Three kinds of output

| Output | What the user gets | Needs |
| :--- | :--- | :--- |
| **Flat artwork and template** | Print file or dieline for a box, mug wrap, card, cube net | Nothing but a browser and a printer or a vendor |
| **Interactive 3D preview** | One HTML page that rotates with drag or touch, light weight | A modern browser |
| **Printable 3D model** | A mesh file (STL, 3MF or OBJ) for 3D printing | A printer or a print service |

Offer the one that fits, and the others as extras. For a first answer, pick the flat template plus a 3D preview.

## 2. Gift types

| Gift | Output ideas | Notes |
| :--- | :--- | :--- |
| Gift box with a lid | Dieline plus a box preview | Choose a standard box shape, ask for inside size |
| Mug | Wrap artwork plus a cylinder preview | Standard 11 oz wrap size varies by vendor, ask for the template |
| Photo cube or lamp panels | Cube net plus a rotating cube | Four to six photos, one per face |
| Keychain or tag | Flat shape with a hole plus a thick-extrusion preview | Keep stroke details thick enough to print |
| Name plate or desk sign | Extruded text on a base | Pick a bold, simple font |
| Cake topper | Flat cut-out shapes with a stick | For laser cut or print and cut, check the vendor |
| Pop-up greeting card | Flat layers and fold lines | Few layers, clear fold marks |
| Phone case or sticker | Vendor template artwork | Always use the vendor's template for the exact model |
| Calendar or lithophane-style photo | Flat artwork, or a printable relief model | Lithophanes need special print settings |

If the product is not on the list, state the nearest shape and ask for the maker's template.

## 3. Facts to collect

| Always | Often |
| :--- | :--- |
| Gift type and recipient's relation (not a real name unless given) | Size, vendor, material |
| Occasion and tone | Photos, logo, short message, name |
| Output wanted (print file, preview, 3D print) | Colours and style |

Ask for photos with a quality tip, and ask for the **vendor's template or dieline** whenever the item will be produced by a print shop. Never guess dimensions for a branded product.

## 4. Design the artwork

Apply [visual-language](../doeazy-design-core/references/visual-language.md). Item-specific rules:

| Item | Rule |
| :--- | :--- |
| Wrap or curved surfaces | Keep important content away from seams and where the handle or edge hides it. Repeat or extend the pattern across the seam |
| Box | One face is the hero, other faces carry pattern or a small mark |
| Cube | Each face stands alone but shares palette and style |
| Small items | Fewer details, thicker lines, larger type |
| Photos | Choose images that survive a small crop, check resolution at the physical size |
| Text | Short. Check legibility at the real size, not on screen |

## 5. Interactive 3D preview (web)

Goal: a light, fast page the user can spin on a phone.

| Choice | Guide |
| :--- | :--- |
| Method | Prefer CSS 3D transforms for boxes, cubes and cards. Use a small WebGL library for curved or modelled items, and only when needed |
| Weight | Keep the page small. A library for one object is a cost, so justify it |
| Controls | Drag or touch to rotate, buttons for front, back and top, a reset button |
| Defaults | A gentle auto-rotate that stops on interaction |
| Accessibility | Show a flat view too, keyboard rotate buttons, a text description of the item, respect reduced motion |
| Lighting | Soft shading and a floor shadow, no heavy effects |
| Fallback | If 3D fails, show the flat artwork |
| Assets | Local files only, no third-party scripts |

CSS cube starter:

```html
<div class="scene"><div class="cube">
  <div class="face front">Front</div><div class="face back">Back</div>
  <div class="face right">Right</div><div class="face left">Left</div>
  <div class="face top">Top</div><div class="face bottom">Bottom</div>
</div></div>
```

```css
.scene { width: 240px; height: 240px; perspective: 800px; margin: auto; }
.cube { width: 100%; height: 100%; position: relative; transform-style: preserve-3d; animation: spin 14s linear infinite; }
.face { position: absolute; inset: 0; display: grid; place-items: center; backface-visibility: hidden; }
.front  { transform: translateZ(120px); }
.back   { transform: rotateY(180deg) translateZ(120px); }
.right  { transform: rotateY(90deg)  translateZ(120px); }
.left   { transform: rotateY(-90deg) translateZ(120px); }
.top    { transform: rotateX(90deg)  translateZ(120px); }
.bottom { transform: rotateX(-90deg) translateZ(120px); }
@keyframes spin { to { transform: rotateY(360deg); } }
@media (prefers-reduced-motion: reduce) { .cube { animation: none; transform: rotateY(-25deg) rotateX(-15deg); } }
```

Replace the spin with pointer-driven rotation when the user needs control.

## 6. Flat print templates

| Rule | Detail |
| :--- | :--- |
| Dieline | Cut lines, fold lines and bleed on separate, clearly labelled layers or colours |
| Units | Millimetres, with the stated size on the file |
| Safe area | Keep text and faces inside the safe margin and away from folds |
| Tabs and glue | Show them and keep artwork off glue areas |
| Vendor first | If the vendor has a template, use it exactly and say so |
| Marks | Cut and fold lines must not print unless the vendor asks for them |

Export steps: [print-and-export](../doeazy-design-core/references/print-and-export.md).

## 7. Printable 3D models

Only when the user wants a physical 3D print.

| Rule | Detail |
| :--- | :--- |
| Format | STL or 3MF are the most widely accepted. OBJ for colour or textured models |
| Units | State them (millimetres is usual) |
| Walls | At least about 1 mm for small items, thicker for stronger parts (check the printer) |
| Details | Keep text at least about 1 mm tall in relief and about 0.6 mm stroke, check the printer's nozzle |
| Overhangs | Avoid steep overhangs, or tell the user to add supports |
| Watertight | The mesh must be closed, with no holes or flipped faces |
| Size | State the final size and print time estimate only if you can compute it |
| Test | Recommend a small test print or the print service's checker |

If the assistant cannot generate a mesh reliably, provide a parametric description or an OpenSCAD-style script the user can run, and say that it needs checking before printing. Never claim a model is print-ready without a check.

## 8. Quality checks

| Check | Pass when |
| :--- | :--- |
| Dimensions | Match the vendor template or the user's stated size |
| Fit | Artwork covers every face and the seam is hidden or intentional |
| Legibility | Text readable at the physical size |
| Resolution | Photos sharp at the real size |
| 3D page | Rotates smoothly on a phone, works with touch and keyboard, has a flat fallback |
| Weight | Page stays light, no third-party scripts |
| Model | Closed mesh, sensible walls, stated units |
| Labels | Cut and fold lines labelled and not printed by accident |

## 9. Smart extras to offer

- A matching **card or tag** (see `doeazy-card`).
- A **poster** or **social post** announcing the gift (see `doeazy-poster`).
- A **photo cube** or **album** from the same photos (see `doeazy-photo-album`).
- A **packing note** with size and fold steps.
- A **second colourway**.

## 10. Follow-ups

| They say | Do |
| :--- | :--- |
| "Change the photo on one face" | Replace that face, keep the others |
| "Make it bigger" | Rescale, re-check detail thickness and resolution |
| "Another gift type" | Reuse the artwork and palette on the new shape |
| "Make it printable in 3D" | Switch to the model path, apply section 7 |
| "Make it for a vendor" | Ask for the vendor's template and refit |

## 11. Safety, 3D-gift-specific

- No product that mimics a trademarked brand, character or logo the user does not own.
- No items meant to harm (weapons, parts that defeat safety features), and no replicas of keys, locks or IDs.
- Food-contact items (mugs, toppers, cutters) need food-safe materials. Say so and do not claim safety.
- Small parts are a choking hazard for young children. Warn when the gift is for a child.
- Do not claim a model prints correctly until it has been checked.

## Shared references

- Three directions and critique: [design-directions](../doeazy-design-core/references/design-directions.md)
- Kits and matching pieces: [design-kit](../doeazy-design-core/references/design-kit.md)
- Channel sizes and share previews: [share-channels](../doeazy-design-core/references/share-channels.md)
- Accessibility, variants, print preflight: [accessibility](../doeazy-design-core/references/accessibility.md)
- Starting points: [use-case-catalogue](../doeazy-design-core/references/use-case-catalogue.md)
