---
name: doeazy-diagram
description: Designs clear diagrams from a short chat prompt or from the user's notes and code - flow charts, component and architecture diagrams, sequence diagrams, state machines, entity-relationship diagrams, timelines, org charts, mind maps and network or deployment views - as Mermaid text, SVG or PNG. Use when the user asks to draw, explain or document a process or system. Works with no upload to any service. Follow doeazy-design-core first.
license: MIT
metadata:
  version: "0.2"
---

# Doeazy Diagram (v0.2)

A diagram is for one reader and one question. Draw the smallest picture that answers it. Follow [`doeazy-design-core`](../doeazy-design-core/SKILL.md) for the method, safety rules and export steps.

```
Question + audience ─► Pick the diagram type ─► Extract the parts ─► Draw (≤ 8 boxes) ─► Check ─► Export ─► Split or zoom
```

## 1. Start with the question

| Ask or infer | Example |
| :--- | :--- |
| What should the reader understand? | "How a request moves from the phone to the database" |
| Who is the reader? | New teammate, manager, customer, exam |
| What level of detail? | Overview, or step by step |
| Where will it live? | Chat, README, slide, blog, poster, print |

State the question in one line as part of the brief.

## 2. Pick the right type

| Question | Diagram |
| :--- | :--- |
| What are the steps and decisions? | **Flowchart** |
| Who talks to whom, in what order? | **Sequence diagram** |
| What are the parts and how do they connect? | **Component or architecture diagram** |
| What states does it move through? | **State diagram** |
| What data exists and how is it related? | **Entity-relationship (ER) diagram** |
| What happens over time? | **Timeline or Gantt** |
| Who reports to whom, or what contains what? | **Org chart or tree** |
| How do ideas relate? | **Mind map** |
| Where does it run? | **Deployment or network diagram** |
| What changes between before and after? | **Side-by-side pair of diagrams** |
| What is a user's path? | **User journey or swimlane** |

When two types could work, pick the one that answers the question with fewer shapes.

## 3. Drawing rules

| Rule | Detail |
| :--- | :--- |
| Size | At most 6 to 8 boxes. More means split into an overview plus zoomed diagrams |
| Direction | Left to right or top to bottom, never both mixed. Time goes left to right |
| One idea | One diagram answers one question |
| Labels | Short nouns for boxes, short verbs for arrows. Same words as the user's docs and code |
| Arrows | Every arrow means one thing (calls, sends data, depends on). Label it if it could be misread |
| Crossings | Rearrange to avoid crossed lines. If unavoidable, keep them few |
| Grouping | Use a titled container for a boundary (service, team, network, trust zone) |
| Emphasis | Highlight the important path or the changed part with one accent colour |
| Legend | Only when more than one line style or colour carries meaning |
| Consistency | Same shape for the same kind of thing throughout |
| Honesty | Draw what exists. Mark guesses as "assumed" and unknowns as "?" |

### Shapes and meaning

| Shape | Use |
| :--- | :--- |
| Rounded rectangle | A process or component |
| Diamond | A decision |
| Cylinder | A data store |
| Parallelogram | Input or output |
| Cloud | An external system |
| Person icon | A user or actor |
| Dashed line | Optional, async or indirect |
| Thick line | The main path |

## 4. Style

Keep diagrams plain, calm and readable.

| Topic | Guide |
| :--- | :--- |
| Palette | White or light background, dark text, 1 neutral for boxes, 1 accent for the key path, 1 warning colour for risks |
| Type | One clean sans-serif. 12 to 14 px on screen, larger for slides |
| Boxes | Same height for rows, padding around text, rounded corners |
| Colour use | Colour groups and the key path, never decoration |
| Contrast | 4.5:1 for text. Do not rely on colour alone, add labels or line styles |
| Light and dark | Offer a light version first. A dark version only when asked |

Visual rules: [visual-language](../doeazy-design-core/references/visual-language.md).

## 5. Output formats

| Format | Use | Notes |
| :--- | :--- | :--- |
| **Mermaid text** | READMEs, code hosts, many chat tools | Editable, diff-able, easy to update. Some places (for example some blog systems) do not render it, so check |
| **SVG** | Blogs, slides, print | Scalable. Hand-built or exported from a renderer |
| **PNG** | Chat, social, places that need an image | Export at 2x |
| **ASCII or text tree** | Folder structures, quick notes | For plain text only |
| **HTML with inline SVG** | Interactive or styled single page | Optional hover and zoom |

