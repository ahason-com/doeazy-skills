---
name: doeazy-resume
description: Designs resumes and CVs from the user's own details, as a clean one or two page A4 or US Letter layout (HTML to PDF, or text-based PDF). Use when the user wants a new resume, a restyle of their resume, a tailored version for a job, a portfolio one-pager, or a matching cover letter header. Works with no upload to any service. Never invents experience. Follow doeazy-design-core first.
license: MIT
metadata:
  version: "0.2"
---

# Doeazy Resume (v0.2)

A resume is read in seconds, often by software first. Make it clear, honest and easy to scan. Follow [`doeazy-design-core`](../doeazy-design-core/SKILL.md) for the method, safety rules and export steps.

```
User's facts ─► Goal (role, level) ─► Brief ─► Structure ─► Build ─► Check (ATS + 6-second scan) ─► Export ─► Variants
```

## 1. Honesty rules (strict)

| Rule | Detail |
| :--- | :--- |
| Only the user's facts | Never invent jobs, titles, dates, degrees, skills, numbers or achievements |
| No inflated claims | Rewording is fine, changing meaning is not |
| Placeholders | Missing items are labelled `[add: ...]`, never filled with guesses |
| Numbers | Use a figure only if the user gave it. Ask for one when a bullet is vague ("how many, how much, how fast?") |
| Every edit shown | When tailoring, say what changed and why, so the user can approve it |
| Contact details | Only what the user supplies. Ask before including a home address |
| Photos and personal data | Omit by default. Add only if the user's region or employer expects it |

If the user supplies an existing resume, treat it as theirs: restyle freely, but propose each wording change separately instead of silently rewriting.

AI drafts, the user decides. Show every wording change before applying it, and never ship a bullet the user has not seen.

## 2. Collect

| Section | Needs |
| :--- | :--- |
| Header | Name, role headline, email, phone, city, links (portfolio, code, professional profile) |
| Summary | 2 to 3 lines about their focus, optional |
| Experience | Employer, title, dates, 3 to 5 bullets each (what they did, with what, result) |
| Projects | Name, one line, stack, link, result |
| Education | Degree, school, years, notable results |
| Skills | Grouped, only those they use |
| Extras | Certifications, awards, publications, languages, volunteering |

Target role and level (student, early career, experienced, career change) decide the structure.

## 3. Structure by level

| Level | Order | Length |
| :--- | :--- | :--- |
| Student or fresher | Header, Education, Projects, Skills, Experience or internships, Extras | 1 page |
| Early career | Header, Summary, Experience, Projects, Skills, Education | 1 page |
| Experienced | Header, Summary, Experience, Skills, Education, Extras | 1 to 2 pages |
| Career change | Header, Summary aimed at the new role, Relevant skills, Projects, Experience, Education | 1 page |
| Creative or portfolio | A clean one-pager plus a link to a portfolio site (see `doeazy-website`) | 1 page |

Use reverse-chronological order within a section.

## 4. Bullets

```
Action verb + what you did + how or with what + result
```

| Weak | Better (needs the user's real facts) |
| :--- | :--- |
| Responsible for testing | Wrote automated tests for [system], cutting [measure] by [value the user gave] |
| Worked on website | Built [feature] using [tools], used by [audience the user gave] |

- Start with a strong verb, past tense for past roles.
- One idea per bullet, 1 to 2 lines.
- Drop filler and anything older than about 10 to 15 years unless it matters.

## 5. Design rules

| Topic | Guide |
| :--- | :--- |
| Page | A4 or US Letter by region. Margins about 15 to 20 mm |
| Columns | One main column is safest. A narrow sidebar for skills is fine if the reading order stays clear |
| Type | 1 or 2 families. Body 10 to 11 pt, name 20 to 28 pt, section titles 11 to 13 pt |
| Hierarchy | Name, role headline, section titles, job titles, bullets |
| Colour | Black or dark grey text, one accent for titles and links |
| Spacing | Consistent gaps between sections and entries |
| Icons and graphics | Few or none. No skill bars, star ratings or percentage charts |
| Links | Short, readable, working |
| Photo | Off by default |

Visual rules: [visual-language](../doeazy-design-core/references/visual-language.md).

## 6. Make it machine-readable (ATS-friendly)

| Do | Avoid |
| :--- | :--- |
| Real text in the PDF, so it can be selected and searched | Text inside images |
| **Copy test:** select all, paste into a plain text editor, and check the order and spelling survive | Columns that scramble when pasted |
| Standard section names (Experience, Education, Skills) | Cute section names |
| Simple bullets and plain dates | Tables for core content, text boxes, headers and footers that hold key facts |
| Name the file `Firstname-Lastname-Role.pdf` | Generic names like `resume1.pdf` |
| Keywords from the job post, only where the user truly has the skill | Keyword stuffing, hidden text |

## 7. Build

Preferred output:

| Output | Notes |
| :--- | :--- |
| One HTML file with print CSS, then Save as PDF | Easy to edit and restyle |
| Text-based PDF | Where tools are available. Check that text is selectable |
| Plain text or Markdown version | For online forms that strip formatting |

Put all content in one block (a data object or clearly marked sections) so tailoring does not touch the layout. Use `@page` size and `break-inside: avoid` on entries so a job does not split across pages.

## 8. Quality checks

| Check | Pass when |
| :--- | :--- |
| Six-second scan | Name, role, and the strongest experience are found at once |
| Facts | Every date, title and number came from the user |
| Length | Fits the target pages, no orphan lines or a lonely last bullet |
| Consistency | Same date format, same bullet style, same tense rules |
| Spelling | Names of tools and places spelled correctly |
| Text layer | PDF text selectable, reading order correct |
| Links | Present and correct |
| Contrast and size | Print and screen readable |

## 9. Tailor for a job (on request)

1. Ask for the job post.
2. List matched and missing keywords, but add a keyword only if the user truly has that skill.
3. Reorder bullets and sections to put the most relevant first.
4. Show a short list of changes for the user's approval, then apply it.
5. Name each version by role.

## 10. Smart extras to offer

- A **tailored version** for a specific job.
- A matching **cover letter header** and one-page letter layout (the user supplies the content).
- A **portfolio page** (see `doeazy-website`).
- A **plain-text version** for online forms.
- A **one-line pitch** and a profile summary for professional networks.

## 11. Safety, resume-specific

- No fake employers, degrees, certificates or references.
- No copying another person's resume wording or layout as if it were the user's.
- Do not collect sensitive personal data (government IDs, bank details, date of birth, marital status) unless the user's region and the employer explicitly require it, and then only as the user provides.
- Ask before putting a home address, a personal phone or a photo on a document that will be shared widely.

## Shared references

- Three directions and critique: [design-directions](../doeazy-design-core/references/design-directions.md)
- Kits and matching pieces: [design-kit](../doeazy-design-core/references/design-kit.md)
- Channel sizes and share previews: [share-channels](../doeazy-design-core/references/share-channels.md)
- Accessibility, variants, print preflight: [accessibility](../doeazy-design-core/references/accessibility.md)
- Starting points: [use-case-catalogue](../doeazy-design-core/references/use-case-catalogue.md)
