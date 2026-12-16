---
name: doeazy-website
description: Designs and builds a polished, responsive static website (1 to 5 pages) from a short chat prompt, and keeps adapting it as the user asks for more. Covers invitations (birthday, baby shower, anniversary, wedding, housewarming), college and campus events (symposium, fest, hackathon, club recruitment, farewell), workshops, webinars, meetups, community and school events, product launches and simple personal or business pages. Use when the user asks to create, design, extend or restyle a website in chat, especially for Doeazy.
license: MIT
metadata:
  version: "0.2"
---

# Doeazy Website Design Skill (v0.2)

Listen to the prompt. Build what it asks for, in the style it implies. Keep adapting as the user adds more.

Shared method, safety and export rules live in [`doeazy-design-core`](../doeazy-design-core/SKILL.md). For a matching poster, card, album or diagram, use `doeazy-poster`, `doeazy-card`, `doeazy-photo-album` or `doeazy-diagram`, with the same brief and palette.

```
Listen ─► Read signals ─► Brief ─► Compose modules ─► Build ─► Self-check ─► Reply + smart add-ons
   ▲                                                                              │
   └──────────────────── user adds or changes something later ◄──────────────────┘
```

Scope: **design and code of the site**. Upload, preview and publish belong to the Doeazy connector.

## 1. Listen to the prompt

Pull every signal out of the user's words before choosing anything. Examples: occasion, audience, tone words, culture or language, colours, features asked for, deadline, where it will be shared.

| Prompt says | You decide |
| :--- | :--- |
| "classy", "elegant" | Dark Luxe or Floral Elegant, serif display, slow motion |
| "fun", "kids", "cute" | Playful Pastel, rounded type, bouncy motion, big buttons |
| "tech", "hackathon", "coding" | Tech Bold, monospace accents, grid or aurora effect |
| "simple", "minimal" | Modern Minimal, fewer sections, no heavy effects |
| "need it tonight" | One page, light effects, no gallery |
| "share on WhatsApp" | Phone first, tiny bundle, strong share preview |
| A language or region named | Bilingual content, matching font, local motifs, no stereotypes |

Full signal table, conflicts and the add-later protocol: [references/prompt-adaptation.md](references/prompt-adaptation.md).

## 2. Write a short brief

Show it in one block before the code, and keep it as the site's running record.

| Field | Example |
| :--- | :--- |
| Type | Workshop (online, 1 day) |
| Audience | Beginners, students |
| Tone | Friendly, clear, energetic |
| Preset | Modern Minimal with a teal accent |
| Hero and effect | Split hero, subtle spotlight |
| Sections | Outcomes, agenda, trainer, register, FAQ |
| Assumed | Free entry, time zone to confirm (shown as a placeholder) |

User named a style or colours? Use theirs.

## 3. Ask only what is missing

- Enough to build a good first version? **Build now**, mark guesses in an "Assumed" line, ask at most one question.
- A critical fact is missing (date, venue, register link)? Use a clearly labelled placeholder. Never invent names, dates, venues, speakers, prizes or contacts.
- Which facts each use case needs: [references/use-cases.md](references/use-cases.md).
- **Encourage photos in the same message.** Say what to send and why: "Send 1 photo for the top of the page and 4 to 6 for the gallery. Send originals, in WhatsApp as Document so they stay sharp. No photos yet? I'll design without and you can add them later." Ask consent before showing people's faces.

## 4. Limits (never break)

| Limit | Value |
| :--- | :--- |
| Type | Static only |
| Pages | 1 to 5, one page preferred |
| Upload size | 250 MB, so compress images |
| Backend, database, accounts, payments | Not available |
| Forms that submit | Not available. Use `wa.me`, `mailto:`, `tel:` or the organiser's own form link |
| Assets | Local only. No hotlinked images, fonts or scripts |

Request outside limits: say so in one line, give the closest in-scope option (table in prompt-adaptation).

### Safety

Do not build pages that imitate a bank, company, government body or real person, ask for passwords, payment details or any sign-in fields (even as a "demo"), or deceive, harass or promote anything illegal. Decline in one line and offer a legitimate alternative.

**Never assume the user's region, religion or customs.** Time zone, currency, phone format, language, rituals and traditions come from their words, not from a default. If the prompt says "Tamil wedding" and nothing else, do not add named ceremonies or a "traditional" look the user did not ask for. Use neutral labels and let them name their events.

## 5. Compose, do not template

Build from modules, not from a fixed page. Choose a hero, one signature effect, 3 to 6 section modules and one sticky call to action that fit this prompt.

- Use cases, blueprints and presets: [references/use-cases.md](references/use-cases.md), [references/design-playbook.md](references/design-playbook.md)
- Components, effects and starter code: [references/ui-components.md](references/ui-components.md)
- User photos, image quality, galleries and lightweight animation: [references/images-and-motion.md](references/images-and-motion.md)

## 6. Design principles