Default: give Mermaid (so the user can edit) and, when tools are available, also render a PNG or SVG and check it by looking at it. Automatic layout can be unpredictable on larger diagrams: if boxes overlap or lines tangle, simplify, split, or hand-build the SVG. If Mermaid is not supported where the diagram will be used, use SVG or PNG.

## 6. Mermaid starters

Flowchart:

```mermaid
flowchart LR
  A[Start] --> B{Valid input?}
  B -- yes --> C[Process]
  B -- no --> D[Show error]
  C --> E[(Save)]
```

Sequence:

```mermaid
sequenceDiagram
  participant U as User
  participant A as App
  participant S as Server
  U->>A: Tap "Publish"
  A->>S: POST /sites
  S-->>A: 201 Created
  A-->>U: Show link
```

Component view:

```mermaid
flowchart TB
  subgraph Client
    W[Web app]
  end
  subgraph Backend
    API[API] --> DB[(Database)]
  end
  W --> API
```

State:

```mermaid
stateDiagram-v2
  [*] --> Draft
  Draft --> Published: publish
  Published --> Draft: unpublish
  Published --> [*]: delete
```

ER:

```mermaid
erDiagram
  USER ||--o{ SITE : owns
  SITE ||--|{ PAGE : has
```

Check syntax before delivering. When tools are available, render it. In chat only, keep it simple, since small syntax errors break the whole diagram.

## 7. Turning input into a diagram

| Input | How |
| :--- | :--- |
| A description in words | List actors, steps and decisions, then draw |
| Code or config | Extract real names and relationships only. Do not invent components |
| A messy diagram or photo | Redraw cleanly, keep the meaning, mark unclear parts with "?" |
| An existing doc | Draw what the doc says and note contradictions |
| A long process | An overview of 5 to 8 boxes plus zoomed diagrams for the big ones |

Always list assumptions under the diagram in 1 to 3 lines.

## 8. Quality checks

| Check | Pass when |
| :--- | :--- |
| Question | The diagram answers the stated question without a paragraph of explanation |
| Size | At most 8 boxes per diagram |
| Labels | Short, consistent with the user's terms, no jargon the reader lacks |
| Arrows | Direction and meaning are clear, few crossings |
| Accuracy | Every box and arrow is grounded in the user's input |
| Reading order | One obvious start and end |
| Legibility | Readable at the size it will be shown |
| Render | Opened and looked at when tools are available |
| Contrast | Passes, and not colour-only |

## 8a. Text alternative

Add a one to three line description under every diagram (what it shows, the main path). It doubles as alt text and as a fallback where Mermaid does not render.

## 9. Smart extras to offer

- A **zoomed diagram** for the most complex box.
- A **sequence view** to go with a component view (or the reverse).
- A **before and after** pair.
- A **one-sentence caption** and alt text.
- A **slide-ready or poster version** (see `doeazy-poster`).
- A **legend** or **glossary** when the audience is new.

## 10. Follow-ups

| They say | Do |
| :--- | :--- |
| "Add X" | Add only X. If it breaks the 8-box rule, propose a split |
| "Too busy" | Remove detail or split into overview plus zoom |
| "Make it look nicer" | Improve spacing, alignment and palette, keep the content |
| "Different format" | Convert and re-check rendering |
| "Update after the code changed" | Re-read the input, redraw only what changed, say what changed |

## 11. Safety, diagram-specific

- Do not publish diagrams that reveal secrets: keys, passwords, internal hostnames, private IP ranges or customer data.
- Mark security-sensitive architecture as "internal" and ask before putting it in a public place.
- Do not draw systems or relationships the user did not describe and present them as fact.

## Shared references

- Three directions and critique: [design-directions](../doeazy-design-core/references/design-directions.md)
- Kits and matching pieces: [design-kit](../doeazy-design-core/references/design-kit.md)
- Channel sizes and share previews: [share-channels](../doeazy-design-core/references/share-channels.md)
- Accessibility, variants, print preflight: [accessibility](../doeazy-design-core/references/accessibility.md)
- Starting points: [use-case-catalogue](../doeazy-design-core/references/use-case-catalogue.md)
