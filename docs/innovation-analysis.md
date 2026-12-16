# Innovation Analysis

Ideas that could set the skills apart, scored and sorted. Scores are my judgement, not data. Impact and fit are 1 to 5, effort is S, M or L.

```
Ideas ─► Score (impact, effort, fit, risk) ─► Build now / Later / Drop ─► Check against research
```

## 1. Scored ideas

| # | Idea | Impact | Effort | Fit | Risk | Decision |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **Design kit**: one brief produces a matching set (site, card, poster, story, QR) | 5 | M | 5 | Low | **Built** |
| 2 | **Portable brief**: a plain-text brief the user keeps and pastes into any assistant to resume or restyle | 5 | S | 5 | Low | **Built** |
| 3 | **Three directions** and a self-critique before delivery | 4 | S | 5 | Low | **Built** (round 2) |
| 4 | **Accessibility-first**: contrast, text alternatives, large-print and screen-reader friendly variants | 4 | S | 5 | Low | **Built** |
| 5 | **Print preflight**: a checklist before sending to a printer | 4 | S | 4 | Low | **Built** (in accessibility and print checks) |
| 6 | **Change log in the brief**, so late edits are small and reversible | 4 | S | 5 | Low | **Built** |
| 7 | **Honesty guard** for resumes and notices: draft, review, label samples | 4 | S | 5 | Low | **Built** (round 3) |
| 8 | **Share-ready by default**: chat sizes, preview card, caption, reply link | 4 | S | 5 | Low | **Built** (round 4) |
| 9 | **Low-data mode**: tiny files and no web fonts for weak connections | 3 | S | 4 | Low | **Built** (in accessibility) |
| 10 | **Voice-first prompting**: accept spoken, messy prompts and answer with picture options | 3 | M | 3 | Medium | Later |
| 11 | **Regional language packs**: tested font and layout rules per script | 4 | L | 4 | Medium | Later. Start with Tamil and Hindi notes |
| 12 | **Brand kit memory**: reuse a user's logo, colours and fonts across pieces | 4 | M | 4 | Medium | Later. Needs storage, so it belongs with the connector |
| 13 | **Skill self-tests**: a prompt suite and expected behaviour per skill | 4 | M | 5 | Low | Later. Extend `docs/prompt-tests.md` |
| 14 | **Live preview without a connector**: a single HTML file that renders every output type locally | 3 | M | 4 | Medium | Later |
| 15 | **Community presets**: users add presets via pull requests | 3 | S | 4 | Low | Open through CONTRIBUTING |
| 16 | **Auto-generated alt text and captions for every piece** | 3 | S | 4 | Low | **Built** (in accessibility) |
| 17 | **Marketplace of paid templates** | 2 | L | 2 | High | Drop for now. Conflicts with the open core |

## 2. What the research says about the ideas

| Idea | Support |
| :--- | :--- |
| Design kit | Market research: people send digital and print versions together, and use several formats on chat |
| Portable brief | Competitor gap: editors keep your work in their account, ours is portable |
| Honesty guard | Resume sources warn about invented experience |
| Share-ready | Chat is the main channel in the sources found |
| Brand kit memory | Common in design editors, needs an account, so it is a connector feature |

## 3. Built in this round

| File | Adds |
| :--- | :--- |
| [design-kit](../skills/doeazy-design-core/references/design-kit.md) | Kit recipes per occasion, shared tokens, order of work, consistency checks |
| [accessibility](../skills/doeazy-design-core/references/accessibility.md) | Contrast, text alternatives, large-print and low-data variants, print preflight, per-skill checks |
| [brief-schema](../skills/doeazy-design-core/references/brief-schema.md) | Portable brief and resume protocol (round 1) |

## 4. Not built, and why

| Idea | Reason |
| :--- | :--- |
| Brand kit memory | Needs persistent storage per user, belongs in the private connector |
| Template marketplace | Against the open-core decision |
| Voice-first | Depends on the assistant, little a skill can add beyond handling messy prompts, which it already does |

## 5. Next experiments

| # | Experiment | Success looks like |
| :--- | :--- | :--- |
| 1 | Ask three users to make a kit and resume it a day later from the pasted brief | They need no re-explaining |
| 2 | Compare delivery with and without the critique step on five prompts | Fewer generic results |
| 3 | Test chat-image legibility after recompression | Text stays readable |
| 4 | Run the accessibility checks on every example | No failures, or known fixes |
