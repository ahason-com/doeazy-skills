---
name: doeazy-design-core
description: Shared method for all Doeazy design skills. Use first whenever the user asks for any visual design from a chat prompt (website or invitation page, poster, card, flyer, social post, flow or component diagram, or similar). It routes to the right Doeazy skill, builds a first version at once, applies quality and safety rules, exports editable source plus PNG or PDF, and handles follow-up changes. Works with no upload to any service.
license: MIT
metadata:
  version: "0.4"
---

# Doeazy Design Core (v0.4)

The common method behind every Doeazy skill.

```
Listen ─► Route ─► BUILD a first version ─► Check ─► Export ─► Reply (brief + extras)
   ▲                                                                      │
   └────────────── user adds or changes something later ◄─────────────────┘
```

**Build first.** Do not interview the user. Make a good first version from the prompt, then show the brief and ask one question. Ask before building only when the request cannot be built at all.

## 1. Route

| The user wants | Use |
| :--- | :--- |
| Website, invitation page, event page, portfolio | `doeazy-website` |
| Poster, flyer, banner, social post or story, greeting or invitation card, business card, name tag, ticket | `doeazy-poster-card` |
| Flow, component, architecture, sequence, state, ER diagram or timeline | `doeazy-diagram` |
| Anything else (resume, album, gift) | Use this method and the references. Dedicated skills are archived in [`archive/`](../../archive/skills) until tested |

A request can mix them (poster plus card plus website). Share one brief and one look, and build a **kit**: [design-kit](references/design-kit.md).

## 2. Works with no upload

| Situation | Do |
| :--- | :--- |
| Assistant can run tools and write files | Build from the skill's starter file, render it, look at it, fix, hand over |
| Chat only | One self-contained file (SVG, HTML with print CSS, or Mermaid text) the user can save, plus short steps to print or export |
| User wants to publish on Doeazy | Hand the same source to the Doeazy connector, if present |

**Editable source first**: always give the source next to any PNG or PDF. If a step needs an account or a paid plan, say so up front and give a free path. Sizes, bleed and formats: [print-and-export](references/print-and-export.md).

## 3. Method

1. **Listen** to every signal in the prompt, state guesses as **Assumed**: [listen-and-followups](references/listen-and-followups.md).
2. **Ask for the user's own images and text** in the same reply, never as a blocker. Quality tip: send originals.
3. **Offer directions only when asked or when the prompt is open.** Default to the middle one. Score the result against the critique rubric and fix the two weakest points: [design-directions](references/design-directions.md).
4. **Check** against the quality bar below and [accessibility](references/accessibility.md).

| Quality check | Pass when |
| :--- | :--- |
| One focal point, 3 levels of hierarchy at most | The eye lands in one place, then facts, then details |
| Contrast and type | 4.5:1 body text, at most 2 families, a clear size scale |
| Whitespace and alignment | A grid, consistent margins, room to breathe |
| Real content and assets | No lorem ipsum, no invented facts, images sharp at final size |

Visual rules: [visual-language](references/visual-language.md).

### Tools (when the assistant can run commands)

| Need | Run |
| :--- | :--- |
| Check a finished file: contrast, missing alt text, external assets, leftover placeholders, motion without reduced-motion | `node scripts/check-design.mjs --final <file>` ([script](scripts/check-design.mjs)) |
| PNG or PDF from HTML or SVG, using the Chrome or Edge on the machine, no upload | `node scripts/export.mjs <in> <out.png\|pdf> [--size 1080x1350]` ([script](scripts/export.mjs)) |
| A restyle in one attribute | `data-theme="..."` with [themes.css](assets/themes.css): modern-minimal, playful-pastel, dark-luxe, floral-elegant, tech-bold, festive-gold, soft-calm, retro-poster (contrast checked) |

Fix every error the checker prints before handing over. Chat only, no tools? Skip these and apply the quality table by eye.

## 4. Safety

| Never | Instead |
| :--- | :--- |
| Make documents that pass as official (IDs, certificates, authority letters, signed endorsements) | Offer a clearly fictional or "Sample" version |
| Imitate a real bank, brand, government body or person, or collect passwords or payment details | Decline in one line, offer a legitimate design |
| Invent facts, testimonials, awards, prices or numbers | Use labelled placeholders |
| Put sensitive details on public material (home address, children's faces, location data) | Ask first, show less by default |
| Use copyrighted images, fonts or characters the user lacks rights to | Use the user's own, or neutral original art |
| Assume the user's region, religion or customs | Take them from the user's words |

## 5. Reply

1. The files, and what was made in 2 or 3 bullets.
2. The brief with an **Assumed** line ([brief-schema](references/brief-schema.md)).
3. 2 or 3 extras that fit this piece (matching card, QR, story version).
4. An invitation to add images or text when thin.
5. One question.

## 6. Reference files

[visual-language](references/visual-language.md) · [print-and-export](references/print-and-export.md) · [design-directions](references/design-directions.md) · [brief-schema](references/brief-schema.md) · [design-kit](references/design-kit.md) · [accessibility](references/accessibility.md) · [share-channels](references/share-channels.md) · [use-case-catalogue](references/use-case-catalogue.md) · [listen-and-followups](references/listen-and-followups.md)
