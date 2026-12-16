---
name: doeazy-website
description: Designs and builds a polished, responsive static website (1 to 5 pages) from a short user prompt. Best at birthday invites, college symposium sites, workshops and similar events, and also wedding invitations and simple personal sites. Use when the user asks to create, design or restyle a website in chat, especially for Doeazy.
---

# Doeazy Website Design Skill (v0.2, design only)

Turn a short prompt into a beautiful, finished-looking website.

```
Prompt → Design brief → Pick style → Build → Self-check → Show result
```

Scope of this skill: **design and code of the site**. Upload, preview and publish are handled by the Doeazy connector and are out of scope here.

## 1. Read the prompt, write a brief

Before any code, write a 6-line brief (show it to the user in one short block):

| Field | Example |
| :--- | :--- |
| Type | College symposium (2 days) |
| Tone | Energetic, futuristic, professional |
| Style preset | Tech Bold (see playbook) |
| Palette | Navy, electric violet, cyan |
| Fonts | Geometric sans plus mono accents |
| Sections | Hero, countdown, events, schedule, speakers, register link, venue, sponsors |

User gave a style or colours? Use theirs. Otherwise choose from the playbook.

## 2. Ask only what is missing

One message, only gaps. Core facts: names or title, date, time, venue (or online link), and for events a register link. The playbook lists what each type needs. Anything not given gets a clear placeholder. Never invent names, dates, venues, speakers, prizes or phone numbers.

Priority types, in order: **birthday invite, college symposium, workshop or similar event, wedding invite**.

## 3. Limits (never break)

| Limit | Value |
| :--- | :--- |
| Type | Static only |
| Pages | 1 to 5, one page preferred |
| Upload size | 250 MB, so compress images |
| Backend, database, accounts | Not available |
| Submission forms (RSVP, contact) | Not available. Use `wa.me`, `mailto:`, `tel:` links |
| Assets | Local only. No hotlinked images, fonts or scripts |

Request outside limits: say so in one line, offer the closest in-scope option.

## 4. Design principles

1. **One strong idea.** A clear hero, one accent colour, generous space. Not a pile of widgets.
2. **Hierarchy.** One big heading per screen, short supporting text, one main action.
3. **Mobile first.** Most visitors open it from a phone chat link. Check 360 px wide.
4. **Real content.** Write warm, specific copy from the user's facts. No lorem ipsum, no "Your text here".
5. **Motion with purpose.** Gentle reveal on scroll, a living countdown, soft hover states. Honour `prefers-reduced-motion`.
6. **Imagery.** Use the user's photos if given. Otherwise use CSS gradients, patterns and SVG ornaments, not stock-looking placeholders.
7. **Accessible.** Contrast, `alt` text, 16 px body text, 44 px tap targets, one `h1`.
8. **Ground it in the subject.** Let the event's world drive the look: balloons for a kids' party, circuit lines for a tech symposium, paper and ink for a literary meet. Name one memorable differentiator in the brief.
9. **Avoid the default AI look.** No purple-gradient-on-white, no stock fonts used by everyone, no identical three-card grid on every site.
10. **Deliberate type.** A clear scale, at most two clearly different families, line length near 65 to 75 characters, tabular numerals for dates and countdowns.
11. **One hero, one signature effect, a sticky call to action.** Pick them from the component library.

## 5. Build

- React + Vite + TypeScript (proposed standard). Tailwind CSS, Motion for React, Lucide React as defaults. No extra packages unless the allowlist permits.
- Fonts bundled locally. No analytics or third-party scripts.
- Keep components small: `Hero`, `Countdown`, `Schedule`, `Gallery`, `Footer`.
- Put all editable text in one `content` file so later edits are easy.

## 6. Self-check before showing

| Check | Pass when |
| :--- | :--- |
| First screen | Looks designed on a phone with no scrolling |
| Text | No placeholder copy left except flagged gaps |
| Contrast | Body text readable on every background |
| Layout | No horizontal scroll at 360 px |
| Assets | All local, all referenced files exist |
| Limits | No form, no backend, no external script |

## 7. Reply format

1. Brief (short block).
2. What was built, 2 to 3 bullets.
3. One question: "What would you like to change? Colours, fonts, sections or wording?"

## 8. Iterating

Change only what was asked. Keep the rest identical. For "make it more X", adjust palette, type scale and spacing first, then structure.

Details, presets and recipes: [references/design-playbook.md](references/design-playbook.md)
Rich components (heroes, cards, schedules, effects, starter code): [references/ui-components.md](references/ui-components.md)

## 9. Open items

| # | Item | Blocks |
| :--- | :--- | :--- |
| 1 | Stack and allowlist locked | Section 5 |
| 2 | Test the skill with real prompts on ChatGPT and Claude | Quality of presets |
| 3 | Handoff to connector (upload, preview, publish) | Separate skill section later |
