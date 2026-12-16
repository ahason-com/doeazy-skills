# Share Channels

Design for where the piece will be seen. Sizes and behaviours change, so **check the current platform guidance** before a print run or a campaign. These are working defaults.

```
Piece ─► Channel ─► Size + weight ─► Preview image ─► Caption text ─► Privacy check
```

## 1. Channel table

| Channel | Format | Size | Notes |
| :--- | :--- | :--- | :--- |
| Chat message (image) | PNG or JPEG | 1080 × 1350 px, 4:5 | Text large enough for a phone, key content in the centre |
| Chat status or story | PNG or JPEG | 1080 × 1920 px, 9:16 | Keep text inside the middle safe zone, apps overlay buttons at the top and bottom |
| Chat message (link) | URL to a page | Preview image 1200 × 630 px | Set title, description and image so the link shows a card |
| Chat message (document) | PDF | A4 or A5 | Good for schedules and resumes. Keep the file small |
| Feed post | PNG or JPEG | 1080 × 1350 px or 1080 × 1080 px | Bold, readable at thumbnail size |
| Email | HTML or PDF attachment | 600 px wide layout | Plain fallback text |
| Print at home or office | PDF | A4 or Letter | No bleed, margins of 10 mm or more |
| Print shop | PDF | Their template | 3 mm bleed, fonts embedded, ask for a proof |
| Screen at an event | 16:9 PNG or PDF slide | 1920 × 1080 px | Huge type, 5 words per line at most |
| Website | HTML | Responsive | Share preview tags, small first load |

## 2. File weight

| Use | Target |
| :--- | :--- |
| Chat image | Under about 1 MB, so it sends fast on a weak connection |
| Link preview image | Under about 300 KB |
| PDF to share | Under about 5 MB |
| Web page first load | Under about 500 KB |

Chat apps recompress images. Make text big and contrast high so it survives. Share the original as a **document** when quality matters.

## 3. Preview card for a link

| Tag | Content |
| :--- | :--- |
| Title | Event or person name, under about 60 characters |
| Description | One line with date and place, under about 110 characters |
| Image | 1200 × 630 px, title readable at thumbnail size |
| Theme colour | The palette's main colour |

For public pages, show no private details in the preview.

## 4. Chat-style invite

Three frames that read like a short chat thread, built as images or one page:

| Frame | Content |
| :--- | :--- |
| 1 | A friendly line and the name |
| 2 | Date, time, place, with a map link |
| 3 | How to reply (a prefilled message link) |

## 5. Video invite (storyboard)

If no video tool is available, deliver a **storyboard** the user can turn into a video in any editor, plus an animated HTML page as a preview.

| Scene | Seconds | Content |
| :--- | :--- | :--- |
| 1 | 3 | Title card |
| 2 | 4 | Photo with a short line |
| 3 | 4 | Photo with a short line |
| 4 | 4 | Date, time, place |
| 5 | 3 | How to reply |

Keep it under about 20 seconds, 9:16, large text, captions on.

## 6. Reply links

| Need | Pattern |
| :--- | :--- |
| Chat reply | A link that opens a chat with a prefilled message, with the organiser's number as the user gives it |
| Call | `tel:` link |
| Email | `mailto:` link with subject and body filled |
| Map | A link to a map search for the venue |
| Calendar | An `.ics` file built from the facts |
| Form | The organiser's own form link |

Never collect replies on the page itself. Never put a personal phone number on a public page without the owner's say.

## 7. Print and digital pair

Offer both from one design: the print file with bleed and the chat image. Same palette, type and facts, different sizes. They are laid out separately, not stretched.

## 8. Region-aware defaults (only when the user says where they are)

| If the user says | Consider |
| :--- | :--- |
| India | Chat as the main channel. Day-month-year dates. Bilingual layouts. Rupee symbol. The 12-hour clock with am and pm. Offer a print version for elders |
| A different region | Ask once for date format, language, paper size and currency |

Never assume. Put the choice under **Assumed** or ask.

## 9. Caption text

Offer a short caption the user can paste with the piece.

```
You're invited to [name]'s [occasion]!
[Day, date] at [time], [place].
Please reply here by [date].
```

Fill it only from the user's facts. Missing items stay as brackets.

## 10. Privacy check before sharing

| Check | Pass when |
| :--- | :--- |
| Public link | No home address, personal phone or children's full names |
| Images | Location metadata removed |
| Preview | Title and image safe to show to anyone who sees the link |
| Group | The user knows who can forward it |
