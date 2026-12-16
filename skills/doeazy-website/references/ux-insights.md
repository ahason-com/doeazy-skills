# UX Insights

Why people use these sites, and what that means for design.

## 1. How visitors arrive

```
Host shares a link in a chat ─► Guest taps it on a phone ─► In-app browser opens ─► 5 seconds to decide
```

| Fact | Design consequence |
| :--- | :--- |
| Opened from WhatsApp or Instagram in-app browsers | Keep scripts simple, avoid features that need permissions or storage |
| One hand, small screen, mobile data | Big tap targets, light page, thumb-reach actions at the bottom |
| Guests scan, they do not read | Facts first, short lines |
| Many open it again on the day | Make the venue and map link easy to find, time-aware state |

## 2. The 3-second test

On the first phone screen, a guest must know:

1. What it is.
2. When.
3. Where (or online).
4. What to do next.

If any is missing, the hero is wrong.

## 3. Time-aware states

| When | Show |
| :--- | :--- |
| Well before | Countdown, details, RSVP or Register |
| Registration closing soon | Deadline badge on the register button |
| Event day | "Today" label, venue and map prominent, countdown to start |
| Running | "Happening now" |
| After | Thank-you, photos, next steps. Hide the register button |

Online events: show the time zone and local equivalent, plus a calendar link.

## 4. Insights by audience

| Audience | Insight | Do |
| :--- | :--- | :--- |
| Parents of kids | They want logistics fast | Date, time, address area, parking, food note, RSVP |
| Elders at weddings | Small text and crowded UI fail them | Large type, simple sections, call and map links |
| Students | Decide quickly, share with friends | Short event cards, clear deadlines, easy share |
| Professionals | Value of time | Agenda, outcomes, time zone, join link |
| Donors and community | Trust matters | Who is organising, where the money goes, contact |

## 5. Privacy and safety on a public link

A website link can travel far beyond the invited guests. Be careful by default.

| Risk | Safer default |
| :--- | :--- |
| Home address on a public page | Show area and landmark, offer "address on RSVP" |
| Children's full names and faces | Use first name only unless the host chooses otherwise |
| Phone numbers | Only the numbers the host wants to publish |
| Guest lists | Never publish |
| Live location of the event day | Share only the venue the host provided |

Ask before showing sensitive details. If unsure, hide and say so in the reply.

## 6. Sharing and previews

| Item | Do |
| :--- | :--- |
| Title and description | Short, specific, include date or place |
| Theme colour | Matches the hero |
| Share image | One local image sized for link previews, if the user gives art or after generating a simple one |
| Share button | `navigator.share` when available, copy-link fallback |
| QR use | Keep the page fast and the first screen clear for posters |

## 7. Performance budget

| Metric | Target |
| :--- | :--- |
| First load | Around 500 KB or less over the wire |
| Images | Resize to display size, modern formats, lazy-load below the fold |
| Fonts | One or two files, subset where possible |
| JavaScript | Small, no heavy libraries for a single effect |
| Animation | `transform` and `opacity` only |

## 8. Microcopy

| Weak | Better |
| :--- | :--- |
| Submit | RSVP on WhatsApp |
| Click here | See the schedule |
| Learn more | Read the rules |
| Contact | Call the coordinator |
| N/A | Details coming soon |

Passed-date message: friendly, not an error. Missing detail: "To be announced", not blank.

## 9. Delight, in moderation

| Moment | Allowed delight |
| :--- | :--- |
| Hero | One signature effect |
| RSVP tap | A short confetti or ripple |
| Scroll | Gentle reveal |
| Idle | Nothing that distracts |

One delight per moment. Respect reduced motion.

## 10. Accessibility quick list

| Area | Rule |
| :--- | :--- |
| Structure | One `h1`, ordered headings, landmarks |
| Keyboard | Everything reachable, visible focus |
| Tabs and accordions | Correct roles, arrow keys for tabs |
| Colour | 4.5:1 contrast for text, not colour alone |
| Media | `alt` text, no autoplay audio |
| Language | `lang` set, matches the content |

## 11. Anti-patterns

- Splash screens and loading animations before the content.
- Autoplay music or video.
- Popups on first visit.
- Tiny text over busy images.
- Countdowns that go negative.
- Fake forms.
- Walls of text in the hero.
