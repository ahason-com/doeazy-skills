---
name: doeazy-photo-album
description: Designs photo albums, photo books, memory pages, collages, contact sheets and shareable photo galleries from the user's own photos, as print-ready PDF pages, an HTML gallery, or social collage images. Use for wedding, birthday, trip, baby, anniversary and school albums, year-in-review collages and slideshow pages. Works with no upload to any service. Follow doeazy-design-core first.
license: MIT
metadata:
  version: "0.2"
---

# Doeazy Photo Album (v0.2)

The photos are the design. Choose, order and frame them well, and keep the rest quiet. Follow [`doeazy-design-core`](../doeazy-design-core/SKILL.md) for the method, safety rules and export steps.

```
Photos + story ─► Format ─► Brief ─► Select + order ─► Page layouts ─► Build ─► Check ─► Export ─► Variants
```

## 1. Choose the format

| Format | Good for | Output |
| :--- | :--- | :--- |
| Printed photo book | Weddings, trips, babies, milestones | PDF pages at the vendor's size |
| Print collage poster | One image to frame | A3 or A2 PDF or PNG |
| Social collage | Year in review, birthday | 1080 × 1350 px PNG, or a swipe set |
| Web gallery | Sharing a link, slideshow | One HTML page (see `doeazy-website`) |
| Memory page | One person or event | Hero photo, story, small gallery |
| Contact sheet | Choosing or proofing | Grid of thumbnails with numbers |

Ask for the vendor's page size, or assume 8 × 8 in square or A4 landscape for a book and say so in **Assumed**. Sizes, bleed and spine rules: [print-and-export](../doeazy-design-core/references/print-and-export.md).

## 2. Ask for the photos the right way

| Do | Example wording |
| :--- | :--- |
| Ask for originals | "Send the original files. In WhatsApp, attach as **Document** so they stay sharp." |
| Ask for the story | "Tell me the order of events and a few names and places for the captions." |
| Say how many | "For a 20-page book, about 40 to 60 photos is plenty. Fewer, better photos beat many." |
| Check consent | "Are you happy to show these faces, especially children's, in something shared?" |
| Stay optional | "Send what you have and I'll design around it. We can add more later." |

Check each photo against its printed size (300 dpi target, warn under about 150). Say which photos are small or soft and where they should go smaller.

## 3. Select and order

| Step | Rule |
| :--- | :--- |
| Group | By event, day, place or person |
| Cull | Remove near-duplicates, blurry, eyes-closed and dark frames, keep the best of each moment |
| Pick the hero | One strongest image per section |
| Order | Chronological, or by story beats (arrival, main event, people, details, farewell) |
| Variety | Mix wide, close-up, portrait, details and people |
| Pace | Quiet pages between busy ones |
| Always ask | Before dropping any photo the user may care about, list what you cut |

## 4. Page layouts

| Layout | Use |
| :--- | :--- |
| Full-bleed single | The best photo of a section, no text or one line |
| Two up | Related pair, same height or same width |
| Grid of 3 to 6 | Group moments, consistent gaps |
| Hero plus small | One large photo with 2 to 3 supporting photos |
| Collage or scrapbook | Playful, slight rotation, tape or frame details |
| Timeline page | Dates down the side, a photo per milestone |
| Text page | A short story or quote, with a small photo |

Rules:

- One grid per book: set margin and gutter once and reuse them.
- Never stretch. Crop to the layout and set the focal point so faces stay safe.
- Keep faces and key details out of the spine and gutter on a book.
- Align photo edges across pages.
- Captions are short and human, from the user's own words. Do not invent names, places or dates.

## 4a. Cover and details

| Part | Content |
| :--- | :--- |
| Cover | Best photo, a short title, optional date |
| Title page | Names, date, a short line |
| Dedication or note | Only if the user provides the words |
| Back cover | A small photo or a quiet colour, optional credit |
| Page numbers | Small, consistent, off for full-bleed pages |

## 5. Style

Choose a style from the presets in the website skill, and keep it calm so the photos lead.

| Style | Look |
| :--- | :--- |
| Clean gallery | White or warm-grey pages, thin captions, generous space |
| Warm memory | Soft cream pages, serif captions, light paper texture |
| Bold modern | Large type, black background, strong crops |
| Playful scrapbook | Stickers, tape, tilted frames, hand-drawn lines |
| Elegant wedding | Ivory, fine borders, gold or deep-green accents |
| Retro film | Film border, grain, warm tones |

Colour: pull the accent from the cover photo. Black and white photos pair with a single accent or none.

## 6. Photo treatment

| Do | Avoid |
| :--- | :--- |
| Keep colour and exposure consistent across a spread | Heavy filters on only some photos |
| Gentle crop and straighten | Over-sharpening and fake effects |
| Remove location metadata from shared files | Sharing exact home locations |
| Keep originals untouched | Overwriting the user's files |

## 7. Build

Preferred output:

| Output | Notes |
| :--- | :--- |
| HTML with print CSS, one `.page` per page, then PDF | Easy to edit, exact sizes |
| SVG per page | Simple albums |
| PNG set | For social collages |
| HTML gallery | For sharing a link, with a lightbox and swipe |

Rules:

- Put the photo list, order, captions and layout choice in one data block, so reordering does not touch the design.
- Use named slots for missing photos with a tidy placeholder.
- Follow the image preparation and light motion guidance in [images-and-motion](../doeazy-website/references/images-and-motion.md) for web galleries.
- Export one PDF with all pages, and offer a flat-page PNG set for previews.

## 8. Quality checks

| Check | Pass when |
| :--- | :--- |
| Resolution | Every photo is sharp at its printed size, low ones flagged |
| Faces | Not cut, not in the gutter or spine |
| Consistency | Same margins, gaps, caption style on every page |
| Flow | The order tells the story, pacing feels right |
| Facts | Names, dates and places only as the user gave them |
| Page count | Matches the vendor's rules (for example multiples of 2 or 4) |
| Colour | Photos look natural together |
| Privacy | No location data left in files, consent for faces |

## 9. Smart extras to offer

- A **cover and spine** layout for the vendor's template.
- A **short slideshow page** or web gallery to share.
- A **highlight collage** for a story or status.
- A **thank-you card** with a photo (see `doeazy-card`).
- A **timeline page** for a milestone year.
- A **caption pass** where the user checks each caption.

## 10. Follow-ups

| They say | Do |
| :--- | :--- |
| "Add more photos" | Insert them where they fit, rebalance the pages, say what moved |
| "Fewer pages" | Merge and cut weaker photos, list what was cut for approval |
| "Change the order" | Reorder, keep the layout rules |
| "Make a smaller album" | Rebuild at the new size, re-check resolution |
| "Different style" | Change palette, type and page colour, keep the order |

## 11. Safety, album-specific

- Children's faces and locations only with the owner's say, and never on public pages by default.
- Use only photos the user owns or may use. No stock or scraped images presented as theirs.
- Do not guess names, relationships or places from faces. Ask the user.
- Do not alter photos in a deceptive way (changing what happened, faking people).
- Remove location data from any file that will be shared publicly.

## Shared references

- Three directions and critique: [design-directions](../doeazy-design-core/references/design-directions.md)
- Kits and matching pieces: [design-kit](../doeazy-design-core/references/design-kit.md)
- Channel sizes and share previews: [share-channels](../doeazy-design-core/references/share-channels.md)
- Accessibility, variants, print preflight: [accessibility](../doeazy-design-core/references/accessibility.md)
- Starting points: [use-case-catalogue](../doeazy-design-core/references/use-case-catalogue.md)
