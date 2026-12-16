# doeazy-skills

Open-source AI skills that turn a chat prompt into a polished, responsive website.

> Describe it in chat. Get a designed site.

```
Your prompt ──► AI assistant + doeazy skill ──► Designed static website
"Elegant wedding site        (brief, style, build,        (1–5 pages, mobile first,
 for Alex and Emma"          self-check)                   ready to host anywhere)
```

## Skills

| Skill | Does | Folder |
| :--- | :--- | :--- |
| `doeazy-website` | Designs and builds a static website (invitations, event pages, simple personal sites) from a short prompt. Focus: birthday invites, college symposiums, workshops and events, then wedding invites | [`skills/doeazy-website`](skills/doeazy-website/SKILL.md) |

## Use a skill

Each skill is a folder with a `SKILL.md` and optional `references/`. Pick the row that matches your tool.

| Tool | Do this |
| :--- | :--- |
| Claude Code | Copy the skill folder into `.claude/skills/` (project) or `~/.claude/skills/` (personal) |
| Claude (app) | Zip the skill folder and add it under Skills in settings |
| ChatGPT or any other assistant | Paste `SKILL.md` into the instructions, and attach `references/` files if the tool allows |

Then ask: *"Create a birthday website for Sam, playful, with a countdown."*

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

## Repo layout

```
doeazy-skills/
├── skills/
│   └── doeazy-website/
│       ├── SKILL.md
│       └── references/
│           ├── design-playbook.md
│           ├── ui-components.md
│           ├── images-and-motion.md
│           ├── use-cases.md
│           ├── prompt-adaptation.md
│           └── ux-insights.md
├── examples/
│   ├── birthday-playful/    (Vite + React sample)
│   └── symposium-tech/      (Vite + React sample)
├── docs/
│   ├── similar-skills-analysis.md
│   └── prompt-tests.md
├── CONTRIBUTING.md
├── LICENSE
└── README.md
```

## Contribute

New style presets, site blueprints and fixes are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE). Use it, change it, share it.
