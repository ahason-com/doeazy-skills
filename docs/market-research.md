# Market Research

Researched 2026-12-17 from web search. **Evidence is thin.** I found no hard market-size or adoption statistics, and most sources are vendor or affiliate blogs. Everything below is a working hypothesis to test with real users, not a fact.

```
Who          ─►  What they need       ─►  How they share     ─►  What the skills must do
Hosts, students     A good-looking          WhatsApp first        Phone-first outputs,
Small sellers       thing, today, free      Print sometimes       share-ready sizes, no signup
Job seekers
Developers
```

## 1. Segments and jobs to be done

| Segment | Job to be done | Typical pieces | Evidence |
| :--- | :--- | :--- | :--- |
| Hosts of family events | "Invite people, look good, change details later" | Invite page, card, story, poster | Several vendor and press sources describe digital and WhatsApp invites as common in India for weddings, birthdays, anniversaries, baby showers. Older press notes lower cost, easy edits, no postage, easier RSVP tracking |
| College and club organisers | "Promote an event, get sign-ups, look professional" | Poster, event page, ticket, schedule | Matches your own use-case priority. No source found |
| Small sellers and local shops | "Show what I sell, take orders on chat" | Offer poster, menu card, WhatsApp order link, visiting card | No source found. Hypothesis from the bakery tests |
| Job seekers and students | "Get shortlisted, stay honest" | Resume, portfolio page | Sources say AI resume builders can hallucinate experience, and advise human review |
| Developers and teams | "Explain a system" | Flow, sequence, component diagrams | Sources show a busy tool market for text-to-diagram |
| Families and gift givers | "Make something personal" | Photo album, 3D gift, card | No source found |

## 2. What the evidence suggests

| Finding | Confidence | Source type |
| :--- | :--- | :--- |
| Digital invites are common in India, sent over WhatsApp and email | Medium | Press and vendor blogs, some dated (2013, 2018) |
| Common WhatsApp formats: text, card image, video, website link, chat-style invite | Low to medium | Vendor blogs |
| Many families still want a physical card, some send both | Medium | Press |
| Cost, easy edits and RSVP tracking are the stated reasons | Low to medium | Press, vendor blogs |
| Resume AI needs human review | Medium | Several independent reviews |
| Text-to-diagram is a crowded tool category | Medium | Comparison articles |

## 3. Implications for the skills

| Insight | Change | Where |
| :--- | :--- | :--- |
| WhatsApp is the main channel for many invites | A **share-channels** guide: sizes, file weights, preview image, caption text, status vs chat | [share-channels](../skills/doeazy-design-core/references/share-channels.md) |
| People send both digital and print | Offer a **print and digital pair** from one design | [design-kit](../skills/doeazy-design-core/references/design-kit.md) |
| Chat-style and video formats are popular | Offer a **chat-style invite** (3 frames) and a **storyboard** for a video invite | [share-channels](../skills/doeazy-design-core/references/share-channels.md) |
| Hosts change details late | **Single content block** and **change log** so edits are small | Standards, brief schema |
| Small sellers need orders without a backend | WhatsApp order link patterns, menu card, offer poster | [use-case-catalogue](../skills/doeazy-design-core/references/use-case-catalogue.md) |
| Job seekers need trust | Draft and review rules, copy test, no invented facts | `doeazy-resume` |
| Regional languages matter | Bilingual patterns and script-aware fonts, only when the user asks for them | Core, design directions |

## 4. Assumptions to test

| # | Hypothesis | How to test |
| :--- | :--- | :--- |
| 1 | Most first-time users want an invite or event page | Ask early users what they made first |
| 2 | Users will send photos when asked clearly | Track how often a photo is supplied after the invitation line |
| 3 | A WhatsApp-sized image matters as much as a web page | Ask which they shared |
| 4 | Students and clubs want poster plus page together | Count kit requests |
| 5 | Sellers want order links more than a full site | Compare requests |
| 6 | Users will accept "sample, not official" labels | Watch for pushback |

## 5. Region note

Some findings are about India. The skills must **never assume the user's region**. Region-specific guidance in the share-channels guide is conditional ("if the user says they are in India...").

## 6. Sources

| Topic | Link |
| :--- | :--- |
| Digital and WhatsApp invites, India | [WedMeGood guide](https://www.wedmegood.com/blog/how-to-create-a-whatsapp-wedding-invitation-a-know-it-all-guide/), [WeddingWire India](https://weddingwire.in/wedding-tips/whatsapp-invitation--c5352), [Hindustan Times via PressReader](https://www.pressreader.com/india/ht-city/20180506/281509341815329) |
| Digital invites for events | [InviteCrafter](https://invitecrafter.com/blog/digital-invitations-that-wow-make-every-celebration-special-with-invitecrafter) |
| Resume AI caution | [Copyleaks](https://copyleaks.com/blog/ai-resume-builders) |

## 7. Next research

- Interview 5 to 10 real hosts and organisers.
- Collect real prompts from early users and add them to `docs/prompt-tests.md`.
- Find independent adoption data for messaging-app invitations and for small-seller chat ordering.
