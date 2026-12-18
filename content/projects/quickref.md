---
title: "QuickRef - Cheatsheets, Skills and a Trove"
icon: "/img/quickref/logo.svg"
date: 2026-12-07
description: "One site for three kinds of reference: cheatsheets to look things up, skills to follow step by step, and a trove of other people's work worth coming back to. Markdown in, a fast static site out."
tags: ["quickref", "cheatsheets", "skills", "trove", "documentation", "hugo", "markdown", "agent-skills"]
status: "live"
ptype: "Static reference site (three areas)"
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
  - { name: "Hugo templates" }
  - { name: "JavaScript" }
  - { name: "CSS" }
actions:
  - label: "Cheatsheets"
    url: "https://qref.eknath.dev/"
    external: true
  - label: "Skills"
    url: "https://qref.eknath.dev/skills/"
    external: true
  - label: "Trove"
    url: "https://qref.eknath.dev/trove/"
    external: true
flow:
  - "Write a page as Markdown in the folder for its area"
  - "Front matter says what it is: a cheatsheet group, a skill, or a Trove entry with its reason"
  - "Hugo builds the pages, the search, the tag pages and a Markdown copy of every page"
  - "Skills also get a downloadable SKILL.md that an AI agent can use"
  - "A workflow publishes the static site"
---

Every developer keeps notes for "how did that go again". I kept mine in one place and, over time, it turned into three different things that needed three different names. So QuickRef is now three areas on one site, and each is its own project below.

## The three parts

- **[QRef: Cheatsheets](/quickref-cheatsheets/)** is for looking things up in a minute: Docker, Git, Go, regular expressions, statistics.
- **[QRef: Skills](/quickref-skills/)** is for doing a thing step by step, as a person or as an AI agent: high-level and low-level design, API design, test strategy, code review, delivery, building a link tool, building a browser tool, writing a spec or a skill, using the Tools site, problem solving, technical writing.
- **[QRef: Trove](/quickref-trove/)** is a shelf of other people's work worth coming back to: talks, playlists, fonts, palettes. Each entry says why it is on the shelf.

## Architecture

```text
content/
  programming/ tools/ platforms/ ai/ math/   53 cheatsheets
  skills/                                    14 skills
  trove/                                     entries, each with a reason
        │  front matter: title, description, tags (and for the Trove: kind, link, why)
        ▼
Hugo + quickref theme ──▶ one home with three areas · tag pages · every page also served as Markdown
        │                  skills also served as SKILL.md
        ▼
GitHub Actions ──▶ static site at qref.eknath.dev
```

## What they share

- **One search**, `/` to focus it, across titles, descriptions and tags.
- **One design system** with the other four sites: the same header, tokens, buttons and 404 page.
- **A Markdown copy of every page**, so a person or an agent can take the text without the layout.
- **Old addresses keep working.** The areas were renamed in December 2026 and the previous paths redirect.

## What it is not

It is not a wiki and takes no contributions through the site. Changes are pull requests on GitHub.

## Where it stands

Live. It was reorganised in December 2026 from one pile of cheatsheets into the three areas above, and the Trove has just started filling up.
