# Example: College symposium (Tech Bold)

A sample site made by following the `doeazy-website` skill. All text is **sample content**. The college, guests and sponsors are placeholders.

## Brief (what the skill would write first)

| Field | Value |
| :--- | :--- |
| Type | College symposium, 2 days |
| Preset | Tech Bold |
| Palette | Navy, electric violet, cyan, a touch of pink |
| Fonts | System sans plus monospace accents (no font files) |
| Hero | Ticket pass beside a gradient title |
| Signature effect | Aurora blobs over a faint grid |
| Sections | Countdown, stats, events, schedule, guests, sponsors, venue, FAQ, register |
| Sticky CTA | Bottom bar with dates and Register |

## Components used

| Component | Notes |
| :--- | :--- |
| Pass card | Notched with CSS mask, barcode from a repeating gradient |
| Countdown | Live, monospace digits |
| Event cards with filter | All, Technical, Non-technical (`aria-pressed` buttons) |
| Day tabs and timeline | `role="tablist"`, arrow keys switch days |
| Guest cards | Initial avatar placeholders |
| Sponsor marquee | Pauses on hover, off for reduced motion |
| FAQ | Native `details` and `summary`, keyboard friendly |
| Venue card | Maps link, Google Calendar link, `.ics` download |

## Run

```
npm install
npm run dev
npm run build
```

## Edit

All text, dates, events, schedule, guests, sponsors and FAQ live in `src/content.ts`.

## Notes

- `registerUrl` is a sample link. Replace it with the organiser's own registration page or form. The site has no form of its own.
- Guest photos, sponsor logos and the college logo are labelled placeholders. Never invent them.
- Stats are counted from the data, so they stay correct when content changes.
