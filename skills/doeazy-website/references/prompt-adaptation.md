# Prompt Adaptation

How to listen to the user's prompt, decide, and keep adapting as they add more.

```
Words ─► Signals ─► Decisions ─► Build ─► Show ─► New words ─► Delta only
```

## 1. Signals to extract

| Signal | Look for | Decides |
| :--- | :--- | :--- |
| Occasion | birthday, symposium, workshop, launch | Blueprint (use-cases.md) |
| Audience | kids, students, parents, professionals, elders | Tone, text size, language, motion level |
| Tone words | elegant, fun, classy, bold, minimal, traditional, cute, premium | Preset and type |
| Culture and language | region, religion, language named | Language, motifs, fonts, date formats |
| Colours or references | "pink and gold", "like a movie poster" | Palette and hero |
| Features asked | countdown, RSVP, map, gallery, schedule | Modules |
| Scale | "2 days", "20 events", "many speakers" | Tabs, filters, page count |
| Time pressure | "tonight", "tomorrow" | Fewer modules, lighter effects |
| Sharing context | WhatsApp, Instagram, QR poster, email | Share preview, size, QR-friendly URL |
| Constraints | "no photos", "keep it simple", "parents will open it" | Fallback art, minimal nav, big text |
| Privacy cues | "kid", "home", "family only" | Hide exact address and sensitive detail (see ux-insights) |

## 2. Phrase to decision

| Prompt | Brief becomes |
| :--- | :--- |
| "Cute 1st birthday for my daughter, pink" | Playful Pastel with Soft Calm touches, pink accent, large type, no exact home address |
| "Premium dark theme for our fest" | Dark Luxe palette with Campus Fest energy, marquee text |
| "Parents will open it, keep it easy" | Big text, one page, large buttons, map and call links |
| "Like a movie poster" | Retro Poster or Poster hero, giant type, tagline |
| "Make it feel techy but friendly" | Tech Bold with rounded corners and warmer cyan to amber accent |
| "He loves dinosaurs" (a theme is named) | Keep the preset's structure, swap palette and SVG motifs to the theme (green leaves, footprints, eggs) |
| "We have 12 events on 3 days" | Event filter chips, day tabs, a compact card grid, and a rules link per event |

## 3. Vague or thin prompts

| Situation | Do |
| :--- | :--- |
| Occasion clear, details thin | Build with placeholders and an "Assumed" line, ask one question |
| Occasion unclear | Ask one question: what is the site for, and who opens it? |
| Style unclear | Choose from tone words, say which preset and offer one alternative |
| Contradiction ("minimal but lots of animations") | Pick the dominant intent, say what you did |

Never stall waiting for answers. A good first version beats a list of questions.

## 4. Out-of-scope requests

| Request | Closest option |
| :--- | :--- |
| RSVP form that stores answers | WhatsApp or email link with a prefilled message, or the organiser's own form link |
| RSVP with a headcount or choices (guests, veg or non-veg) | Prefilled message template the guest edits: "Name: __, Guests: __, Food: __" |
| Online ordering for a shop | WhatsApp order link with a prefilled message, menu and hours on the page |
| Online payment, ticketing | Link to the organiser's payment or ticket page |
| Login or member area | Not available. Public page only |
| Guest list or live updates | Edit `content` and republish |
| Comments, guestbook | Link to a chat group or form |
| Live stream | Link to the stream page, show the time |
| More than 5 pages | Merge into one long page with tabs and anchors |
| Third-party widgets | Replace with a local equivalent or a plain link |

## 5. Adding things later

Treat every follow-up as a small, safe change.

| User says | Action |
| :--- | :--- |
| "Add a schedule" | New `Schedule` module, data in `content`, link in nav |
| "Add my photos" | Gallery module, compress, `alt` text, keep placeholders for missing ones |
| "Add a map" | Venue card with map link |
| "Add Tamil / Hindi / another language" | Bilingual content object, a toggle, bundled font for that script, test line wrapping |
| "Make it darker, brighter, more elegant, more fun" | Adjust palette, type scale, radius, motion. Keep structure |
| "Add a page" | Count pages (max 5). Add route or anchor section |
| "Add RSVP" | Link-based RSVP as above |
| "Remove X" | Remove module and its data |
| "Change the date or venue" | Edit `content` only, and check the countdown and calendar links |
| "Add a sponsor strip", "add FAQ", "add speakers" | Matching component from ui-components.md |

Protocol:

1. Restate the change in one line.
2. Edit `content` and tokens first, components second.
3. Leave every other section exactly as it was.
4. Update the brief (keep a short change log: v1, v2, v3).
5. Re-run the self-checks the change touches.
6. If it crosses a limit, say so and give the closest option.

## 6. Bilingual pattern

| Step | Detail |
| :--- | :--- |
| Data | `content.en` and `content.xx`, same keys |
| Toggle | A visible button, remembers choice in a variable (no storage needed) |
| Fonts | Bundle one font that supports the script, subset if large. Check the package is on the allowlist and the size fits the budget. If it does not, use the system font for that script with `lang` set, and tell the user |
| Layout | Test long words and wider text, allow wrapping |
| Dates | Use `Intl.DateTimeFormat` with the locale |

## 7. Smart add-ons to suggest after the first build

| Site type | Suggest |
| :--- | :--- |
| Birthday | Map and parking note, wish-list link, regional language version |
| Symposium | Event picker, sponsors strip, FAQ, rules per event |
| Workshop | Prerequisites checklist, time-zone line, recording note |
| Wedding | Multi-event tabs, travel help, dress code, bilingual toggle |
| Any | Add to calendar, share button, QR-friendly short link |

Offer two or three, specific to this site, one line each. Each must work on a static site: no photo uploads by visitors (the host's own photos are welcome), guestbooks, "messages from friends", live walls or comment boxes. Use a link to a chat group or the organiser's own form instead.

## 8. Keep the brief honest

- Say what you assumed.
- Say what you cannot do and what you did instead.
- Never present guessed facts as real.
