---
title: "Tools - Open a link, see the answer"
icon: "/img/tools/logo.svg"
date: 2026-12-07
description: "21 small tools (checklist, charts, diagrams, a palette, a report) that fill themselves in from a link. A person opens the link; an AI agent builds it. Every tool is also a plain function you can run from the command line."
tags: ["tools", "ai-agents", "hugo", "javascript", "visualisation", "design-system"]
status: "live"
ptype: "Static site of small tools"
period: "2026 – present"
github: "https://github.com/Eganathan/EK-Tools"
website: "https://tools.eknath.dev"
source:
  visibility: "public"
  url: "https://github.com/Eganathan/EK-Tools"
stack:
  - group: "Tools"
    items: ["One folder per tool: a data file and a logic file (plain JavaScript modules)"]
  - group: "Site"
    items: ["Hugo", "Custom theme on the shared design system", "Vanilla JavaScript for the page"]
  - group: "Links"
    items: ["State in the address after #, never sent to a server", "Deflate compression for long links (#z=)"]
  - group: "Quality"
    items: ["242 tests (node:test) that run every tool's examples", "Headless browser checks for the page"]
languages:
  - { name: "JavaScript", bytes: 191088 }
  - { name: "CSS", bytes: 43155 }
  - { name: "Markdown", bytes: 51043 }
  - { name: "Hugo templates", bytes: 17049 }
actions:
  - label: "Open the tools"
    url: "https://tools.eknath.dev"
    external: true
  - label: "Agent guide (llms.txt)"
    url: "https://tools.eknath.dev/llms.txt"
    external: true
flow:
  - "An agent, a script or a person builds a link: the tool's address plus values after #"
  - "The page reads the values and runs the tool's logic in the browser"
  - "The result is drawn: a chart, a diagram, a checklist, a palette"
  - "The person reads it, presents it full screen, or saves it as an image"
---

I wanted one place where an AI agent could hand me a finished picture instead of a wall of text. Tools is that place. You open a link, and the page is already filled in.

## Three kinds of reader

- **An AI agent** builds the link (the address plus the values) and gives it to a person.
- **Me**, for the small jobs I do by hand: a colour palette, a quick diagram.
- **Other people**, who receive a result: a pie chart for a manager, a status page for a team.

## The tools

21 of them, in a few groups: checklists and journeys; charts (pie, bar); tables, comparisons and lookups; diagrams and sequence charts; timelines, decision matrices, a 2x2 quadrant and a text diff; a capacity calculator and a percentage calculator; a palette; and **Report Canvas**, which puts any of the others inside one Markdown message and gives one link.

## How a link works

```text
https://tools.eknath.dev/pie-chart/#data=Done%3D5%0APending%3D3&mode=present
                                           └── the values live after #, so they stay in the browser
```

Everything after the `#` is never sent to a server, so private data is safe in a link. A long link is compressed with deflate and put after `#z=`, within limits that the page enforces. `mode=present` shows only the result, large.

## Made for agents

Each tool is a plain function: `run(data, input)` returns a result as JSON. The site publishes an agent guide at `/llms.txt` that lists every tool, its inputs and an example link, and explains how to combine tools into one page. The same function runs in the browser, in tests and on the command line.

## Details I care about

- **Quiet by default.** The tool's own summary is hidden when the picture already says it, and the "Edit this view" panel starts collapsed.
- **Diagrams answer the hover.** Point at a box or an arrow and what it connects to stays bright while the rest fades.
- **Palette.** Pick one colour and get Material-style tonal ramps, partners, harmonies and light and dark role colours with contrast ratios.
- **A small credit line** on the Present screen and in saved images, so people who see a shared result can find the tool. It is off with `credit=off`.

## What it is not

It is not a server and it keeps no accounts or history. A link is the whole state.

## Where it stands

Live. Next are more design tools (a type preview), hover on the flow and journey tools, and a way to show how a report was made.
