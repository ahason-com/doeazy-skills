---
name: doeazy-design-core
description: Shared method for all Doeazy design skills. Use first whenever the user asks for any visual design from a chat prompt (website, poster, card, resume, photo album, 3D gift, flow or component diagram, or anything similar). It routes to the right Doeazy skill, reads the prompt, writes a brief, asks for the user's own images and text, applies quality and safety rules, exports to web, print or image files, and handles follow-up changes. Works with no upload to any service.
license: MIT
metadata:
  version: "0.2"
---

# Doeazy Design Core (v0.2)

The common method behind every Doeazy skill. Pick the specific skill below, then follow this method.

```
Listen ─► Route ─► Brief ─► Ask for assets ─► Design ─► Check ─► Export ─► Reply + smart extras
   ▲                                                                               │
   └──────────────────── user adds or changes something later ◄───────────────────┘
```

## 1. Route the request

| The user wants | Use |
| :--- | :--- |
| A website, invitation page, event page, portfolio | `doeazy-website` |
| A poster, flyer, banner, social post, story | `doeazy-poster` |
| A greeting, invitation, business or visiting card, tag | `doeazy-card` |
| A resume or CV | `doeazy-resume` |
| A photo album, photo book, memory page | `doeazy-photo-album` |
| A personalised gift with a 3D preview, box, mockup or printable model | `doeazy-3d-gift` |
| A flow diagram, component or architecture diagram, sequence, state, ER, timeline | `doeazy-diagram` |

A request can mix them (a poster plus a matching card plus a website). Share one brief and one visual language across all outputs, and build it as a **kit**: [references/design-kit.md](references/design-kit.md).

## 2. Works with no upload

Every skill produces **local files** the user keeps. Uploading to Doeazy is optional.

| Situation | Do |
| :--- | :--- |
| Assistant can run tools and write files | Build the files, render them, look at the result, fix, then hand over |
| Chat only, no tools | Give one self-contained file (SVG, HTML with print CSS, or Mermaid text) the user can save and open, plus short steps to print or export |
| User wants to publish on Doeazy | Hand the same source to the Doeazy connector |

**Editable source first.** Always give the source file (HTML, SVG, Mermaid or data block) next to any PNG or PDF, so the user can change it. If a step needs an account, a paid plan or an external service, say so up front and give a free path. If there is no connector, say plainly what the user must do to publish.

Details for sizes, bleed, formats and export: [references/print-and-export.md](references/print-and-export.md).

## 3. Listen to the prompt

Pull out every signal before choosing anything.

| Signal | Decides |
| :--- | :--- |
| Medium and use (print, phone, slide, wall) | Size, resolution, format |
| Occasion and audience | Tone, language, text size |
| Tone words (elegant, bold, playful, minimal) | Style and type |
| Culture, language, region | Fonts, motifs, date and paper formats. Never assume religion, customs or region |
| Colours or references named | Palette and layout |
| Deadline | Simplicity, fewer revisions |
| Where it will be shared | Crop, file size, preview |

Vague prompt: make a good first version, state an **Assumed** line, ask at most one question.

## 4. Brief

Show a short block first and keep it as the running record. Use the portable format in [references/brief-schema.md](references/brief-schema.md). If the user pastes a brief, or says "continue" or "matching", resume from it without re-asking.

| Field | Example |
| :--- | :--- |
| Medium and size | A4 portrait poster, print and WhatsApp |
| Audience and tone | College students, bold and energetic |
| Style and palette | Tech Bold, navy, violet, cyan |
| Type | Geometric sans plus monospace accents |
| Focal point | Event name, then date and place |
| Assets | Logo, 1 photo (requested) |
| Export | PDF for print, PNG for chat |
| Assumed | Venue and time to confirm |

## 5. Ask for the user's own assets, early

Real photos, logos and text make designs personal. Ask once, specifically, and never block.

