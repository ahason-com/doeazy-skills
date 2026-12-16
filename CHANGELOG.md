# Changelog

Newest first. Versions are `0.x` until the skills are stable.

## 0.5 (2026-12-17)

Website skill only. Ten iterations.

| # | Added |
| :--- | :--- |
| 1 | One-source template engine (`templates-src/`, `scripts/build-templates.mjs`). A fix to the engine reaches every template; `--check` fails if a template is stale |
| 2 | Six more templates, ten in total: baby-shower, anniversary, hackathon, farewell, portfolio, small-business. Feature switches for pages that need no countdown or calendar |
| 3 | RSVP form with no server: opens WhatsApp or email with a prefilled message, or copies it. Get-directions button |
| 4 | Photo gallery with a keyboard-friendly lightbox. Empty slots vanish once one real photo exists |
| 5 | Before, during and after states, RSVP deadline, `?phase=` preview. After the event the page says thank you and stops asking for RSVPs |
| 6 | Skip link, text-size button, `noscript` fallback, optional venue reveal, and a check that `<title>` matches the page title |
| 7 | `prep-photos.html`: resizes, straightens, strips location data, saves light WebP, prints gallery data. Runs on the user's device |
| 8 | `make-share-image.mjs`: the 1200 × 630 picture shown when the link is shared, drawn from the page's own text and colours |
| 9 | `check-layout.mjs`: real Chrome at 360, 768 and 1280 px, reports sideways scroll, small tap targets, tiny text, first screen |
| 10 | Template chooser and `data-fields.md`, website evals, trigger queries, selftest covers all of it |

Bugs found and fixed on the way: `hidden` buttons stayed visible because a class overrode the attribute (templates and photo tool), and a bakery request tied between two skills until the description named ordering.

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
