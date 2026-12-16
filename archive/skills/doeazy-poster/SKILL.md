---
name: doeazy-poster
description: Designs posters, flyers, banners, notices and social media posts or stories from a short chat prompt, as print-ready or screen-ready files (SVG, HTML to PDF, PNG). Use for event posters, college fest posters, workshop flyers, birthday or festival banners, sale offers, notices, and Instagram or WhatsApp creatives. Works with no upload to any service. Follow doeazy-design-core first.
license: MIT
metadata:
  version: "0.2"
---

# Doeazy Poster (v0.2)

Turn a short prompt into a poster that reads in three seconds. Follow [`doeazy-design-core`](../doeazy-design-core/SKILL.md) for the method, safety rules and export steps. This file adds what is specific to posters.

```
Prompt ─► Size + use ─► Brief ─► Layout pick ─► Build ─► Check (squint test) ─► Export ─► Variants
```

## 1. Decide the format first

| Use | Format | Notes |
| :--- | :--- | :--- |
| Wall or notice board | A3 or A4 portrait, print | 300 dpi (150 for large), 3 mm bleed |
| Handout | A5 or A6 | Less text, bigger type |
| WhatsApp status or story | 1080 × 1920 px | Keep text in the middle safe area |
| Instagram feed | 1080 × 1350 px (4:5) or 1080 × 1080 px | Bold, readable on a phone |
| Banner or cover | About 3:1 to 16:9 | Text near the centre |
| Digital screen at an event | 16:9, 1920 × 1080 px | Big type, no small print |

Sizes and bleed: [print-and-export](../doeazy-design-core/references/print-and-export.md). If the user does not say, assume A4 portrait for print and a 4:5 post for sharing, and state it in **Assumed**.

## 2. Facts to collect

| Always | Often |
| :--- | :--- |
| What (title) | Organiser, logo |
| When (date, time, with time zone for online) | Chief guest, speakers |
| Where (venue, or online link text) | Entry fee or "free" |
| One call to action | Registration QR or short link, phone or WhatsApp |

Ask only for what is missing. Missing facts stay as clearly labelled placeholders. Never invent names, prices or sponsors.

## 3. Layout patterns

| Pattern | Good for | Idea |
| :--- | :--- | :--- |
| Giant type | Fests, sales, announcements | The title fills the page, facts in a strip |
| Photo-led | Concerts, people, products | Full-bleed photo, gradient, text block |
| Split | Workshops, talks | Half photo or graphic, half facts |
| Ticket or pass | Fests, shows | Notched stub with date and entry |
| Grid or schedule | Multi-day events | A day column per day, times in a clear grid |
| Badge and seal | Certificates of appreciation (sample only), campaigns | Central emblem, ring text |
| Collage | Birthdays, memories | Photo grid, one hero, playful stickers |
| Minimal | Talks, exhibitions | One image, lots of space, tiny line of facts |

## 4. Hierarchy and copy

| Level | Content | Size guide (A4) |
| :--- | :--- | :--- |
| 1 | Title | 60 to 120 pt, 1 to 6 words |
| 2 | Date, time, place | 20 to 32 pt |
| 3 | Call to action | A button-like block, 18 to 28 pt |
| 4 | Details and credits | 9 to 12 pt |

- Titles are short and active. Cut every word that does not earn its place.
- Put the date in a clear, unambiguous format, for example "Sat 12 Jun, 6 pm".
- One call to action only. Make it concrete: "Scan to register".
- QR codes: always on a plain light background, at least 2 cm square for print, with quiet space around, and test that it scans.

## 5. Build

Preferred output, in order:

| Output | When |
| :--- | :--- |
| One SVG file | Simple, scalable, easy to edit and share |
| One HTML file with print CSS | Text-heavy layouts, then Print to PDF |
| PNG or PDF render | Delivered after the source |

Rules:

- Use CSS variables or named groups for palette and type so a re-style is one change.
- Keep text as real text and set `font-family` stacks with a safe fallback. Outline or embed fonts for print.
- Put all user content (title, facts, image paths) in one clearly marked block at the top of the file.
- Leave named image slots with a tidy placeholder when photos are missing.
- Apply the visual language from [visual-language](../doeazy-design-core/references/visual-language.md). The named presets from the website skill apply here too.

## 6. Quality checks

| Check | Pass when |
| :--- | :--- |
| Squint test | Title, then date and place, then action, in that order |
| Distance test | Readable from 2 metres at A3, or on a phone at arm's length for posts |
| Contrast | Text readable over every part of the background |
| Safe area | Nothing important inside the bleed or the edge margin |
| Facts | Date, time, place, action all present and consistent |
| QR | Scans, correct target, not stretched |
| Images | Sharp at final size, no stretching, faces not cropped awkwardly |
| Fonts | Embedded or outlined for print |

## 7. Smart extras to offer

- A matching **story version** (9:16) and **feed version** (4:5) from the same design.
- A matching **ticket or pass**, **name tag** or **certificate sample** (see `doeazy-card`).
- A **QR code** to the organiser's own link.
- A **Doeazy event page** that matches the poster (see `doeazy-website`).
- A **dark and light version** for screens.
- A **schedule strip** for multi-day events.

Offer only what fits. Extras must work without a backend.

## 8. Follow-ups

Use the table in the core skill. Poster-specific:

| They say | Do |
| :--- | :--- |
| "Bigger title" | Increase level 1, rebalance the rest, re-check the squint test |
| "Less text" | Move details to a QR or a second page |
| "Make it for Instagram" | Re-layout for 4:5 or 9:16, do not crop |
| "Add the sponsor logos" | Add a logo strip with equal visual weight on a quiet band |
| "Print at A2" | Check image resolution and warn if low, adjust type scale |

## 9. Safety, poster-specific

- No fake official notices, no look-alike government or institution letterheads, no forged endorsements.
- Do not show a private person's phone or home address without their say.
- Use only images and fonts the user has rights to.
- Health, legal and financial claims need the user's own wording. Do not invent them.

## Shared references

- Three directions and critique: [design-directions](../doeazy-design-core/references/design-directions.md)
- Kits and matching pieces: [design-kit](../doeazy-design-core/references/design-kit.md)
- Channel sizes and share previews: [share-channels](../doeazy-design-core/references/share-channels.md)
- Accessibility, variants, print preflight: [accessibility](../doeazy-design-core/references/accessibility.md)
- Starting points: [use-case-catalogue](../doeazy-design-core/references/use-case-catalogue.md)
