# Skill Standards

One shape for every Doeazy skill, so they behave the same, load cheaply and are easy to review. Checked by `scripts/validate-skills.mjs`.

## Basis

| Source | What we follow | Confidence |
| :--- | :--- | :--- |
| [Agent Skills specification](https://agentskills.io/specification) | A skill is a folder with `SKILL.md`. YAML frontmatter has `name` and `description`, optional `license`, `compatibility`, `metadata` | Official site, but only snippets were readable. Re-check before a release |
| Third-party mirrors of the spec | `name`: up to 64 characters, lowercase letters, digits and hyphens, same as the folder name. `description`: up to 1024 characters | Consistent across mirrors, not confirmed on the official page |
| Skill authoring guidance (Anthropic, Gemini CLI) | Agents read only name and description at start. The body loads when the skill matches. Keep the body an index and push detail to reference files. Make descriptions distinct from each other | Guidance pages only partly retrieved |

The numeric limits above are enforced as warnings until confirmed.

## Anatomy

```
skills/doeazy-<name>/
├── SKILL.md              frontmatter + short body (index)
└── references/           detail loaded only when needed
```

| Rule | Detail |
| :--- | :--- |
| Folder and `name` | Identical, lowercase, hyphens, prefix `doeazy-` |
| `description` | One line, up to 1024 characters. Says **what** it makes, **when** to use it, and the typical words a user would say. Distinct from every other skill |
| `license` | `MIT` |
| `metadata.version` | Semantic style `0.x` until stable |
| Body length | About 150 to 250 lines. Longer detail goes to `references/` |
| Links | Relative, must resolve |
| Language | Plain, short sentences. Tables before prose |

## Required sections in every skill

| # | Section | Purpose |
| :--- | :--- | :--- |
| 1 | Title, one-line promise, flow diagram | Orient fast |
| 2 | Link to `doeazy-design-core` | Shared method, no copying |
| 3 | Pick the format or type | Size, output, channel |
| 4 | Facts to collect | Ask only what is missing |
| 5 | Build | Output order, content block at the top, named image slots |
| 6 | Quality checks | Pass/fail table |
| 7 | Smart extras | Two or three, each doable without a backend |
| 8 | Follow-ups | How to handle later changes |
| 9 | Safety, skill-specific | Never lists |

## Shared contracts

| Contract | Where | Used by |
| :--- | :--- | :--- |
| Brief schema (portable, resumable) | [brief-schema](../skills/doeazy-design-core/references/brief-schema.md) | All |
| Visual language | [visual-language](../skills/doeazy-design-core/references/visual-language.md) | All |
| Print and export | [print-and-export](../skills/doeazy-design-core/references/print-and-export.md) | Poster, card, resume, album, gift |
| Accessibility | [accessibility](../skills/doeazy-design-core/references/accessibility.md) | All |
| Share channels | [share-channels](../skills/doeazy-design-core/references/share-channels.md) | All |
| Design directions and critique | [design-directions](../skills/doeazy-design-core/references/design-directions.md) | All |
| Design kits (multi-output) | [design-kit](../skills/doeazy-design-core/references/design-kit.md) | All |
| Use-case catalogue | [use-case-catalogue](../skills/doeazy-design-core/references/use-case-catalogue.md) | Poster, card, resume, album, gift, diagram |

## Output standard

| Rule | Detail |
| :--- | :--- |
| Editable source first | Deliver the source (HTML, SVG, Mermaid, data block) next to any PNG or PDF, so the user or another tool can change it |
| One content block | All names, dates, text and image paths live in one clearly marked block |
| Named image slots | Missing images show a tidy labelled slot |
| Real text | Keep text as text in SVG, HTML and PDF |
| Naming | `kind-subject-size-version`, for example `poster-techfest-a3-v2.pdf` |
| No metadata leaks | Strip location data from shared images |

## Reply standard

1. Brief with an **Assumed** line.
2. What was made and where the files are.
3. Two or three smart extras.
4. An asset invitation when images or text are thin.
5. One question.

## Safety standard

Every skill states what it never does (fake official documents, invented facts, look-alike logins, private data on public material, rights-free use of others' work). The core skill holds the common list. Each skill adds its own.

## Review checklist for pull requests

- [ ] `node scripts/validate-skills.mjs` passes
- [ ] Description is distinct and says what and when
- [ ] No secrets, emails, private URLs or personal data
- [ ] Any new claim about a competitor or the market cites a source and a confidence level
- [ ] Works with no upload and produces local files
- [ ] CHANGELOG entry added

## Added in 0.3

| Rule | Why |
| :--- | :--- |
| Every skill that makes a file ships a **starter** in `assets/` (content block on top, tokens as variables, named image slots) | Output starts from working code, not from prose |
| Keep each `SKILL.md` under about 120 lines; move detail to `references/` or `assets/` | Smaller context, better instruction following |
| **Build first**, show the brief with the result | No interview before value |
| Platform limits (hosting, stack) go in a profile file, not in the skill body | The skill works standalone |
| A skill is added or restored only after it beats no skill in [`evals/prompts.md`](../evals/prompts.md) | Proof over plausibility |
| Untested skills live in `archive/` | `skills/` only holds what is trusted |
| Website templates are generated: edit `templates-src/`, run `node scripts/build-templates.mjs`, never edit `assets/templates/` by hand | One fix reaches all templates |
| New starters and templates must pass `node scripts/selftest.mjs` | A broken starter is worse than none |
| Descriptions must pass `scripts/check-triggers.mjs` with new sample requests added to `evals/triggers.json` | The skill must fire on the words users type |
