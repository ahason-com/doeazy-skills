---
name: doeazy-card
description: Designs greeting cards, invitation cards, thank-you cards, business and visiting cards, name tags, gift tags, event tickets and passes from a short chat prompt, as print-ready or screen-ready files (SVG, HTML to PDF, PNG). Use for birthday, wedding, festival and thank-you cards, digital invitations for WhatsApp, and business cards. Works with no upload to any service. Follow doeazy-design-core first.
license: MIT
metadata:
  version: "0.2"
---

# Doeazy Card (v0.2)

Small format, big feeling. Follow [`doeazy-design-core`](../doeazy-design-core/SKILL.md) for the method, safety rules and export steps. This file adds what is specific to cards.

```
Prompt ─► Card type + size ─► Brief ─► Front / inside / back plan ─► Build ─► Check ─► Export ─► Matching set
```

## 1. Pick the card type and size

| Card | Typical size | Sides | Notes |
| :--- | :--- | :--- | :--- |
| Greeting (print) | 5 × 7 in or A6 folded | Front, inside left, inside right, back | Fold line, inside message |
| Invitation (print) | A6, A5 or 5 × 7 in | Front and back | Facts on one clear side |
| Digital invitation | 1080 × 1350 px or 1080 × 1920 px | 1 to 3 swipe frames | Made for WhatsApp, text kept large |
| Thank-you card | A6 or 4 × 6 in | Front and back | Short note, room for a handwritten line |
| Business card | 90 × 50 mm, 85 × 55 mm, or 3.5 × 2 in | Front and back | Follow the user's region |
| Name tag or badge | 90 × 55 mm or A6 | One side | Name very large |
| Gift tag | About 50 × 90 mm | One side | Punched hole area clear |
| Event ticket or pass | About 150 × 60 mm or 210 × 70 mm | Front and stub | Notched edge, QR |

Sizes and bleed: [print-and-export](../doeazy-design-core/references/print-and-export.md). If unclear, assume digital 4:5 for personal cards and 90 × 50 mm for business cards, and say so in **Assumed**.

## 2. Facts to collect

| Card | Needs |
| :--- | :--- |
| Birthday | Name, age (if wanted), tone, date and place if it is an invite |
| Wedding or engagement | Names, date, place, family wording (as the user gives it). Never invent ceremonies or rituals |
| Festival or greeting | Occasion, sender names, language |
| Thank-you | Who, for what, one personal line |
| Business card | Name, role, company, phone, email, web, address (as many as the user wants) |
| Ticket or pass | Event, date, place, holder or tier, QR link |

Ask for a short personal message and for photos or logos with a quality tip. Language and script follow the user (bilingual is fine, check font coverage).

## 3. Layout and content plan

### Greeting and invitation

| Side | Content |
| :--- | :--- |
| Front | One strong image or motif and a short line |
| Inside | The message, left aligned, generous space |
| Back | Small mark or credit, optional QR |

### Business card

| Side | Content |
| :--- | :--- |
| Front | Name, role, logo |
| Back | Contact details, optional QR to a link the user owns |

- Small text no smaller than about 7 to 8 pt. Keep contact details to what the user wants public.
- Avoid putting a home address on a card unless the user asks.

### Digital invitation frames

| Frame | Content |
| :--- | :--- |
| 1 | Name and occasion |
| 2 | Date, time, place |
| 3 | How to respond (WhatsApp link) |

## 4. Style

Use the named presets from the website skill (Playful Pastel, Floral Elegant, Tech Bold, Soft Calm, Festive Gold, Retro Poster and the rest). Pair them with a matching motif:

| Occasion | Motif idea |
| :--- | :--- |
| Kids birthday | Theme art, sticker shapes, rounded type |
| Wedding | Floral border, fine lines, a monogram of the initials |
| Festival | Pattern band, lamps or rangoli-style geometry, warm gold |
| Thank-you | Hand-drawn line, soft colour wash |
| Business | Minimal, one accent colour, strong alignment |
| Condolence or memorial | Calm, no bright colours, no decoration beyond a simple line |

Match the tone to the moment. Sensitive occasions are calm and quiet.

## 5. Build

Preferred output, in order: one SVG per side, or one HTML file with `@page` size and one `.page` per side, then PDF or PNG.

- Put all content (names, dates, contact, image paths) in one block at the top.
- Use real text with safe fallback font stacks. Outline or embed fonts for print.
- Keep a safe margin of about 5 mm inside the trim, and extend backgrounds into the bleed.
- For a folded card, put an imposition note: "Print single-sided, fold on the dashed line", and hide the dashed line in the final.
- QR codes on a plain light background, large enough to scan, and tested.

## 6. Quality checks

| Check | Pass when |
| :--- | :--- |
| Names and facts | Correct spelling, correct date, consistent on every side |
| Small text | Readable at the real size |
| Safe area | Nothing important near the trim or the fold |
| Contrast | Text readable over every part of the background |
| Photos | Sharp at the printed size, faces not cut |
| Script and language | No missing glyphs, lines break at natural points |
| QR | Scans, correct target |
| Tone | Fits the occasion |

## 7. Smart extras to offer

- A matching **envelope**, **gift tag** or **thank-you card**.
- A **digital version** of a print card (and the reverse).
- A **name-tag set** from a guest list the user pastes.
- A **website** to match (see `doeazy-website`).
- A **bilingual** version.
- A **QR code** to the organiser's own link (map, WhatsApp, form).

## 8. Follow-ups

| They say | Do |
| :--- | :--- |
| "Change the message" | Replace the text, re-check fit and line breaks |
| "Make it fancier" | More ornament and richer palette, same layout |
| "Make 20 name tags" | Generate a sheet layout (for example 8 per A4) with a guest list the user provides |
| "Print on both sides" | Add the back, check the alignment of fold and trim |
| "Different size" | Re-layout, do not stretch |

## 9. Safety, card-specific

- No forged certificates, IDs, cards that pass as official or institutional, or signed endorsements.
- A sample certificate or pass must say "Sample" or be clearly fictional.
- Contact details only as the user supplies them. No invented phone numbers, emails or addresses.
- Wedding and family wording is the user's. Do not add religious or customary text they did not ask for.

## Shared references

- Three directions and critique: [design-directions](../doeazy-design-core/references/design-directions.md)
- Kits and matching pieces: [design-kit](../doeazy-design-core/references/design-kit.md)
- Channel sizes and share previews: [share-channels](../doeazy-design-core/references/share-channels.md)
- Accessibility, variants, print preflight: [accessibility](../doeazy-design-core/references/accessibility.md)
- Starting points: [use-case-catalogue](../doeazy-design-core/references/use-case-catalogue.md)
