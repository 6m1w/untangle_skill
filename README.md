# Untangle

Untangle is a portable AI-agent skill for turning complex, relationship-heavy content
into one clean Mermaid diagram.

It works well with Codex, Claude, and other AI coding agents. Use it for codebase
dependencies, architecture, business workflows, product requirements, state machines,
investment theses, and other cases where relationships matter more than prose.

**Mermaid is the source of truth; HTML/SVG/PNG are derived render targets.**

The premise is simple: long AI prose has crossed the point where humans can pretend to
read it. When the important thing is structure, ask the agent for the graph source
instead of another beautiful wall of text.

## Demo Video

<video
  src="https://github.com/6m1w/untangle_skill/releases/download/v0.1.0/untangle-promo.mp4"
  controls
  muted
  playsinline
  width="100%"
></video>

[Watch the promo video](https://github.com/6m1w/untangle_skill/releases/download/v0.1.0/untangle-promo.mp4)

## Real Case Gallery

These are rendered targets from Mermaid sources. Edit the `.mmd` files, then regenerate
HTML/SVG/PNG with the fixed renderer.

### Complete feature: camera -> alert pipeline

![PurrView camera-to-alert pipeline](public/real-cases/purrview-camera-alert-pipeline.png)

### Full codebase: Hermes Agent

![Hermes Agent codebase map](public/real-cases/hermes-agent-codebase.png)

### Complex module: StayYoungClub health modules

![StayYoungClub health modules](public/real-cases/stayyoungclub-health-modules.png)

### Research question: 800G/1.6T optical bottlenecks

![800G and 1.6T optical module bottlenecks](public/real-cases/optical-800g-1p6t-bottlenecks.png)

## Why Mermaid First

AI agents should generate the smallest durable artifact: the Mermaid graph source. The
viewer, layout, zooming, and SVG/PNG export are handled by fixed scripts and templates.
In practice this is often an order of magnitude smaller than asking an agent to generate
HTML, CSS, JavaScript, and graph content together. It also avoids drift: there is one
editable source, and all rendered files can be regenerated.

Untangle defaults to English labels while preserving code identifiers exactly. It also
pushes agents to quantify real facts where possible, but to mark unknown numbers as
unknown instead of inventing precision.

## Repository Layout

```text
.
├── README.md
├── LICENSE
├── skill/
│   ├── SKILL.md
│   ├── viewer.html
│   └── scripts/
│       └── render.sh
└── examples/
    ├── codebase-deps.mmd
    ├── product-flow.mmd
    ├── investment-thesis.mmd
    ├── state-machine.mmd
    └── real-cases/
        ├── stayyoungclub-health-modules.mmd
        ├── purrview-camera-alert-pipeline.mmd
        ├── hermes-agent-codebase.mmd
        └── optical-800g-1p6t-bottlenecks.mmd
```

## Install

Clone the repo:

```bash
git clone git@github.com:6m1w/untangle_skill.git
cd untangle_skill
```

For Codex local skills:

```bash
mkdir -p ~/.codex/skills/untangle
cp -R skill/. ~/.codex/skills/untangle/
```

For Claude or other agents, attach `skill/SKILL.md` as custom instructions or a project
skill, and keep `skill/viewer.html` plus `skill/scripts/render.sh` beside it. The skill
does not depend on Codex-specific APIs.

## Use

Ask your agent to use Untangle on content with explicit relationships:

```text
Use Untangle to map this codebase's module dependencies. Keep file and function names
exactly as written. Output one Mermaid diagram only.
```

Render a Mermaid file to HTML:

```bash
skill/scripts/render.sh examples/codebase-deps.mmd
open examples/codebase-deps.html
```

Render SVG or PNG when `npx` and Chrome/Chromium are available:

```bash
skill/scripts/render.sh examples/product-flow.mmd --svg
skill/scripts/render.sh examples/investment-thesis.mmd --png out/investment-thesis.png
```

The script auto-detects Chrome on common macOS/Linux paths. You can override paths:

```bash
UNTANGLE_CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
skill/scripts/render.sh examples/codebase-deps.mmd --svg out/codebase-deps.svg
```

## Examples

Code structure:

```bash
skill/scripts/render.sh examples/codebase-deps.mmd --svg out/codebase-deps.svg
```

Product flow:

```bash
skill/scripts/render.sh examples/product-flow.mmd --svg out/product-flow.svg
```

Investment logic:

```bash
skill/scripts/render.sh examples/investment-thesis.mmd --svg out/investment-thesis.svg
```

There is also a state-machine example:

```bash
skill/scripts/render.sh examples/state-machine.mmd --svg out/state-machine.svg
```

Real cases used for demos and video work:

```bash
skill/scripts/render.sh examples/real-cases/stayyoungclub-health-modules.mmd --svg out/stayyoungclub.svg
skill/scripts/render.sh examples/real-cases/purrview-camera-alert-pipeline.mmd --svg out/purrview.svg
skill/scripts/render.sh examples/real-cases/hermes-agent-codebase.mmd --svg out/hermes-agent.svg
skill/scripts/render.sh examples/real-cases/optical-800g-1p6t-bottlenecks.mmd --svg out/optical-bottlenecks.svg
```

Those examples cover four different shapes:

- Complex module: HealthKit sync, backend writes, ranking, and avatar state in StayYoungClub.
- Complete feature: PurrView camera-to-alert pipeline from RTMP to Lark/dashboard.
- Full codebase: Hermes Agent entry points, gateway, tool loop, providers, plugins, cron, and storage.
- Research question: 800G/1.6T optical module supply-chain bottlenecks.

## Authoring Rules

- One request produces one main diagram.
- Mermaid is edited by humans and agents; rendered HTML/SVG/PNG is regenerated.
- Prefer English narration and labels; preserve code identifiers exactly as written.
- If the user explicitly asks for another language, use that language for prose labels.
- Prefer clean, Apple-like diagrams: soft colors, compact type, low-curvature
  connectors, one main reading path, and fewer visible edges over exhaustive wiring.
- For demos, prefer a hybrid board: collapse the main path into 4-8 wider stage
  cards, then attach skips, risks, caveats, and user-visible outputs as side callouts.
- For dense stage cards, use a bold title line plus 2-4 short left-aligned `•` lines.
  Avoid real HTML lists; simple bullet-like text renders more consistently.
- Quantify with real values when available.
- Use `unknown`, `not measured`, or `TBD` when a value is not known.
- Do not invent modules, relationships, sources, or numbers.

## npm

This repo is not published to npm yet. If a CLI becomes useful later, the likely package
name is a scoped package such as `@bonjuice/untangle`.
