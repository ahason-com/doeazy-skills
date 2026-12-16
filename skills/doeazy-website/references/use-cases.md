# Doeazy Use Cases

Pick the closest row, then adapt to the prompt. Mix modules freely. Presets are in [design-playbook.md](design-playbook.md); components in [ui-components.md](ui-components.md).

Priority: birthday, college symposium, workshop and similar events, then wedding. All others follow the same method.

## 1. Personal celebrations

| Use case | Sections | Preset and signature | Smart extras |
| :--- | :--- | :--- | :--- |
| Kids birthday | Hero, countdown, details, plan, venue, polaroids, RSVP | Playful Pastel, floating balloons | Parking note, allergy or food note, return-gift teaser |
| Teen or adult birthday | Hero, countdown, details, venue, dress code, RSVP | Party Neon, aurora or confetti | Playlist link, secret-surprise mode (hide details until date) |
| Baby shower or naming ceremony | Hero, details, venue, wish list link, RSVP | Soft Calm (new), gentle clouds or stars | Registry link, advice-for-parents link, dietary note |
| Anniversary | Hero, story timeline, gallery, event details | Floral Elegant or Dark Luxe, timeline | Then-and-now photo pairs, guest wish link |
| Housewarming | Hero, details, venue, directions, RSVP | Rustic Natural, warm light | Landmark-based directions, parking, shoe-rack note |
| Engagement | Hero, countdown, schedule, venue, gallery, RSVP | Floral Elegant, monogram | Dress code, family introductions, map link |
| Wedding | Hero, countdown, story, events (ceremony, reception), venue, stay and travel, gallery, RSVP | Floral Elegant, Dark Luxe or Rustic Natural | Multi-event tabs, travel help, bilingual toggle, dress code |
| Graduation or farewell party | Hero, details, venue, memory wall, RSVP | Party Neon or Campus Fest | Slideshow of memories, batch messages |
| Festival greeting | Greeting hero, short message, festive motif, share button | Festive Gold (new), lamp or rangoli SVG | Greeting for each family member, "forward on WhatsApp" button |

## 2. College and campus

| Use case | Sections | Preset and signature | Smart extras |
| :--- | :--- | :--- | :--- |
| Technical symposium | Hero, countdown, events (filter), schedule tabs, guests, sponsors, venue, FAQ, register | Tech Bold, aurora and grid | Team-size filter, "which event for me" picker, rules per event |
| Cultural fest | Hero, countdown, events, lineup, schedule, venue, register | Campus Fest or Retro Poster (new), marquee text | Stage-wise lineup, food stalls, entry rules |
| Hackathon | Hero, tracks, prizes (only if given), timeline, rules, FAQ, register | Tech Bold, terminal accents | Judging criteria, team-formation help, tools list |
| Club recruitment | Hero, what we do, roles, process, deadline, apply link | Modern Minimal or Tech Bold | Deadline badge, past projects strip |
| Freshers or farewell | Hero, theme, schedule, dress code, memories, RSVP | Party Neon or Campus Fest | Awards list, photo wall |
| Alumni meet | Hero, agenda, venue, then-and-now gallery, RSVP | Clean Academic | Batch-wise sign-up link, campus tour slot |
| Project or department showcase | Hero, project cards, team, contact | Clean Academic, card grid | Filters by domain, QR-friendly link |

## 3. Learning and community

| Use case | Sections | Preset and signature | Smart extras |
| :--- | :--- | :--- | :--- |
| Workshop (in person or online) | Hero, outcomes, who it is for, agenda, trainer, register, FAQ | Modern Minimal or Tech Bold | Prerequisites checklist, "bring this" list, time-zone line |
| Webinar | Hero (with local time), agenda, speakers, join or register link | Clean Academic, time-zone aware | Add to calendar, reminder note, recording note |
| Meetup or community talk | Hero, topic, speakers, venue, RSVP link | Tech Bold or Modern Minimal | Lightning-talk sign-up link, pizza note |
| Conference | Hero, tracks, schedule tabs, speakers, venue, tickets link | Clean Academic or Dark Luxe | Multi-day tabs, travel and stay |
| School annual day | Hero, programme, performers, chief guest, venue | Campus Fest, warm | Programme order, parent seating and parking note |
| Sports day or tournament | Hero, fixtures, rules, venue, register | Bold Sport (new), diagonal stripes | Fixture table, results later |
| Fundraiser or charity drive | Hero, cause, how to help, link to donate on the organiser's own page | Warm, trustworthy | Progress bar from a number the organiser updates, transparency note |
| Community festival | Hero, programme, map, volunteers, contact | Festive Gold or Campus Fest | Stall map, volunteer sign-up link |

## 4. Personal and business

| Use case | Sections | Preset and signature | Smart extras |
| :--- | :--- | :--- | :--- |
| Personal portfolio | Hero, about, work, contact links | Modern Minimal, big type | Case-study cards, résumé download |
| Photographer or artist | Hero, gallery, about, contact link | Dark Luxe or Modern Minimal, masonry | Series pages (up to 5), print enquiry link |
| Small business page | Hero, offers, hours, location link, contact | Clean Academic or Rustic Natural | Open-now badge (needs the business time zone, use `Intl` with that zone, never the visitor's clock), WhatsApp order link |
| Product launch or coming soon | Hero, teaser, features, date, notify link | Tech Bold or Dark Luxe | Countdown, early-access link |
| Link-in-bio page | Name, short bio, big link buttons | Modern Minimal | Pinned top link, QR-friendly |

## 5. Facts to ask for (only the gaps)

| Group | Needed | Nice to have |
| :--- | :--- | :--- |
| Celebrations | Who, date, time, place | Theme, dress code, RSVP route, photos |
| Campus events | Name, college, dates, venue, event list, register link | Guests, sponsors, rules, contacts, logo |
| Learning events | Title, date, time (and time zone if online), mode, topics, register or join link | Trainer bio, fee, seats, prerequisites |
| Fundraisers | Cause, organiser, how to give (organiser's own page) | Target figure, updates |
| Personal and business | Name, what you do, contact link | Work samples, hours, location |

## 6. New presets used above

| Preset | Palette | Type | Details |
| :--- | :--- | :--- | :--- |
| Soft Calm | Cream `#FFF8F0`, blush `#F6D5D0`, sage `#BFD8C4`, slate `#43506C` | Soft serif display + rounded sans | Clouds, stars, gentle fades |
| Festive Gold | Deep maroon `#5B0F1F`, gold `#E3B23C`, saffron `#F28C28` | Display serif + clean sans | Lamp and rangoli SVG, soft glow |
| Retro Poster | Mustard `#F2B134`, red `#D1402E`, cream `#F5EBD7`, ink `#1E1B18` | Chunky display + grotesque | Halftone dots, stamps, big dates |
| Bold Sport | Black `#0E0E10`, lime `#C6F135`, white | Condensed bold sans | Diagonal stripes, scoreboard digits |

## 7. Sensitive occasions

Memorial or condolence information, health or support causes, emergencies, and similar.

| Rule | Detail |
| :--- | :--- |
| Calm tone | Soft palette, slow fades, no confetti, no marquee, no bouncy motion |
| Facts first | Date, time, place, how to attend, who to contact |
| Respect privacy | Ask the family or organiser what to show. Default to less |
| Plain language | Short, kind, no slogans |
| Layout | One page, large text, one clear action |

## 8. If the use case is new

1. Find the nearest row and copy its blueprint.
2. Ask: who opens this, when, and what must they do? Put that action in the sticky bar.
3. Choose the preset from the tone words, not the category.
4. Add one signature effect that belongs to the subject.
