---
name: untangle
description: Use when the user wants to see the structure or relationships in something: code dependencies, architecture, data flow, business process, product requirements, investment logic, decision trees, state machines, or entity relationships. Produce one faithful Mermaid diagram as the source of truth, with English labels by default and code identifiers preserved exactly. Do not use for a single item, a flat list, or steps with no branching.
---

# Untangle — content -> structure diagram

Make the hidden structure in something visible as one clean Mermaid diagram. Use this
for code, architecture, prose notes, business flows, product requirements, research
logic, or investment theses when the reader will understand the relationships faster
as a picture than as text.

Core rule: **Mermaid is the source of truth. HTML/SVG/PNG are derived render targets.**
The agent writes Mermaid only; use `viewer.html` and `scripts/render.sh` to render.

## 1. Is it worth drawing?

Draw when you can name **at least 3 entities with explicit relationships** forming an
archetype below. Skip and say why for a single thing, a flat list, a trivial 2-node
fact, or a how-to with no branching.

**One request -> one main diagram.** Choose the diagram that carries the main structure.

## 2. Pick the archetype

| Archetype | Use when | Mermaid |
|---|---|---|
| Dependency / relationship | modules, packages, services, teams, claims, drivers | `flowchart` |
| Architecture / layers | system split into tiers or boundaries | `flowchart` + `subgraph` |
| Data flow / pipeline | data moving through stages or transforms | `flowchart TB` or `flowchart LR` |
| Call / control flow | function, job, request, or command path | `flowchart` |
| Product / business flow | actors, states, handoffs, conversion, approval | `flowchart` or `sequenceDiagram` |
| State machine | states and transitions | `stateDiagram-v2` |
| Sequence / interaction | actors exchanging messages over time | `sequenceDiagram` |
| Entity relationship | data model, tables, ownership | `erDiagram` |
| Decision / scenario tree | branching choices -> outcomes | `flowchart` |
| Driver / attribution | many factors -> one result or thesis | `flowchart` |

Default to `flowchart TB` + ELK unless the content is clearly states, sequence, or ER.
Use `flowchart LR` only for short pipelines that will not become a very wide strip.

## 3. Language and evidence

- Default language is English for labels, legends, and edge text.
- If the user explicitly requests another language, use that language for prose labels
  while preserving code identifiers exactly.
- Preserve code identifiers as written: file paths, functions, classes, tables, columns,
  commands, env vars, URLs, issue or PR numbers.
- Be faithful. Never invent a module, edge, relationship, source, or number.
- Quantify aggressively when real numbers are available or can be gathered by reading
  source files, logs, databases, tests, or docs. Good diagrams expose bottlenecks with
  values like `42/48`, `87.5%`, `252 -> 24 -> 7`, cost, latency, count, or share.
- If a number is unavailable, say `unknown`, `not measured`, or `TBD`; do not fake
  precision.

## 4. Colour axis

The palette is fixed; its meaning changes per diagram. The visual style should feel
calm, Apple-like, and lightly futuristic: soft fills, restrained borders, compact type,
and low visual noise. Pick **one** judgment axis and state it in a short legend:
criticality, status, layer, hot path, ownership, confidence, risk, pressure, or evidence
strength.

Copy these classDefs verbatim:

```mermaid
classDef hero    fill:#eefdf8,stroke:#2fd6a3,stroke-width:2px,color:#0b3b2e;
classDef signal  fill:#f1f8ff,stroke:#5ac8fa,stroke-width:1.8px,color:#123a5f;
classDef pending fill:#fff8e7,stroke:#ffb340,stroke-width:1.6px,stroke-dasharray:4 3,color:#5c3b00;
classDef risk    fill:#fff1f2,stroke:#ff453a,stroke-width:1.8px,color:#6b1010;
classDef muted   fill:#f7f8fb,stroke:#d7dde8,color:#6e7785;
classDef neutral fill:#f5f7fa,stroke:#c9d1dc,color:#24292f;
```

Common meanings:

- Codebase deps: green = core module, blue = entry point, amber = external or optional,
  red = risky or cyclic, gray = context.
- Product flow: green = desired path, blue = signal or intake, amber = waiting or manual,
  red = drop-off or blocker, gray = background.
- Investment logic: green = thesis core, blue = observable evidence, amber = assumption,
  red = risk, gray = context.
- Refactor or migration: green = done, blue = active owner, amber = WIP, red = blocked,
  gray = todo or untouched.

Use a `📌` tag on the node the user is focused on. Keep labels short.

## 5. House style template

Use front matter config, not `init` directives:

