---
title: "QRef: Skills"
icon: "/img/quickref/logo.svg"
date: 2026-12-07
description: "Fourteen skills: how to think through one thing in ordered steps, with a check at each step. Each is a normal page and also a downloadable SKILL.md that an AI agent can use."
tags: ["skills", "agent-skills", "claude-code", "workflow", "hugo", "quickref"]
status: "live"
ptype: "Static reference site (one area of QuickRef)"
period: "2026 – present"
github: "https://github.com/Eganathan/EK-quickRef"
website: "https://qref.eknath.dev/skills/"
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
actions:
  - label: "Browse the skills"
    url: "https://qref.eknath.dev/skills/"
    external: true
flow:
  - "Write the skill as Markdown: ordered steps, each with a check"
  - "Front matter gives the skill its name and a description for agents"
  - "Hugo builds the page and a SKILL.md for it"
  - "A person reads the page; an agent downloads the file or reads the link"
---

A cheatsheet answers "what was the command?". A skill answers "how do I do this well, from start to finish?". Each skill has ordered steps and a way to check each step.

## What is in it

- **High-Level Design:** from a vague request to a design you can defend.
- **API Design:** the order of work for a REST API, using the REST API Spec for the rules.
- **Low-Level Design:** from that design to components, data, interfaces, flows and errors you can build.
- **Code Review:** how to review one change, with comments sorted by how much they matter.
- **Delivery and Release:** from reviewed work to live, in order, with a way back.
- **Writing a Spec or a Skill:** how to write a new standard, decide which form it needs, try it on a real case, test it and keep it up to date.
- **Tools: Using the Site (for agents):** for AI agents: show a user a chart, diagram or decision with the tools at tools.eknath.dev, and say what was checked. A draft.
- **Building a Browser Tool:** a small tool that works on a file you choose, entirely on your device, with a test that proves nothing is uploaded.
- **Building a Link Tool:** adding a small online tool that people can edit and agents can fill from a link, using the Link Tool Spec.
- **Test Strategy:** what to test, at which level, with what data, and when it is safe to ship.
- **Android Testing:** an end-to-end test run on an emulator with Maestro.
- **Problem Solving:** a way to work through a problem before touching code.
- **Writing a Technical Article:** from a topic to a draft a reader can follow.
- **Working with Keel:** a day of work in a Keel workspace, step by step.

## Made for people and for agents

Every skill is two things from one Markdown file: a page for a person, and a `SKILL.md` an AI agent can use. The page has Copy link, Download and a one-line command that puts the file in the right folder for Claude Code. Other agents can read the link directly.

The files follow the Agent Skills format. The name is lowercase with hyphens, the description is at most 1,024 characters and the file is under 500 lines. I checked these limits for the existing skills.

## Only real skills are skills

Cheatsheets used to be exported as skills too, with generic names. That was noise, so only these fourteen are skills now. Cheatsheets are exported as plain Markdown.

## Where it stands

Live, fourteen skills. Each skill is meant to earn its place by being used on real work, so the list grows slowly.
