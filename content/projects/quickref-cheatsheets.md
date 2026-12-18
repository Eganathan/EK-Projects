---
title: "QRef: Cheatsheets"
icon: "/img/quickref/logo.svg"
date: 2026-12-07
description: "43 refreshers on languages, command-line tools, platforms, AI and maths. Commands and syntax in one vertical page, separated by clear headings, with copy buttons on every code block."
tags: ["cheatsheets", "reference", "hugo", "markdown", "developer-tools", "quickref"]
status: "live"
ptype: "Static reference site (one area of QuickRef)"
period: "2024 – present"
github: "https://github.com/Eganathan/EK-quickRef"
website: "https://qref.eknath.dev"
source:
  visibility: "public"
  url: "https://github.com/Eganathan/EK-quickRef"
stack:
  - group: "Generator"
    items: ["Hugo", "Custom quickref theme (shared design system)"]
  - group: "Content"
    items: ["Markdown with front matter"]
  - group: "Frontend"
    items: ["Vanilla JavaScript (search, copy, area switch)", "CSS (responsive, print)"]
  - group: "Hosting"
    items: ["GitHub Actions to a static host"]
languages:
  - { name: "Markdown" }
  - { name: "JavaScript" }
  - { name: "CSS" }
actions:
  - label: "Browse the cheatsheets"
    url: "https://qref.eknath.dev"
    external: true
flow:
  - "Write a cheatsheet as Markdown in its group folder"
  - "Headings give it structure: a section is a band, a topic has a rule beside it"
  - "Hugo builds the page, its outline, its tags and a Markdown copy"
  - "Readers search with / and copy any code block with one click"
---

A cheatsheet is for the moment you know the thing but have forgotten the exact words. It should be quick to scan and safe to copy from.

## What is in it

53 cheatsheets in five groups:

| Group | Pages | Examples |
|---|---|---|
| Languages | 10 | Go, Java, Kotlin, Python, Rust, C, C++ |
| Command-line tools and web reference | 21 | Git, Docker, curl, jq, Vim, HTTP status codes, ports |
| Platforms and bots | 5 | Android, web development, Telegram bots, Zoho Cliq bots |
| AI | 6 | Choosing a tool and model, Claude CLI, Gemini CLI, prompt engineering |
| Mathematics | 11 | Statistics, matrices, pre-calculus |

## How a page is laid out

One vertical page, separated by its headings. A section is a clear band with a heavy rule. A topic under it has an accent bar beside it. There is an outline on the right on wide screens, and a copy button on every code block.

I first tried a grid of boxed cards, like some other cheatsheet sites. It left gaps and uneven columns that looked like a bug, so I went back to the single flow.

## Keeping it true

Cheatsheets go out of date quietly. I check commands and links when I touch a page: for example, the Podman page pointed at repositories that had moved, and the Kotlin Multiplatform page listed a starter that the official wizard replaced. Fixing those is part of the work, not a one-off.

## Where it stands

Live and the busiest part of QuickRef. The longest maths pages are still books rather than cheatsheets; splitting them into a one-minute summary plus the long guide is on the list.