```mermaid
---
config:
  layout: elk
  theme: base
  themeVariables:
    background: "#ffffff"
    primaryColor: "#f5f7fa"
    primaryTextColor: "#1d1d1f"
    primaryBorderColor: "#d8dde6"
    clusterBkg: "#fbfbfd"
    clusterBorder: "#e5e7eb"
    fontFamily: "Helvetica Neue, Arial, PingFang SC, Microsoft YaHei, sans-serif"
    fontSize: "12px"
    lineColor: "#c2cad6"
    edgeLabelBackground: "#ffffff"
  flowchart:
    curve: linear
    padding: 12
---
flowchart TB
    legend["Legend: axis=status; green=verified, blue=entry point, amber=needs confirmation, red=risk, gray=context"]

    A["📌 Subject"]
    B["Related entity"]
    C["Outcome"]

    A -->|relationship| B
    B -->|leads to| C

    classDef hero    fill:#eefdf8,stroke:#2fd6a3,stroke-width:2px,color:#0b3b2e;
    classDef signal  fill:#f1f8ff,stroke:#5ac8fa,stroke-width:1.8px,color:#123a5f;
    classDef pending fill:#fff8e7,stroke:#ffb340,stroke-width:1.6px,stroke-dasharray:4 3,color:#5c3b00;
    classDef risk    fill:#fff1f2,stroke:#ff453a,stroke-width:1.8px,color:#6b1010;
    classDef muted   fill:#f7f8fb,stroke:#d7dde8,color:#6e7785;
    classDef neutral fill:#f5f7fa,stroke:#c9d1dc,color:#24292f;

    class A hero;
    class B signal;
    class C neutral;
```

Layout conventions:

- Use ELK layout for complex flowcharts.
- Use the least-curvy connector setting: `curve: linear`. ELK may still route around
  boxes with angled or slightly rounded elbows, but avoid spline-like curves such as
  `basis`, `natural`, `cardinal`, `catmullRom`, `monotone`, or `bump`.
- For node copy, prefer a bold title line plus 2-4 short lines. Bullet-like `•` lines
  are supported when wrapped in a left-aligned HTML label, e.g.
  `<div style='text-align:left'><b>2. AI identity gate</b><br/>• input<br/>• output</div>`.
  Avoid real `<ul><li>` lists; Mermaid renderers are less consistent with them.
- Use subgraphs only when they clarify a real boundary.
- Keep the main reading path as a short spine, then attach local branches. Avoid long
  cross-subgraph edges; they are where diagrams start looking like cable management
  after a deadline.
- Optimise for readability, not exhaustiveness. A public/demo diagram should usually
  stay around 10-24 meaningful nodes and 12-30 visible edges. Collapse repeated modules,
  legacy paths, and error branches into callout nodes instead of drawing every edge.
- Prefer one strong left-to-right or top-to-bottom flow. If the diagram needs many
  backward edges, it is probably the wrong archetype or too detailed.
- For public demos and videos, prefer a hybrid board composition: collapse the main
  path into 4-8 wider stage cards, then attach side callouts for skips, risks,
  caveats, and user-visible outputs. Use inline arrows inside a card for local chains
  such as `camera -> capture.py -> frame`; do not explode every internal step into a
  separate node.
- Do not rely on `direction LR` inside ELK subgraphs for this effect; renderers often
  ignore it. Use stage cards, fewer nodes, and side callouts instead.
- Use pure `flowchart LR` only for short chains. Use pure vertical `flowchart TB` only
  when each stage has one dominant node. Most real demos should be hybrid.
- Number sequential edges `1/2/3` when reading order matters.
- Accent at most 1-2 pivotal edges with `linkStyle`.
- Avoid decorative nodes and duplicate prose summaries.

## 6. Output and render

Emit exactly one fenced `mermaid` block unless the user asks for files.

For files, save the Mermaid to a `.mmd` file and render with the bundled script:

```bash
skill/scripts/render.sh diagram.mmd
skill/scripts/render.sh diagram.mmd --svg
skill/scripts/render.sh diagram.mmd --png out/diagram.png
```

`render.sh` copies `viewer.html`, replaces `__MERMAID_SRC__` with the Mermaid source,
and optionally calls `@mermaid-js/mermaid-cli` through `npx` for SVG/PNG. Chrome is
auto-detected when possible; override paths with environment variables:

```bash
UNTANGLE_VIEWER=/path/to/viewer.html \
UNTANGLE_CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
skill/scripts/render.sh diagram.mmd --svg
```

The HTML viewer is a fixed asset. Do **not** regenerate HTML/CSS/JS with the agent;
that wastes tokens and creates two sources of truth. Only Mermaid should be authored.
