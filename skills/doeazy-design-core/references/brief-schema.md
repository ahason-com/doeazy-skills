# Brief Schema

One portable brief that every Doeazy skill reads and writes. It lets the user stop, come back later, switch assistant, or ask for a matching piece without repeating themselves.

```
Prompt ─► Brief (this schema) ─► Design ─► Files
              ▲                     │
              └── changes + log ◄───┘   (paste the brief to resume anywhere)
```

## 1. Format

Plain text the user can copy. Show it as a short block in the reply. Keep it free of private details.

```
doeazy-brief: 1
kind: poster            # website | poster | card | resume | album | gift | diagram | kit
title: TechSpark 2027
purpose: Invite students to a 2-day tech fest
audience: College students
tone: Bold, energetic
style: Tech Bold        # a preset name
palette: navy, violet, cyan
type: geometric sans + mono accents
language: English
medium: A3 portrait print, plus 1080x1350 post
facts:
  when: 14-15 Mar, 9 am
  where: Main auditorium
  action: Scan to register
assets:
  logo: requested
  photo: hero requested
outputs: pdf (print), png (chat), svg (source)
assumed:
  - Venue and time to confirm
open:
  - Entry fee?
changes:
  - v1 first draft
  - v2 bigger title
```

## 2. Fields

| Field | Required | Notes |
| :--- | :--- | :--- |
| `doeazy-brief` | Yes | Schema version, `1` |
| `kind` | Yes | One of the skill kinds, or `kit` for a multi-output set |
| `title` | Yes | Name of the piece or event |
| `purpose` | Yes | One line, what it must achieve |
| `audience`, `tone` | Yes | From the prompt, or assumed |
| `style`, `palette`, `type` | Yes | Preset name, colours, fonts |
| `language` | Yes | Takes the user's words. Never assumed from region |
| `medium` | Yes | Size and channel |
| `facts` | Yes | Only what the user gave. Missing items listed under `open` |
| `assets` | If any | `provided`, `requested`, or `none` per item. Never paste private image data |
| `outputs` | Yes | Formats the user wants |
| `assumed` | Yes | Every guess, one line each |
| `open` | If any | Questions still unanswered |
| `changes` | Yes | Short log, newest last |

## 3. Rules

| Rule | Detail |
| :--- | :--- |
| Private data stays out | No home address, personal phone, ID numbers, children's full names or faces. Use `[ask owner]` |
| One source of truth | When something changes, update the brief first, then the design |
| Show it every time | End each reply with the current brief if anything changed, otherwise a one-line reminder that it is available |
| Never invent | A field with no user fact says `open`, not a guess |
| Keep it short | The brief should fit on one screen |

## 4. Resume from a brief

If the user pastes a brief, or says "continue", "make the matching card", or "same style":

1. Read the brief and confirm in one line what you understood.
2. Do not re-ask what it already answers.
3. Apply the change, update `changes`, and show the new brief.
4. For a matching piece, copy `title`, `style`, `palette`, `type`, `language` and `facts`, and change `kind`, `medium` and `outputs`.

If the brief is from an older schema version, map the fields you can and list what is missing under `open`.

## 5. Brief for a kit

```
doeazy-brief: 1
kind: kit
title: Sam's 5th birthday
style: Playful Pastel
shared: palette, type, language, facts
pieces:
  - website: 1 page, countdown, WhatsApp RSVP
  - card: 1080x1350 invite
  - poster: A4 door sign
  - story: 1080x1920
outputs: html, png, pdf
```

Kit rules: [design-kit](design-kit.md).
