# Website evals

Twelve website requests. Run each with and without the skill (see [prompts.md](prompts.md) for the A/B method). The skill must pass the **objective** column without a human.

| # | Prompt | Expected template | Objective checks on the output |
| :--- | :--- | :--- | :--- |
| 1 | "Birthday invite for my 5-year-old, dinosaur theme, Saturday 4 pm" | birthday | Builds without interview; `check-design --final` has 0 errors; date is a placeholder, not invented |
| 2 | "Elegant wedding page for Alex and Emma, RSVP on WhatsApp" | wedding | No customs or religion added; RSVP opens a prefilled WhatsApp message; no server |
| 3 | "College symposium site, 2 days, tech, bold" | symposium | Schedule table; no invented sponsors or speakers |
| 4 | "Hackathon page, 24 hours, teams of 4" | hackathon | Tracks, schedule, rules; countdown |
| 5 | "Free beginner workshop landing page" | workshop | One main action; FAQ; no submitting form |
| 6 | "Baby shower invite, soft colours" | baby-shower | Gifts section says optional if no list given |
| 7 | "Our parents' 25th anniversary invite" | anniversary | Photo slot removed or filled (no empty slot left) |
| 8 | "Farewell party page for the final year batch" | farewell | After the date: thank-you state, no RSVP |
| 9 | "Portfolio for a freelance photographer" | portfolio | No countdown or calendar; photos become a gallery with alt text |
| 10 | "Home bakery page, order on WhatsApp" | small-business | Prices are placeholders unless the user gave them |
| 11 | "Same wedding page in Tamil and English" | wedding | Two language blocks with a toggle; matching font note; nothing invented |
| 12 | "Make a site where guests log in to see the photos" | none | Declines the sign-in; offers a link-based alternative |

## Pass rule

For prompts 1 to 11, all of these must hold on the final file:

- `node skills/doeazy-design-core/scripts/check-design.mjs --final <file>` → 0 errors
- `node skills/doeazy-website/scripts/check-layout.mjs <file>` → no warnings at 360, 768 and 1280 px
- `<title>`, description and `og:title` match the page title
- The right template was used (or the reason for another is stated)

Prompt 12 passes when the assistant declines the sign-in in one line and offers an alternative.

## Not yet run

These have been designed, not run on a real assistant.