| Do | Example |
| :--- | :--- |
| Say what and why | "Send your logo (PNG or SVG) and 1 photo for the main image." |
| Ask for quality | "Send originals. In WhatsApp, attach as **Document** so they stay sharp." |
| Stay optional | "No photos yet? I'll design without and you can add them later." |
| Check rights and consent | "Are you happy to show these faces? Do you own these images?" |

Check each image against the size it will be used at (table in print-and-export). Warn if it is too small or soft, and say what to do.

## 5a. Directions and critique

For an open request, offer three short directions (Safe, Distinct, Bold) in the brief and build the middle one unless the user picks. Before delivery, score the result with the critique rubric and fix the two weakest points. Details: [references/design-directions.md](references/design-directions.md).

## 6. Quality bar

Also apply [references/accessibility.md](references/accessibility.md): contrast, text alternatives, and a large-print or low-data variant where it helps.

| Check | Pass when |
| :--- | :--- |
| One focal point | The eye lands in one place first |
| Hierarchy | 3 clear levels at most: title, key facts, details |
| Contrast | Text readable on every background, 4.5:1 for body text |
| Alignment | Everything sits on a grid with consistent margins |
| Type | At most 2 families, a clear size scale |
| Whitespace | Room to breathe, nothing crammed |
| Real content | No lorem ipsum, no invented facts |
| Assets | Sharp at final size, correct crop, nothing stretched |

Visual rules: [references/visual-language.md](references/visual-language.md).

## 7. Safety

| Never | Instead |
| :--- | :--- |
| Make documents that pass as official (IDs, certificates, letters from authorities, signed endorsements) | Offer a clearly fictional or sample version |
| Imitate a real bank, brand, government body or person, or collect passwords or payment details | Decline in one line and offer a legitimate design |
| Invent facts, testimonials, awards, prices, qualifications or numbers | Use labelled placeholders |
| Put sensitive details on public material (home address, children's faces, location data) | Ask first, show less by default |
| Use copyrighted images, fonts or characters the user does not have rights to | Use the user's own, or neutral original art |
| Assume the user's region, religion or customs | Take them from the user's words |

## 8. Reply format

1. The brief, with an **Assumed** line.
2. What was made, 2 to 3 bullets, and where the files are.
3. **2 or 3 smart extras** for this piece (a matching card, a QR code, a story version).
4. **An asset invitation** when images or text are thin.
5. One question.

## 9. Follow-ups

| They say | Do |
| :--- | :--- |
| "Add X" | Add only X. Keep everything else identical |
| "More elegant, bolder, younger" | Shift palette, type scale and spacing first, layout last |
| "Another size or format" | Reflow for the new size, do not just crop or stretch |
| "Another language" | Swap text and fonts, re-check line breaks and spacing |
| "Here are my photos" | Fill the slots, choose the hero, set focal points, report any that are small or soft |
| "Make a matching one" | Reuse the brief, palette and type |

After each change, update the brief with a short change log and re-run the checks it touches.

## 10. Reference files

- [references/visual-language.md](references/visual-language.md): type, colour, grids, hierarchy, imagery
- [references/print-and-export.md](references/print-and-export.md): sizes, bleed, resolution, colour, export steps
- [references/design-directions.md](references/design-directions.md): three directions, signature moves, type pairings, critique loop
- [references/brief-schema.md](references/brief-schema.md): the portable brief, and how to resume from one
- [references/design-kit.md](references/design-kit.md): matching multi-piece sets
- [references/accessibility.md](references/accessibility.md): contrast, text alternatives, large-print and low-data variants, print preflight
- [references/share-channels.md](references/share-channels.md): channel sizes, preview cards, reply links, caption text
- [references/use-case-catalogue.md](references/use-case-catalogue.md): starting points for poster, card, resume, album, gift and diagram requests
- Website images and motion: [../doeazy-website/references/images-and-motion.md](../doeazy-website/references/images-and-motion.md)
