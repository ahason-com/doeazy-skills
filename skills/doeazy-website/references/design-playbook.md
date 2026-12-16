# Doeazy Design Playbook

Load this when writing the design brief and the code.

Priority order: **1 Birthday invite, 2 College symposium, 3 Workshop or similar event, 4 Wedding invite**, then other pages.

More use cases, extra presets (Soft Calm, Festive Gold, Retro Poster, Bold Sport) and smart extras: [use-cases.md](use-cases.md). How to adapt to each prompt: [prompt-adaptation.md](prompt-adaptation.md). Audience and UX insight: [ux-insights.md](ux-insights.md).

## 1. Page blueprints

| Type | Sections, in order |
| :--- | :--- |
| **Birthday invite** | Hero (name, age or milestone, date) → Countdown → Party details (time, dress code, theme) → Venue and map link → Gallery or fun facts → RSVP link → Host contact |
| **College symposium** | Hero (symposium name, college, dates) → Countdown → About and theme → Events and tracks → Schedule (per day) → Chief guests and speakers → Register link → Venue and map link → Organisers and contacts → Sponsors → Footer |
| **Workshop or event** | Hero (title, date, mode) → What you will learn → Who it is for → Agenda → Speaker or trainer → Venue or online link → Register link → FAQ → Contact |
| **Wedding invite** | Hero (names, date) → Countdown → Our story → Schedule → Venue and map link → Gallery → RSVP link → Footer |
| Personal | Hero (name, role) → About → Links or projects → Contact |

## 2. Facts to collect (ask only what is missing)

| Type | Needed | Nice to have |
| :--- | :--- | :--- |
| Birthday | Name, age or milestone, date, time, venue | Theme, dress code, RSVP number, photos |
| Symposium | Name, college, dates, venue, events list, register link | Chief guests, sponsors, coordinators, prizes, logo, theme |
| Workshop | Title, date, time, mode (venue or online), topics, register link | Speaker bio, fee, seats, prerequisites, certificate info |
| Wedding | Names, date, time, venue | Schedule, story, dress code, photos |

Missing item: use a clear placeholder and tell the user. Never invent names, dates, prizes, speakers or contacts.

## 3. Style presets

Pick one per site. Palettes are starting points; adjust to the user's request.

| Preset | Best for | Feel | Palette | Type pairing | Signature details |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Playful Pastel | Kids and teen birthdays | Fun, bouncy | Pastel pink `#FFD6E0`, mint `#C9F2E3`, butter `#FFF1B8` | Rounded display + rounded sans | Blob shapes, stickers, balloons in SVG, bouncy motion |
| Party Neon | Teen and adult birthdays | Energetic, night | Deep purple `#1B0B3A`, hot pink `#FF3D9A`, cyan `#33E1FF` | Bold display + clean sans | Glow text, confetti, gradient backgrounds |
| Tech Bold | Symposium, hackathon, tech workshop | Futuristic, sharp | Navy `#0B1020`, electric violet `#7C5CFF`, cyan `#22D3EE` | Geometric sans + mono accents | Grid or circuit patterns, gradient headings, glass cards |
| Clean Academic | Symposium, seminar, training | Trustworthy, clear | White `#FFFFFF`, deep blue `#12356B`, amber `#F5A623` | Clean sans, strong scale | Crisp cards, timeline, logo strip, plenty of whitespace |
| Campus Fest | Cultural fest, college events | Loud, joyful | Saffron `#F28C28`, magenta `#C2185B`, indigo `#2B2D6E` | Bold display + friendly sans | Bold blocks, pattern borders, big dates |
| Modern Minimal | Workshops, talks, personal | Clean, airy | White, ink `#111111`, one accent | Geometric sans, large scale | Big type, hairlines, lots of space |
| Floral Elegant | Wedding | Romantic, classic | Ivory `#FBF7F0`, deep green `#2F4A3A`, gold `#B8923A` | Serif display + light sans | SVG floral corners, gold dividers |
| Dark Luxe | Weddings, galas, formal evenings | Premium | Charcoal `#14141A`, champagne `#E6D3A3`, plum `#4B2E5E` | High-contrast serif + sans | Soft glows, gold line accents |
| Rustic Natural | Outdoor events, weddings | Warm | Sand `#EADBC8`, terracotta `#B5563C`, olive `#6B705C` | Slab or serif + sans | CSS paper texture, hand-drawn SVG lines |

