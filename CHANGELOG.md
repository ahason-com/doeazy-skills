# Changelog

Newest first. Versions are `0.x` until the skills are stable.

## 0.4 (2026-12-17)

Ten staged iterations aimed at output users can use at once, and at checks a machine can run.

| # | Added |
| :--- | :--- |
| 1 | `themes.css`: 8 presets as tokens, one `data-theme` attribute restyles, contrast checked |
| 2 | `check-design.mjs`: contrast, alt text, external assets, placeholders, motion, sign-in fields |
| 3 | `export.mjs`: PNG or PDF through the Chrome or Edge on the machine, no upload, no dependency |
| 4 | Website templates: birthday, symposium, workshop, wedding |
| 5 | Built into every template: add-to-calendar (.ics), share, time-aware countdown, language toggle |
| 6 | Business card (front and back) and name tags (8 per A4 from a pasted list) |
| 7 | Render-checked component diagram SVG with zones, async arrows and legend |
| 8 | `triggers.json` and `check-triggers.mjs`: found 3 descriptions that missed words users type, fixed |
| 9 | Skills now tell the assistant which tool to run and when |
| 10 | `selftest.mjs`: one command runs every check and three real exports |

## 0.3 (2026-12-17)

Response to a blunt review: fewer skills, shorter skills, working starters, a way to prove value.

- Cut from 8 skills to 3 plus core. Resume, photo album and 3D gift moved to `archive/` until tested.
- Merged `doeazy-poster` and `doeazy-card` into `doeazy-poster-card`.
- Core and website skills shortened to about a third of their size; detail moved to references.
- Build first, then show the brief. Directions only when asked or the prompt is open.
- Added starter files: `doeazy-website/assets/starter.html`, `doeazy-poster-card/assets/poster.svg` and `card.html`.
- Split Doeazy hosting limits out of the website skill into `references/doeazy-profile.md`. The skill now works standalone.
- Added `evals/prompts.md`: 10 prompts, A/B scoring against no skill. Not yet run.

## 0.2 (2026-12-17)

Five improvement rounds. Nothing here was tested on a real assistant.

| Round | Focus | Added |
| :--- | :--- | :--- |
| 1 | Standardization | `docs/standards.md`, `brief-schema.md`, `scripts/validate-skills.mjs`, licence and version in every skill |
| 2 | Design improvisation | `design-directions.md`: three directions, critique loop, type pairings, signature moves |
| 3 | Competitor analysis | `docs/competitor-analysis.md`, rules adopted: editable source, copy-paste text check, one question |
| 4 | Market research | `docs/market-research.md`, `share-channels.md`, `use-case-catalogue.md` |
| 5 | Innovation | `docs/innovation-analysis.md`, `design-kit.md`, `accessibility.md`, portable brief resume |

## 0.1

- `doeazy-website` with design playbook, UI components, use cases, prompt adaptation, UX insights, images and motion.
- `doeazy-design-core`, `doeazy-poster`, `doeazy-card`, `doeazy-resume`, `doeazy-photo-album`, `doeazy-3d-gift`, `doeazy-diagram`.
- Birthday and symposium examples, prompt tests, similar-skills analysis.
