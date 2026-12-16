# doeazy-skills

Open-source AI skills that turn a chat prompt into finished designs: websites, posters, cards and diagrams.

> Describe it in chat. Get a finished design. No upload needed.

```
Your prompt ──► AI assistant + doeazy skill ──► Designed static website
"Elegant wedding site        (brief, style, build,        (files you keep: site, PDF,
 for Alex and Emma"          self-check)                   SVG, PNG, 3D, Mermaid)
```

## Skills

| Skill | Makes | Output | Folder |
| :--- | :--- | :--- | :--- |
| `doeazy-design-core` | The shared method: routing, brief, assets, quality, safety, export | Used by all skills | [`skills/doeazy-design-core`](skills/doeazy-design-core/SKILL.md) |
| `doeazy-website` | Static websites: birthday and event invites, symposiums, workshops, weddings, simple personal and business pages | HTML, CSS, JS site | [`skills/doeazy-website`](skills/doeazy-website/SKILL.md) |
| `doeazy-poster-card` | Posters, flyers, social posts and stories; greeting, invitation and business cards, name tags, tickets | SVG, HTML, PDF, PNG | [`skills/doeazy-poster-card`](skills/doeazy-poster-card/SKILL.md) |
| `doeazy-diagram` | Flow, component, sequence, state, ER diagrams, timelines | Mermaid, SVG, PNG | [`skills/doeazy-diagram`](skills/doeazy-diagram/SKILL.md) |

Start with `doeazy-design-core`: it picks the right skill and applies the shared rules. Each skill ships a **starter file** in `assets/`, so output starts from working code. Resume, photo album and 3D gift skills are in [`archive/`](archive/README.md) until tested.

**Tools inside the skills:** [`check-design`](skills/doeazy-design-core/scripts/check-design.mjs) finds contrast, alt-text, external-asset and placeholder problems; [`export`](skills/doeazy-design-core/scripts/export.mjs) makes PNG or PDF with the Chrome or Edge you already have. Eight contrast-checked [themes](skills/doeazy-design-core/assets/themes.css). Ten website templates (birthday, wedding, anniversary, baby shower, symposium, hackathon, workshop, farewell, portfolio, small business) already include a no-server RSVP to WhatsApp or email, add to calendar, directions, photo gallery, before and after states, and a language toggle. Website tools: photo prep, share-image maker, phone and laptop layout checker. Run `node scripts/selftest.mjs` to check everything.

**Proof:** [`evals/prompts.md`](evals/prompts.md) compares each skill against a plain prompt with no skill. Not yet run.

## Works without any upload

Every skill produces **local files** you keep. Uploading to Doeazy is optional.

| Situation | Result |
| :--- | :--- |
| Assistant can run tools | Builds, renders, checks and hands you the files |
| Chat only | One self-contained file (SVG, HTML with print CSS, or Mermaid text) plus save and print steps |
| You want a live link | Hand the same source to the Doeazy connector (website) |

## Use a skill

Each skill is a folder with a `SKILL.md` and optional `references/`. Pick the row that matches your tool.

| Tool | Do this |
| :--- | :--- |
| Claude Code | Copy the skill folder into `.claude/skills/` (project) or `~/.claude/skills/` (personal) |
| Claude (app) | Zip the skill folder and add it under Skills in settings |
| ChatGPT or any other assistant | Paste `SKILL.md` into the instructions, and attach `references/` files if the tool allows |

Then ask, for example:

- *"Create a birthday website for Sam, playful, with a countdown."*
- *"A4 poster for our college tech fest, bold."*
- *"Redesign my resume for a backend role."*
- *"Sequence diagram of our login flow."*

## What a skill gives the AI

| Part | Purpose |
| :--- | :--- |
| Brief | Type, tone, palette, fonts and sections decided before any code |
| Style presets | Playful Pastel, Party Neon, Tech Bold, Clean Academic, Campus Fest, Modern Minimal, Floral Elegant, Dark Luxe, Rustic Natural, Soft Calm, Festive Gold, Retro Poster, Bold Sport |
| Blueprints | 29 use cases: celebrations, campus events, learning and community events, personal and business pages |
| Listening | Reads signals in the prompt (tone, audience, culture, deadline) and adapts the style and modules |
| Adding later | A protocol for follow-ups such as "add a schedule", "make it Tamil", "more elegant" |
| Photos | Encourages users to send sharp originals, prepares them for quality and speed, designs around them (photo-led hero, palette from the photo, lightbox gallery) |
| Motion | Lightweight animation: `transform` and `opacity` only, CSS first, respects reduced motion |
| UX insight | Phone-first context, time-aware states, privacy on public links, share previews |
| Limits | Static only, 1–5 pages, local assets, no backend |
| Self-check | Pass/fail list run before the result is shown |
| Standards | One skill shape, checked by `node scripts/validate-skills.mjs`, see [docs/standards.md](docs/standards.md) |
| Directions | Three design directions and a self-critique before delivery |
| Kits | One brief, matching set: site, card, poster, story |
| Portable brief | A plain-text brief to resume or restyle in any assistant |
| Accessibility | Contrast, text alternatives, large-print and low-data variants, print preflight |
| Safety | No fake official documents, no invented facts, privacy first, no login look-alikes |

## Repo layout

```
doeazy-skills/
├── skills/
│   ├── doeazy-design-core/
│   │   ├── SKILL.md
│   │   └── references/ (brief-schema, visual-language, design-directions,
│   │                    design-kit, print-and-export, share-channels,
│   │                    accessibility, use-case-catalogue,
│   │                    listen-and-followups)
│   ├── doeazy-website/
│   │   ├── SKILL.md
│   │   ├── assets/starter.html
│   │   └── references/ (design-playbook, ui-components, images-and-motion,
│   │                    use-cases, prompt-adaptation, ux-insights,
│   │                    doeazy-profile)
│   ├── doeazy-poster-card/
│   │   ├── SKILL.md
│   │   └── assets/ (poster.svg, card.html)
│   └── doeazy-diagram/SKILL.md
├── archive/skills/          (resume, photo-album, 3d-gift, old poster and card)
├── evals/prompts.md
├── examples/
│   ├── birthday-playful/    (Vite + React sample)
│   └── symposium-tech/      (Vite + React sample)
├── docs/
│   ├── standards.md
│   ├── competitor-analysis.md
│   ├── market-research.md
│   ├── innovation-analysis.md
│   ├── similar-skills-analysis.md
│   └── prompt-tests.md
├── scripts/
│   └── validate-skills.mjs
├── CHANGELOG.md
├── TRADEMARKS.md
├── CONTRIBUTING.md
├── LICENSE
└── README.md
```

## Research behind the skills

| Doc | What it holds |
| :--- | :--- |
| [competitor-analysis](docs/competitor-analysis.md) | Design editors, site builders, diagram and resume tools, and what we adopted |
| [market-research](docs/market-research.md) | Segments, evidence and its limits, assumptions to test |
| [innovation-analysis](docs/innovation-analysis.md) | Scored ideas, what was built, what waits |
| [similar-skills-analysis](docs/similar-skills-analysis.md) | Other open skills |

## Contribute

New style presets, site blueprints and fixes are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE). Use it, change it, share it. The names Doeazy and Ahason are covered separately, see [TRADEMARKS.md](TRADEMARKS.md).
