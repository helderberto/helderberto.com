# Skills page diagrams

Rendered by `npm run diagrams` and inlined on /skills, in this order.

```mermaid
flowchart LR
  accTitle: /hb:review fans out, then converges
  accDescr: The diff goes to parallel read-only reviewers at once: correctness, standards, spec, tests, sensitive data, and audits picked by file type. Their findings merge into one severity-ranked verdict.
  D[Diff] --> C[Correctness]
  D --> S[Standards]
  D --> P[Spec]
  D --> T[Tests]
  D --> R[safe-repo]
  D --> A[Audits]
  C & S & P & T & R & A --> M[Merge]
  M --> V[Verdict]:::accent
  classDef accent fill:#fe000a,stroke:#fe000b,stroke-width:2px
```

```mermaid
flowchart TB
  accTitle: /hb:build --all works the task graph
  accDescr: After one approval, the ready frontier of the task graph fans out to implementers, each in its own worktree. Each finished branch merges into the integration branch. A merge that unblocks tickets loops back and refills the frontier. When every ticket is done or parked, a fresh reviewer checks the integration branch.
  G[Task graph] --> F[Frontier]:::accent
  F --> W1[Worktree 1]
  F --> W2[Worktree n]
  W1 & W2 --> I[Integration branch]
  I -- unblocks --> F
  I -- done --> R[Reviewer]
  classDef accent fill:#fe000a,stroke:#fe000b,stroke-width:2px
```