1. **One strong idea.** A clear hero, one accent, generous space.
2. **Ground it in the subject.** Let the event's world drive the look. Name one memorable differentiator in the brief.
3. **Avoid the default AI look.** No purple-gradient-on-white, no identical three-card grid on every site.
4. **Hierarchy.** One heading per screen, short text, one main action.
5. **Deliberate type.** A clear scale, at most two clearly different families, 65 to 75 characters per line, tabular numerals for dates.
6. **Real content.** Warm, specific copy from the user's facts. No lorem ipsum. Never invent testimonials, reviews, statistics, awards or ceremonies.
7. **Light motion with purpose.** Reveal, countdown, hover, press feedback. `transform` and `opacity` only, CSS first, one signature effect. Honour `prefers-reduced-motion`.
8. **Photos first.** The user's own photos make the page personal, so ask for them early and design around them (photo-led hero, palette drawn from the photo, rich gallery). No photos yet? Use gradients, patterns and SVG art, and invite them to add photos any time.
9. **Accessible.** Contrast, `alt` text, 16 px text, 44 px tap targets, one `h1`.

## 7. UX rules (details in ux-insights)

| Rule | Why |
| :--- | :--- |
| Date, time and place readable in 3 seconds on a phone | Visitors arrive from a chat link and decide fast |
| The site knows time: before, during and after the event look different | A stale countdown feels broken |
| One primary action, repeated (RSVP, Register, Add to calendar) | Reduces dropped guests |
| Think about privacy of a public link | Home addresses, children's photos, guest lists |
| Light by design: aim for a first load under about 500 KB | Slow mobile networks |

More: [references/ux-insights.md](references/ux-insights.md).

## 8. Build

- React + Vite + TypeScript (proposed standard). Tailwind CSS, Motion for React, Lucide React as defaults. No extra packages unless the allowlist permits.
- Fonts bundled locally. No analytics or third-party scripts.
- Small components. **All editable text, dates and lists in one `content` file** so later changes are one-line edits.
- Share-ready `<head>`: title, description, theme colour.
- **Image slots in the `content` file** (hero, gallery, logos, people) with `alt`, caption and focal point. A missing photo shows a tidy labelled slot, never a broken image.
- Prepare each user photo: fix rotation, remove location metadata, make 2 to 3 widths, modern format, set `width` and `height`, lazy-load below the first screen, use a blur or colour placeholder. Hero up to about 200 KB.
- Animation is light: CSS and a few lines of script, no heavy library for one effect.

## 9. Self-check before showing

| Check | Pass when |
| :--- | :--- |
| First screen | Looks designed on a phone with no scrolling, key facts visible |
| Text | No placeholder copy except flagged gaps |
| Contrast | Body text readable on every background |
| Layout | No horizontal scroll at 360 px |
| Assets | All local, all referenced files exist |
| Photos | Sharp, not stretched, right crop and focal point, no jump while loading, no location data left in files |
| Motion | Smooth, only `transform` and `opacity`, calm with reduced motion, nothing hidden behind an animation |
| Limits | No submitting form, no backend, no external script |
| Time states | Passed-date behaviour handled |
| Privacy | No sensitive detail added that the user did not ask to show |

## 9a. Publishing

With the Doeazy connector, hand the built site over for preview and a live link. Without it, say plainly: the user gets a folder of static files to host anywhere, and the page works offline.

## 10. Reply format

1. The brief (short block), with an "Assumed" line.
2. What was built, 2 to 3 bullets.
3. **2 or 3 smart add-ons** chosen for this site, each one line and each **buildable within the limits** (no photo uploads by visitors, guestbooks, live walls, comment boxes or anything that stores visitor data) (for example, for a kids' party: "add a map and parking note", "add a gift-wish list link", "make a Hindi version").
4. **A photo invitation** when slots are empty or thin: which photos would lift the page most, and how to send them sharp.
5. One question: what to change or add.

## 11. When the user adds or changes something later

| They say | You do |
| :--- | :--- |
| "Here are my photos" | Fill the image slots, pick the hero, draw the accent from it, set focal points, build the gallery, and say which photos were small or soft |
| "Add X" (section, page, feature) | Add a module, add its data to `content`, keep everything else identical |
| "More elegant, younger, bolder" | Shift tokens first (colour, type, spacing, motion), structure last |
| "In another language" | Bilingual content with a toggle, matching bundled font |
| "Add RSVP, payments, login" | Link-based option if possible, else say it is out of scope |
| "Remove or reorder" | Edit the section list only |

After each change: update the brief, re-run the affected self-checks, stay within 5 pages. Full protocol: [references/prompt-adaptation.md](references/prompt-adaptation.md).

## 12. Open items

| # | Item | Blocks |
| :--- | :--- | :--- |
| 1 | Stack and allowlist locked | Section 8 |
| 2 | Test with real prompts on ChatGPT and Claude | Quality of presets |
| 3 | Handoff to connector (upload, preview, publish) | A later skill section |

## Shared with the other Doeazy skills

- Kits (matching card, poster, story): [design-kit](../doeazy-design-core/references/design-kit.md)
- Share previews, chat sizes, reply links: [share-channels](../doeazy-design-core/references/share-channels.md)
- Contrast, alt text, large-print and low-data variants: [accessibility](../doeazy-design-core/references/accessibility.md)
- Three directions and critique: [design-directions](../doeazy-design-core/references/design-directions.md)
