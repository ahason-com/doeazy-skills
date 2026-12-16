# Competitor and Alternative Tools

Researched 2026-12-17 from web search results. Most sources are vendor blogs or affiliate reviews, so **treat every claim as low to medium confidence** and re-check before quoting. Pricing is left out on purpose because it changes often.

```
Where Doeazy skills sit

  Design editors          AI site builders        Diagram tools         Resume tools
  Canva, Adobe Express    Wix, Framer, Lovable    Eraser, Mermaid,      Rezi, Teal, others
  Figma Make              Bolt, v0                Excalidraw, Miro
        \                      |                        |                   /
         └────────── Doeazy skills: open instructions that make any chat assistant
                     produce these, with no account and no upload ─────────┘
```

## 1. What each group does

| Group | Examples | Strength found in sources | Limit found in sources |
| :--- | :--- | :--- | :--- |
| Design editors | Canva (Magic Studio), Adobe Express, Figma Make | Canva: easiest for non-designers, many formats. Adobe Express: fits Adobe users, Firefly generation. Figma Make: turns prompts or designs into prototypes and apps | Figma is less suited to high-volume marketing content. AI actions may use credits |
| Design in chat | Canva connector for ChatGPT and Claude | Creates and edits real Canva designs from a chat. Output is an ordinary editable Canva file. Setup is in the assistant's connector settings | Needs a Canva account and a plan that includes the connector. Sources disagree on which plans |
| Website builders | Wix, Framer | Wix: guided questions about the business, good for small businesses. Framer: design-led marketing sites | Site lives on their platform |
| AI app builders | Lovable, Bolt, v0 | Fast draft of functional apps and UI. Lovable can export code to GitHub | v0 gives code only, hosting is the user's job. Conversion and polish still need a human eye |
| Diagram tools | Eraser, Mermaid Chart, Excalidraw, Miro, Whimsical, Lucidchart, Napkin | Eraser: diagram-as-code plus an editor. Mermaid: text-first, open source. Excalidraw: quick sketches | Mermaid layout can be unpredictable for large diagrams, fewer diagram types. Excalidraw is not built for architecture conventions. Free AI use is capped |
| Resume tools | Rezi, Teal, VisualCV and others | ATS checks, job tracking, tailoring | AI can invent experience a job title implies. Sources advise AI drafts and humans finalise |
| Coding agents | Claude Code and similar | Can write Mermaid or PlantUML straight from source code | Needs a developer setup |

## 2. Where Doeazy skills are different

| Difference | Why it matters |
| :--- | :--- |
| Open and portable | Plain markdown, works in any assistant that reads skills or instructions. No lock-in |
| No account or upload | Output is local files the user keeps |
| One method for many outputs | Website, poster, card, resume, album, 3D gift and diagram share one brief and style |
| Honest by rule | No invented facts, no fake official documents, privacy defaults |
| Built for chat prompts | Listens for tone, audience and culture in the user's own words |
| Optional hosting | The private Doeazy connector adds live links later (see ADR 0004) |

## 3. Where Doeazy skills are weaker

| Gap | Honest note |
| :--- | :--- |
| No visual editor | The user edits through chat or edits the source file |
| No stock library or brand kit | Relies on the user's own images and open-licence fonts |
| Output quality depends on the assistant | A weaker model follows the skill less well |
| No collaboration or sharing built in | Until the connector exists |
| No real-time preview unless the assistant can render | Chat-only runs give source files |

## 4. What we adopted

| Observation | Rule added | Where |
| :--- | :--- | :--- |
| Canva output stays editable | **Editable source first**: always deliver the source next to PNG and PDF | `docs/standards.md`, core skill |
| Wix asks guided questions, then builds | Keep to **one question** and an Assumed line, never a long form | Already in core, now stated as a rule |
| Eraser pairs diagram-as-code with an editor | Give Mermaid **and** a rendered SVG or PNG, and a text version for editing | `doeazy-diagram` |
| Mermaid layout can be unpredictable | **Render and look** before delivering, offer hand-built SVG when layout matters | `doeazy-diagram` |
| Resume AI can hallucinate experience | **Draft, then human review**, show each wording change, and run a text-layer copy test | `doeazy-resume` |
| v0 leaves hosting to the user | State clearly what the user must do to publish when there is no connector | `doeazy-website`, core |
| Canva credits and plan limits | Say up front when a step needs a paid or external service, and offer a free path | Core |
| Design editors are strong on formats | Keep size tables and channel sizes current | `share-channels.md` |

## 5. Not adopted, and why

| Idea | Reason |
| :--- | :--- |
| Large template or stock library | Needs licensing and storage, outside an open instruction repo |
| Account system or credits | Belongs to the connector, not the skills |
| Real-time multi-user editing | Out of scope for skills |

## 6. Sources

| Topic | Link |
| :--- | :--- |
| AI design tools overview | [CrazyEgg](https://www.crazyegg.com/blog/ai-design-tools/), [IMG.LY](https://img.ly/blog/vibe-design-tools-compared/) |
| AI website builders | [DEV Community comparison](https://dev.to/linaberg_smota/best-ai-website-builders-comparison-reviews-2026-14c6), [Framer compare](https://www.framer.com/compare) |
| Canva connector | [Canva help](https://www.canva.com/en/help/mcp-agent-setup/), [Canva for Claude](https://www.canva.com/ai-connector/claude/) |
| Diagram tools | [Eraser guide](https://www.eraser.io/guides/best-ai-diagram-tools-in-2025), [DEV Community](https://dev.to/noahm/ai-diagramming-tools-for-developers-1mkj) |
| Resume tools | [Copyleaks](https://copyleaks.com/blog/ai-resume-builders), [Jobscan](https://www.jobscan.co/blog/best-ai-resume-builders) |

Refresh this file every few months. When a claim changes, update the confidence column and the rule that depends on it.
