# Mermaid starters

Copy one, rename the nodes, keep it small.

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

