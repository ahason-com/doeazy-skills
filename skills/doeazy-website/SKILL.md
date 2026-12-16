---
name: doeazy-website
description: Designs and builds a polished, responsive website, landing page or invitation page from a short chat prompt, and keeps adapting it as the user asks for more. Covers birthday, baby shower, anniversary and wedding invites, college events (symposium, fest, hackathon, farewell), workshops, webinars, meetups, community events, launches, portfolios and simple personal or small-business pages (shop, bakery, service), with RSVP or WhatsApp ordering built in. Use when the user asks to create, extend or restyle a website, landing page, event page or invite site in chat. Works as plain HTML with no account; Doeazy hosting limits are optional.
license: MIT
metadata:
  version: "0.5"
---

# Doeazy Website (v0.5)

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

## 2. Pick a template, fill it, restyle it

Start from the nearest one, never a blank page. All are single files in [`assets/templates/`](assets/templates/).

| The prompt is about | Template | Ships with theme |
| :--- | :--- | :--- |
| Kids or adult birthday party | [`birthday`](assets/templates/birthday.html) | playful-pastel |
| Wedding, engagement | [`wedding`](assets/templates/wedding.html) | floral-elegant |
| Anniversary, family celebration | [`anniversary`](assets/templates/anniversary.html) | dark-luxe |
| Baby shower, housewarming, small gathering | [`baby-shower`](assets/templates/baby-shower.html) | soft-calm |
| College fest, symposium, conference | [`symposium`](assets/templates/symposium.html) | tech-bold |
| Hackathon, coding contest | [`hackathon`](assets/templates/hackathon.html) | tech-bold |
| Workshop, webinar, meetup, class | [`workshop`](assets/templates/workshop.html) | modern-minimal |
| Farewell, reunion, club event | [`farewell`](assets/templates/farewell.html) | retro-poster |
| Personal portfolio, one-page profile | [`portfolio`](assets/templates/portfolio.html) | modern-minimal |
| Shop, bakery, service, local business | [`small-business`](assets/templates/small-business.html) | playful-pastel |
| Nothing close | [`starter.html`](assets/starter.html), the minimal base | tech-bold |

Fill the `data` block at the top ([every field](references/data-fields.md)). Already working, no server: RSVP that opens WhatsApp or email with a prefilled message, add to calendar, share, directions, photo gallery with lightbox, countdown with before, during and after states, language toggle, text-size button, skip link. Delete sections that do not fit and add ones that do.

Different feel? Change `data-theme` and paste that theme's tokens (all in [themes.css](../doeazy-design-core/assets/themes.css)). Need more parts? [ui-components](references/ui-components.md), [design-playbook](references/design-playbook.md), [use-cases](references/use-cases.md).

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

### Tools (assistant can run commands)

| Step | Do |
| :--- | :--- |
| User sent photos | Give them [`assets/tools/prep-photos.html`](assets/tools/prep-photos.html) to open on their own device: it straightens, resizes, strips location data, and prints the gallery data to paste back |
| Content check | `node ../doeazy-design-core/scripts/check-design.mjs --final page.html`, fix every error |
| Phone, tablet and laptop check | `node scripts/check-layout.mjs page.html` ([script](scripts/check-layout.mjs)): sideways scroll, tap targets, tiny text, first screen |
| Link preview picture | `node scripts/make-share-image.mjs page.html` makes `share.png` (1200 × 630). Update `<title>`, description and `og:title` to match |
| See each state | Open `page.html?phase=after` (or `before`, `during`) |

Then score with the critique rubric in [design-directions](../doeazy-design-core/references/design-directions.md).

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
