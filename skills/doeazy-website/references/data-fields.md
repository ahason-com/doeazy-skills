# The `data` block: every field

One block at the top of each template holds all content. Change it, never the code below.

## Page-level fields

| Field | Does | Default |
| :--- | :--- | :--- |
| `start` | Event start, ISO format (`2027-03-06T16:00:00`). Drives countdown, calendar file and before, during, after states | placeholder date |
| `hours` | Event length, for the calendar file and the "during" window | 3 |
| `whatsapp` | Host number with country code, digits only. Turns the main button into a WhatsApp link and RSVP into a prefilled message | empty |
| `email` | RSVP by email when there is no WhatsApp | empty |
| `mapQuery` | Venue name and city. Shows a **Get directions** button | empty (hidden) |
| `rsvpBy` | ISO date. After it, the RSVP form says RSVPs are closed | empty |
| `revealPlaceHours` | Hide the venue until this many hours before the event. Text only: anyone can read the file | 0 (always show) |
| `hero` | `{ src, alt, hide }`. Empty `src` shows a slot. Set `hide: true` if the user has no photo | slot |
| `features` | `{ countdown, calendar, share }` set to `false` to turn off | all on |
| `action` | Main button link when no `whatsapp` is set (`wa.me`, `mailto:`, `tel:` or the organiser's own form) | `https://wa.me/` |

## Per language (`langs.en`, copy the block for another language)

`kicker`, `title`, `tagline`, `dateText`, `placeText`, `actionLabel`, `sections`, plus labels for buttons and messages (`calLabel`, `rsvpSend`, `after`, `afterTagline`, `placeHidden`, ...). Two or more languages show a toggle button.

## Section types

| `type` | `items` look like | Use for |
| :--- | :--- | :--- |
| `list` | `["text", ...]` | Plan, good to know, offers |
| `people` | `[{ "name", "role" }]` | Speakers, hosts, trainer, projects |
| `schedule` | `[{ "time", "title", "note" }]` | Multi-session days |
| `timeline` | `[{ "when", "title", "note" }]` | Programme of the day |
| `faq` | `[{ "q", "a" }]` | Questions |
| `gallery` | `[{ "src", "full", "alt", "caption", "focus" }]` | Photos with lightbox. Empty slots vanish once one real photo is added. No photos at all: delete the section |
| `rsvp` | none | Name, guests, note, sends to the host. No server. Hidden after the event |

## Preview a state

Open the page with `?phase=before`, `?phase=during` or `?phase=after` added to the address.

## Before delivery

Replace every `[bracketed]` placeholder. Update `<title>`, the description and `og:title` to match the page title. Delete a gallery or hero slot the user has no photo for. Then run the checks in the website skill.
