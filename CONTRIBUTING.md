# Contributing

Thanks for helping. Small, focused pull requests are easiest to review.

## What to contribute

| Kind | Where |
| :--- | :--- |
| New style preset | `skills/doeazy-website/references/design-playbook.md`, section "Style presets" |
| New site blueprint | Same file, section "Page blueprints" |
| Better wording or rules | `skills/doeazy-website/SKILL.md` |
| Shared design rules (type, colour, export) | `skills/doeazy-design-core/` |
| Poster, card, resume, album, 3D gift or diagram rules | `skills/doeazy-<name>/SKILL.md` |
| New skill | `skills/doeazy-<name>/SKILL.md`, and add a row to the routing table in `doeazy-design-core` |

## Skill rules

1. `SKILL.md` starts with frontmatter: `name` and `description`. The description says what the skill does and when to use it.
2. Keep `SKILL.md` short (about 150 to 250 lines). Put detail in `references/`. Do not repeat shared rules: link to `doeazy-design-core`.
3. Lead with a table or diagram, then short bullets.
4. No secrets, personal data, tokens or private URLs.
5. Every skill works with no upload: it produces local files, and has a Safety section (no fake official documents, no invented facts).
6. Only content you have the right to share. No copied copyrighted text or images.
7. Show an example prompt and the result when you add a preset.

## Before you open a PR

- Run `node scripts/validate-skills.mjs`. Fix errors, read warnings.
- Follow [docs/standards.md](docs/standards.md) and add a CHANGELOG line.
- Cite a source and a confidence level for any competitor or market claim.
- Try the change with a real prompt in an AI assistant and note the result.
- Check links and file paths.
- Describe what changed and why in the PR.

By contributing you agree your work is released under the [MIT License](LICENSE).
