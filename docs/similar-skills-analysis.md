# Similar Skills: Analysis

Date: 2026-12-16. Sources are public listing pages. Full `SKILL.md` text of the first one could not be read (partial page only), so its notes are from the visible part and summaries.

## Snapshot

| Skill | Output | Strength | Gap for Doeazy |
| :--- | :--- | :--- | :--- |
| [Anthropic `frontend-design`](https://www.skills.sh/anthropics/claude-plugins-official/frontend-design) | HTML/CSS/JS, React or Vue | Strong design thinking: a clear point of view, distinctive type, no generic AI look | No event types, no component catalogue, no limits for static hosting |
| [`landing-page` (jezweb)](https://claudemarketplaces.com/skills/jezweb/claude-skills/landing-page) | One self-contained HTML file | Fixed section order, dark mode, accessibility, SEO | Business landing pages only. Depends on a CDN and other skills |
| [`landing-page-generator` (sickn33)](https://claudeskills.info/skills/sickn33/agentic-awesome-skills/landing-page-generator/) | Next.js TSX with Tailwind | Copy frameworks, 4 style presets, performance targets | SaaS focus, React/Next only, only one hero written out in full |

## What we borrowed (ideas, not text)

| Idea | Where it landed |
| :--- | :--- |
| Ground the design in the subject and audience | `SKILL.md` design principles |
| One memorable differentiator per site | `SKILL.md` and the one-signature-effect rule in `ui-components.md` |
| Avoid default fonts and the purple-gradient look | `SKILL.md` principles |
| Deliberate type scale, line length near 65–75 characters | Tokens in `ui-components.md` |
| Fixed section order and a variant library | Blueprints in the playbook, heroes and cards in `ui-components.md` |
| Accessibility and dark-mode discipline | Quality bar and component checks |
| Named style presets with exact classes or colours | Presets in the playbook |

## Where Doeazy is different

| Doeazy focus | Others |
| :--- | :--- |
| Birthday, symposium, workshop, wedding | SaaS and business landing pages |
| Phone-first, shared in chat | Desktop marketing pages |
| Static hosting limits built in (no forms, local assets, size cap) | Often assume CDNs, Next.js or a backend |
| Link-based RSVP and register | Signup forms |
| Event components: countdown, pass card, day tabs, speakers | Pricing tables, testimonials |

## Component library landscape (for inspiration)

| Library | Note |
| :--- | :--- |
| [Magic UI](https://magicui.design/) | Animated React components on Tailwind and Motion; described as open source (check the licence before copying code) |
| Aceternity UI, React Bits, Motion Primitives, Cult UI | Copy-paste animated components; licences differ, so verify each before reuse |

Rule for this repo: write our own components. Use libraries only as visual reference unless the licence clearly allows copying, and credit it.

## Gaps still open

| # | Gap |
| :--- | :--- |
| 1 | No tested output for any preset yet |
| 2 | Only starter code, not a full component package |
| 3 | No SEO and social-preview guidance (title, description, share image) for event pages |
| 4 | Directory listing numbers (stars, dates) disagree between sites, so none are quoted here |
