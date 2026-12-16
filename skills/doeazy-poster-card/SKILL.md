---
name: doeazy-poster-card
description: Designs posters, flyers, banners, offer or sale adverts, Instagram and WhatsApp posts and stories, and cards (greeting, invitation, thank-you, business card, name tags, ticket) from a short chat prompt, as editable SVG or HTML plus PNG or PDF. Use for event and fest posters, workshop flyers, shop offers, birthday and festival creatives, digital invitations, business cards and printable name tags. Works with no upload to any service. Follow doeazy-design-core first.
license: MIT
metadata:
  version: "0.4"
---

# Doeazy Poster and Card (v0.4)

One idea, readable in three seconds. Method, safety and export: [`doeazy-design-core`](../doeazy-design-core/SKILL.md). **Build first, then show the brief.**

```
Prompt ─► Pick format ─► Copy a starter ─► Fill content block ─► Style ─► Squint check ─► Export ─► Extras
```

## 1. Pick the format

| Use | Format | Notes |
| :--- | :--- | :--- |
| Wall or notice board | A3 or A4 portrait | 300 dpi, 3 mm bleed |
| Handout, greeting, invitation | A5, A6 or 5 × 7 in | Less text, bigger type |
| WhatsApp story or status | 1080 × 1920 px | Text in the middle safe area |
| Instagram or chat post | 1080 × 1350 px (4:5) | Bold, readable on a phone |
| Event screen | 1920 × 1080 px | Big type, no small print |
| Business card | 90 × 50 mm (or the user's region) | Front and back |
| Name tag, gift tag, ticket | 90 × 55 mm, 50 × 90 mm, 150 × 60 mm | One side, or front and stub |

Unsure? Assume A4 portrait for print and 4:5 for sharing, and say so in **Assumed**. Sizes and bleed: [print-and-export](../doeazy-design-core/references/print-and-export.md).

## 2. Start from a file, not a blank page

Copy a starter from [`assets/`](assets/) and change the content block and tokens. Do not rebuild the structure.

| Starter | For |
| :--- | :--- |
| [`assets/poster.svg`](assets/poster.svg) | Poster, post or story (change `viewBox` for the size) |
| [`assets/card.html`](assets/card.html) | Greeting or invitation card (print CSS, one `.page` per side) |
| [`assets/business-card.html`](assets/business-card.html) | Business card, 90 × 50 mm, front and back |
| [`assets/name-tags.html`](assets/name-tags.html) | Name tags from a pasted list, 8 per A4 sheet |

Both keep **all content in one block at the top**, colours and fonts as variables, and named image slots that show a tidy placeholder when a photo is missing.

## 3. Facts

| Always | Often |
| :--- | :--- |
| What (title), When, Where, one call to action | Organiser, logo, speakers, fee, QR or short link |
| Card: names, the occasion, one personal line | Business card: role, phone, email, web |

Missing facts stay as labelled placeholders. Never invent names, prices, sponsors, phone numbers or ceremonies. Ask for a logo or photo in the same message, and say to send originals (WhatsApp: as Document).

## 4. Layout and hierarchy

| Pattern | Good for |
| :--- | :--- |
| Giant type | Fests, sales, announcements |
| Photo-led | Concerts, people, products |
| Split | Workshops, talks |
| Ticket or pass | Fests, shows (mark samples "Sample") |
| Minimal | Talks, exhibitions, thank-you cards |
| Collage | Birthdays, memories |

| Level | Content | A4 size |
| :--- | :--- | :--- |
| 1 | Title, 1 to 6 words | 60 to 120 pt |
| 2 | Date, time, place | 20 to 32 pt |
| 3 | One call to action ("Scan to register") | 18 to 28 pt |
| 4 | Details | 9 to 12 pt |

Card sides: greeting = front motif and short line, inside message, small back mark. Business card = name, role, logo on the front; contact on the back (no home address unless asked). QR codes sit on a plain light background, at least 2 cm in print, and are tested.

Match tone to the moment: sensitive occasions (memorial, condolence) are calm, with no bright colour or decoration.

## 5. Check before showing

| Check | Pass when |
| :--- | :--- |
| Squint test | Title, then date and place, then action |
| Facts | Spelling, date, time, place correct and consistent on every side |
| Contrast, safe area | Readable over the whole background, nothing near the trim |
| Images, QR, fonts | Sharp at final size, QR scans, fonts embedded or outlined |

With tools: `node ../doeazy-design-core/scripts/check-design.mjs --final <file>`, then export with `node ../doeazy-design-core/scripts/export.mjs <file> <out.png|pdf> --size 1080x1350` and look at the result. Score against the critique rubric in [design-directions](../doeazy-design-core/references/design-directions.md) and fix the two weakest points.

## 6. Reply, extras, follow-ups

Reply: the files, the brief with **Assumed**, 2 or 3 extras, one question.

| Extra | Offer when |
| :--- | :--- |
| Story and feed versions from the same design | A post or poster |
| Matching card, ticket, name tags (from a pasted list) | An event |
| Matching website (see `doeazy-website`) | An event or invitation |
| Bilingual, large-print or dark version | Mixed audience, screens |

| They say | Do |
| :--- | :--- |
| "Bigger title", "less text" | Raise level 1, move details to a QR or a second page |
| "Another size" | Re-layout, never stretch or crop |
| "Fancier", "calmer" | Shift palette and ornament first, layout last |

## 7. Safety

- No fake official notices, certificates, IDs or letterheads, and no signed endorsements. A sample says "Sample".
- No invented contact details. Private phone numbers and addresses only if the user supplies and wants them shown.
- Only images and fonts the user has rights to. Health, legal and money claims use the user's own words.
- Wedding and family wording is the user's. Do not add religious or customary text they did not ask for.

## Shared references

- [design-directions](../doeazy-design-core/references/design-directions.md), [design-kit](../doeazy-design-core/references/design-kit.md), [share-channels](../doeazy-design-core/references/share-channels.md), [accessibility](../doeazy-design-core/references/accessibility.md), [use-case-catalogue](../doeazy-design-core/references/use-case-catalogue.md)
