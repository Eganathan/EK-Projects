---
title: "QuickRef - Developer Cheatsheets"
date: 2024-10-10
description: "Fast, searchable developer cheatsheets across programming, tools, math and AI, written in Markdown and built with Hugo. Code-copy buttons, outlines and print styles; works without JavaScript."
tags: ["cheatsheets", "documentation", "hugo", "markdown", "reference", "developer-tools"]
status: "archived"
ptype: "Static reference site"
period: "2024 – present"
github: "https://github.com/Eganathan/EK-quickRef"
website: "https://qref.eknath.dev"
source:
  visibility: "public"
  url: "https://github.com/Eganathan/EK-quickRef"
stack:
  - group: "Generator"
    items: ["Hugo", "Custom quickref theme"]
  - group: "Content"
    items: ["Markdown with front matter"]
  - group: "Frontend"
    items: ["Vanilla JavaScript (search, copy)", "CSS (responsive + print)"]
  - group: "Hosting"
    items: ["GitHub Actions to a static host"]
languages:
  - { name: "Markdown" }
  - { name: "Hugo templates" }
  - { name: "JavaScript" }
  - { name: "CSS" }
actions:
  - label: "Browse Cheatsheets"
    url: "https://qref.eknath.dev"
    external: true
flow:
  - "Write a reference as Markdown in a collection folder"
  - "Front matter (title, description, categories, tags) drives listing and search"
  - "Hugo builds collection, tag and reference pages"
  - "A workflow publishes the static site"
  - "Readers search with / and copy code with one click"
---

> **Archived (December 2026).** The site is no longer under active development; the source stays public on GitHub.

Every developer keeps a pile of "how did that command go again" notes. QuickRef is mine, turned into something fast enough to actually reach for mid-task.

## Architecture

```text
content/<collection>/<reference>.md     5 collections: ai · links · math · programming · tools
        │  front matter: title, description, categories, tags
        ▼
Hugo + quickref theme ──▶ home (grouped by collection) · collection pages · tag pages
        │                  reference page: outline, code-copy buttons, responsive tables, print styles
        ▼
GitHub Actions ──▶ static site at qref.eknath.dev
```

## Reader experience

- **Search** matches titles, descriptions and tags; press `/` to focus it.
- **Collection and tag pages** work without JavaScript.
- **Reference pages** have an outline, copy buttons on code blocks, tables that stay readable on small screens, and print styles.
- **Shared look:** header, footer and design tokens come from the same shared theme as the other eknath.dev sites.

## Writing a reference

Drop a Markdown file into `content/<collection>/`, fill in the front matter, set `draft: false`, and push. The repository's `how-to-write.md` holds the content conventions.

## Honest note

The technical examples are existing reference material and have not all been re-verified recently, so treat a command as a starting point and check the tool's own docs for anything destructive.
