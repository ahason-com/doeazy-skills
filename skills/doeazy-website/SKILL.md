---
name: doeazy-website
description: Designs and builds a polished, responsive website, landing page or invitation page from a short chat prompt, and keeps adapting it as the user asks for more. Covers birthday, baby shower, anniversary and wedding invites, college events (symposium, fest, hackathon), workshops, webinars, meetups, community events, launches and simple personal or business pages. Use when the user asks to create, extend or restyle a website, landing page, event page or invite site in chat. Works as plain HTML with no account; Doeazy hosting limits are optional.
license: MIT
metadata:
  version: "0.4"
---

# Doeazy Website (v0.4)

Listen to the prompt, build what it asks for in the style it implies, keep adapting. Method, safety and export: [`doeazy-design-core`](../doeazy-design-core/SKILL.md). **Build first, then show the brief.**

```
Listen ─► Copy the starter ─► Fill content block ─► Style tokens ─► Self-check ─► Reply + add-ons
   ▲                                                                        │
   └────────────── user adds or changes something later ◄──────────────────┘
```

## 1. Listen

Pull every signal from the prompt before choosing anything.

| Prompt says | Decide |
| :--- | :--- |
| "classy", "elegant" | Dark Luxe or Floral Elegant, serif display, slow motion |
| "fun", "kids" | Playful Pastel, rounded type, big buttons |
| "tech", "hackathon" | Tech Bold, monospace accents |
| "simple", "minimal" | Modern Minimal, fewer sections |
| "tonight", "quick" | One page, no gallery |
| "share on WhatsApp" | Phone first, tiny bundle, strong share preview |
| A language or region | Bilingual content and a matching font. Never assume customs |

All signals, conflicts and the add-later protocol: [prompt-adaptation](references/prompt-adaptation.md).

## 2. Start from the starter

Copy [`assets/starter.html`](assets/starter.html): one file, all text in a single `content` object, colour and type as variables, an image slot that shows a tidy placeholder, a time-aware countdown, a sticky action button, reduced-motion safe. Fill the content, change the tokens, add or remove sections. Do not rebuild the structure.

Closer starting points, each with calendar download, share button, countdown and a language toggle already working: [`birthday`](assets/templates/birthday.html), [`symposium`](assets/templates/symposium.html), [`workshop`](assets/templates/workshop.html), [`wedding`](assets/templates/wedding.html). Pick the nearest, fill the `data` block, change the theme if the prompt asks for another feel (all themes: [themes.css](../doeazy-design-core/assets/themes.css)). To add a language, copy the `en` block under `langs`.

Need more? Components and effects: [ui-components](references/ui-components.md). Presets: [design-playbook](references/design-playbook.md). Facts each use case needs: [use-cases](references/use-cases.md).

## 3. Ask only what is missing

- Enough to build? **Build now.** Mark guesses in an "Assumed" line and ask at most one question.
- Missing date, venue or link: a labelled placeholder. Never invent names, dates, speakers, prizes or contacts.
- Ask for photos in the same message: what to send and why ("1 for the top, 4 to 6 for the gallery, originals, as Document in WhatsApp"). Ask consent before showing faces. None yet? Design without, invite them later.

Photo quality, galleries and light animation: [images-and-motion](references/images-and-motion.md).

## 4. Principles

1. One strong idea: a clear hero, one accent, generous space. Ground the look in the subject.
2. Avoid the default AI look: no purple gradient on white, no identical three-card grid everywhere.
3. One heading per screen, short text, one main action. At most two type families, 65 to 75 characters per line.
4. Real, warm copy from the user's facts. Never invent testimonials, statistics, awards or ceremonies.
5. Motion with purpose: `transform` and `opacity` only, one signature effect, honour `prefers-reduced-motion`.
6. The user's photos come first. Accessible by default: contrast, `alt`, 16 px text, 44 px tap targets, one `h1`.

UX details (3-second facts, time states, privacy, weight): [ux-insights](references/ux-insights.md).

## 5. Self-check

| Check | Pass when |
| :--- | :--- |
| First screen | Looks designed on a phone, key facts visible without scrolling |
| Text | No placeholder copy except flagged gaps |
| Layout | No horizontal scroll at 360 px; contrast readable |
| Assets | All local, all referenced files exist, no location data in photos |
| Time states | A passed date is handled |
| Privacy | No address, child's photo or guest list the user did not ask to show |

With tools, run `node ../doeazy-design-core/scripts/check-design.mjs --final <file>` and fix every error. Then score with the critique rubric in [design-directions](../doeazy-design-core/references/design-directions.md).

### Safety

Do not build pages that imitate a bank, company, government body or real person, ask for passwords, payment details or any sign-in fields (even as a "demo"), or deceive or harass. Decline in one line and offer a legitimate alternative.

**Never assume the user's region, religion or customs.** Time zone, currency, phone format, language and rituals come from their words. "Tamil wedding" alone does not add named ceremonies or a "traditional" look.

## 6. Reply and follow-ups

Reply: the files, the brief with **Assumed**, 2 or 3 add-ons that fit this site and work without a backend (no visitor uploads, guestbooks or comment boxes), a photo invitation if slots are empty, one question.

| They say | Do |
| :--- | :--- |
| "Here are my photos" | Fill the slots, choose the hero, set focal points, report small or soft ones |
| "Add X" | Add a module and its data. Keep everything else identical |
| "More elegant, younger, bolder" | Shift tokens first, structure last |
| "Another language" | Bilingual content with a toggle and a matching font |
| "Add RSVP, payments, login" | Offer a link-based option, else say it is out of scope |

## 7. Doeazy hosting (optional)

Static files open anywhere. If the user wants to publish on Doeazy, follow the limits and handover in [doeazy-profile](references/doeazy-profile.md). Never impose them on a user who only wants the files.

## Shared references

- [design-kit](../doeazy-design-core/references/design-kit.md), [share-channels](../doeazy-design-core/references/share-channels.md), [accessibility](../doeazy-design-core/references/accessibility.md), [design-directions](../doeazy-design-core/references/design-directions.md)
