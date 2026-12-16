# Example: Playful birthday invite

A sample site made by following the `doeazy-website` skill. All text is **sample content**.

## Brief (what the skill would write first)

| Field | Value |
| :--- | :--- |
| Type | Kids birthday invite |
| Preset | Playful Pastel |
| Palette | Pink, mint, butter, sky, coral accent, dark ink |
| Fonts | System rounded stack (no font files, so nothing to bundle) |
| Hero | Sticker (date stamp, wobbling age badge, floating balloons) |
| Signature effect | Floating SVG balloons, plus a confetti burst on RSVP |
| Sections | Countdown, party details, plan, venue, polaroid gallery, RSVP |
| Sticky CTA | Bottom bar with date and RSVP button |

## Run

```
npm install
npm run dev
npm run build
```

## Edit

All text, the date, the venue and the schedule live in `src/content.ts`.

| File | Role |
| :--- | :--- |
| `src/content.ts` | Editable content |
| `src/App.tsx` | Sections and components |
| `src/styles.css` | Tokens and styling |
| `src/useCountdown.ts`, `src/Reveal.tsx` | Countdown hook and scroll reveal |
| `src/calendar.ts` | Google Calendar link, `.ics` download, map and WhatsApp links |
| `src/confetti.ts` | Confetti burst |

## Notes

- RSVP opens WhatsApp with a ready message. `rsvpNumber` is empty so the guest picks a contact. Add a real number only from the host.
- The photo frames are labelled placeholders. Replace them with the host's own photos.
- Animations stop when the visitor prefers reduced motion.