Fonts must be bundled locally (for example through an npm font package on the allowlist).

## 4. Visual quality bar

| Area | Rule |
| :--- | :--- |
| Layout | Mobile first. No horizontal scroll at 360 px. Max content width about 1100 px |
| Spacing | Use a scale (4, 8, 16, 24, 48, 96). Sections get 64 to 120 px vertical padding |
| Type | At most 2 families. Hero heading fluid with `clamp()`. Body 16 px or larger, line height 1.5 or more |
| Colour | One primary, one accent, neutrals. Check contrast at 4.5:1 for body text |
| Motion | 200 to 600 ms, ease-out. Fade and slide on scroll. Disable under `prefers-reduced-motion` |
| Images | Resized to display size, compressed, with `alt` text, lazy-loaded below the fold |
| Tap targets | 44 px minimum |
| Key facts | Date, time and place visible on the first screen |

## 5. No-image fallback (when the user gives no photos or logos)

- Gradient or mesh background tuned to the palette.
- Inline SVG art: balloons and confetti (birthday), circuit or geometric patterns (tech), florals (wedding).
- Large typographic hero (name or event title as the visual).
- Icons from Lucide for schedule and details.
- College logo missing: leave a labelled placeholder slot, never invent a logo.

## 6. Feature recipes

| Feature | Approach |
| :--- | :--- |
| Countdown | Compute from an ISO date with timezone. Friendly message once passed |
| Add to calendar | Google Calendar link plus a downloadable `.ics` generated at build time |
| Map | Link to a map search URL for the venue. Embed only if supported |
| WhatsApp RSVP | `https://wa.me/<number>?text=<url-encoded message>`, number only from the user |
| Register button | Big button linking to the organiser's own registration page or form. Never fake a form |
| Events grid (symposium) | Cards with title, short line, team size, fee or prize if given, and a register link |
| Multi-day schedule | Tabs or stacked days, each a vertical timeline with time, title and room |
| Speakers or guests | Card with photo slot, name, role, one line |
| Sponsors | Logo strip with labelled placeholder slots |
| FAQ | Accessible accordion (button plus `aria-expanded`) |
| Gallery | Responsive grid, lightbox, lazy loading |
| Regional language | Set `lang`, bundle a font that supports the script, test long words wrapping |
| Music | Skip unless asked. Autoplay is blocked and files are heavy. Use a user-started button |

## 7. Copywriting

| Do | Don't |
| :--- | :--- |
| Warm, specific, short sentences | Generic phrases ("Welcome to our website") |
| Birthday: playful and personal | Invent facts about the person |
| Symposium and workshop: clear value, dates, how to register | Invent prizes, speakers or sponsors |
| Mark guessed text clearly | Leave lorem ipsum |

## 8. Prompt interpretation examples

| User says | Brief becomes |
| :--- | :--- |
| "Fun 5th birthday page for Sam" | Playful Pastel, big name hero, party details, RSVP via WhatsApp link, gallery placeholders |
| "Cool 18th birthday invite, night party" | Party Neon, countdown, venue link, dress code, RSVP link |
| "Website for our college tech symposium, 2 days" | Tech Bold, countdown, events grid, per-day schedule, register link, sponsors strip |
| "Cultural fest page for our department" | Campus Fest, bold hero, events grid, schedule, contacts |
| "One-day Python workshop for beginners" | Modern Minimal or Tech Bold, learning outcomes, agenda, speaker, register link, FAQ |
| "Elegant wedding site for Alex and Emma" | Floral Elegant, serif display, countdown, schedule, RSVP via WhatsApp link |

## 9. Do not

- Fake a form that looks like it submits.
- Hotlink images, fonts or scripts, or add analytics.
- Put phone numbers or addresses on the page unless the user gave them for display.
- Use copyrighted images, college logos or text you were not given.
