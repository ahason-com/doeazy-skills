# Archive

Skills moved out of `skills/` until they are tested against real prompts. They are kept for reference and are not installed or validated.

| Skill | Why archived | To bring back |
| :--- | :--- | :--- |
| `doeazy-resume` | Never run on a real assistant. Crowded field | Pass the eval prompts in [`evals/`](../evals/prompts.md), add a starter file |
| `doeazy-photo-album` | Never run on a real assistant | Same |
| `doeazy-3d-gift` | CSS 3D and printable-model starters never run in a browser or slicer | Same, plus verify the starters |
| `doeazy-poster`, `doeazy-card` | Merged into [`doeazy-poster-card`](../skills/doeazy-poster-card/SKILL.md) | n/a |

To restore one: move it back to `skills/`, fix its relative links, run `node scripts/validate-skills.mjs`.
