# Accessibility, Low-Data and Preflight

Designs that more people can read and use, on any phone, any connection, and in print. Treat these as part of quality, not extras.

```
Design ─► Contrast + size ─► Text alternatives ─► Variants (large print, low data) ─► Preflight ─► Deliver
```

## 1. Readability basics

| Check | Target |
| :--- | :--- |
| Text contrast | 4.5:1 for body text, 3:1 for very large text and graphics that carry meaning |
| Size | Screen body 16 px or larger. Print body 10 pt or larger. Posters readable at the intended distance |
| Colour alone | Never the only signal. Add a label, icon or position |
| Line length | 45 to 75 characters |
| Line height | About 1.4 to 1.6 for body text, more for Tamil, Hindi and other scripts with stacked marks |
| Fonts | Avoid thin weights for small text. Avoid all caps for long text |
| Motion | Respect reduced motion. No flashing more than three times per second |
| Touch targets | At least 44 px |

## 2. Text alternatives

| Piece | Provide |
| :--- | :--- |
| Image on a page | `alt` text describing what is shown, empty `alt` for pure decoration |
| Poster or card shared as an image | A **caption** with the full text, since chat apps cannot read text inside images |
| Diagram | A one to three line description, and the structure in text form |
| Gallery | Short captions or alt text per image, from the user's words |
| QR code | A short link written next to it |
| Resume | Real text in the PDF with a sensible reading order |

Do not guess names or relationships from faces. Ask the user for names.

## 3. Variants

| Variant | When | What changes |
| :--- | :--- | :--- |
| **Large print** | Elders, notices, community events | Body 14 pt or larger, higher contrast, simpler layout, fewer effects |
| **High contrast** | Low-vision users | Dark text on plain light, or the reverse, no patterns behind text |
| **Low data** | Weak connections | No web fonts or use one, images under about 150 KB, no autoplay motion, text-first layout |
| **Plain text** | Forms, email, screen readers | The same facts as simple text |
| **Dark mode** | Screens | Re-map the palette, re-check contrast and images |

Offer a large-print version for notices and invitations that elders will read.

## 4. Language and scripts

| Rule | Detail |
| :--- | :--- |
| Set the language | `lang` on the page, and on each block of a different language |
| Script fonts | Use a font that covers the script, and test a real line of text |
| Line breaks | Check that words and conjuncts are not split badly |
| Bilingual layouts | Same hierarchy in both languages, neither one a tiny afterthought |
| Native review | Say that text in another language should be checked by a fluent speaker |

## 5. Print preflight

Before sending anything to a printer:

| Check | Pass when |
| :--- | :--- |
| Size | Matches the printer's template |
| Bleed and safe area | 3 mm bleed unless told otherwise, text inside the safe area |
| Resolution | Images at or near 300 dpi at final size, low ones flagged |
| Fonts | Embedded or outlined |
| Colour | Printer's colour requirement checked, proof requested for important jobs |
| Text | Spelling, names, dates and numbers read twice |
| Contrast | Passes when printed, not only on screen |
| Fold and cut marks | Labelled, and not printing unless asked |
| QR | Scans from the printed size |

## 6. Per-skill checks

| Skill | Add these checks |
| :--- | :--- |
| Website | Headings in order, one `h1`, labels on links, keyboard reachable, skip link on longer pages, reduced motion |
| Poster | Distance test, caption text for the image version, large-print variant for notices |
| Card | Small text at real size, caption for the image version |
| Resume | Copy test, reading order, no text in images, links readable |
| Photo album | Captions or alt text, faces not cut, consent |
| 3D gift | Flat view and keyboard rotation for the 3D page, text description of the item |
| Diagram | Text description, not colour-only, labels not abbreviated beyond the audience |

## 5a. Report it

In the reply, add one line when it matters, for example: "Added a caption with the full text and a large-print version for elders."
