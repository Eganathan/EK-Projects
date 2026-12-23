---
title: "Keel - A Project Workspace for People and AI Agents"
date: 2026-12-06
description: "A local, file-based workspace for todos, changelogs, docs and saved scripts that people and AI coding agents share. An MCP server, a CLI, a small web page and a Telegram bridge for Claude Code. Alpha, open source."
tags: ["ai-agents", "mcp", "claude-code", "python", "cli", "workflow", "telegram", "open-source"]
status: "in-progress"
ptype: "Developer tool (CLI, MCP server, web page)"
period: "2026 – present"
github: "https://github.com/Eganathan/keel"
website: "https://pypi.org/project/keelhq/"
source:
  visibility: "public"
  url: "https://github.com/Eganathan/keel"
  note: "Alpha. MIT licensed. Published on PyPI as keelhq."
stack:
  - group: "Core"
    items: ["Python 3.11+", "JSON Schema (the specification is the product)", "Files in a hidden .keel/ folder, one file per item"]
  - group: "Agent interface"
    items: ["MCP server (45 tools)", "Claude Code hooks (stop, notification, failure, permission) and slash commands", "Markdown skills and an agent guide"]
  - group: "People interface"
    items: ["CLI", "Local web page (standard library HTTP server, plain JavaScript)", "Telegram"]
  - group: "Quality"
    items: ["pytest (1,300+ tests)", "ruff and mypy strict", "A browser check with Playwright"]
languages:
  - { name: "Python", bytes: 679139 }
  - { name: "JavaScript", bytes: 114902 }
  - { name: "CSS", bytes: 19748 }
  - { name: "Markdown" }
actions:
  - label: "Install from PyPI"
    url: "https://pypi.org/project/keelhq/"
    external: true
  - label: "Read the guide"
    url: "https://github.com/Eganathan/keel/blob/main/docs/guide.md"
    external: true
flow:
  - "keel init makes a .keel/ folder in your project: todos, RCAs, releases, a changelog, docs"
  - "An AI agent reads the briefing at session start and works through the MCP tools or the same CLI"
  - "Every change is validated against a workflow, so a refused move says which rule failed"
  - "Repeated work is saved as an action: a Markdown file and a script, run with or without an agent"
  - "Claude Code can ping your phone on Telegram when it stops, and your reply continues the session"
---

I run several projects with AI coding agents, and the same problem kept coming back: every session starts by re-explaining where things stand. I solved it once with a folder of Markdown files above my repositories (I wrote about [that experiment](https://md.eknath.dev/posts/software-development/ai-command-center-expriment/)). It worked, but it was a pile of conventions. Keel is the same idea with the conventions turned into a tool that checks them.

## What it is

Keel keeps a project's working state in one hidden `.keel/` folder: todos, root cause analyses, releases, a changelog and a docs index. Each item is a small JSON file, so Git shows exactly what changed. People use it through a CLI and a local web page. Agents use it through an MCP server, or the same commands when MCP is not available.

The point is that an agent starts a session already knowing what is in flight, and cannot quietly break the rules of the project, because moves between states go through workflows that say what must be true first.

## Architecture

```text
.keel/                           your project, committed to git
  collections/<name>/items/*.json   one file per item
  workflows/*.json                  states, allowed moves, rules
  actions/<id>.md + script          saved work you have approved
  local/                            per machine, never committed (audit, logs, approvals)

Agent (Claude Code, others)                  Person
   │  MCP tools / keel CLI                      │  keel CLI · keel ui · Telegram
   └──────────────► Keel core ◄─────────────────┘
                    validates every change against the JSON Schemas in spec/
                    writes an audit line · never deletes data
```

## What is in it

- **A specification first.** The schemas in `spec/` define every file, and 45 tool definitions are what the MCP server registers its tools from. Contract tests keep code, examples and specs in agreement.
- **Workflows with rules.** A todo cannot reach testing without a changelog entry, if you ask for that. A refused move names the rule.
- **A briefing that costs little.** Session start loads what is in flight inside a token budget, and the default list view returns only an id, title, state and parent.
- **Actions.** Any repeated chore becomes a Markdown file plus a script. An action your agent saves is ready at once; one added or edited by hand waits until you approve the exact files. Approved actions appear as Claude Code slash commands.
- **Run it without an agent.** A Controls page and `keel run` start a saved action or a local server, show what is running and stop it. Actions and skills can be switched off, and what you switch off the agent cannot switch back on.
- **Listeners.** An action can answer events (a move, an add) and warn or block, such as a stacking guard that warns (or refuses) when two or more items of a project already wait in testing.
- **Telegram for Claude Code.** One command sets it up once for every project. When Claude Code stops, needs permission or fails, a message arrives on the phone with Claude's reply formatted properly, and a reply continues the same session. Your message gets 👀 when it arrives and 👌 when it reaches Claude, the chat shows "typing" while Claude works, and a project is addressed by replying to its message or `@project`. Keel only takes what is meant for it, so another tool on the chat is left alone. It waits for a reply only while you are away, never holds the terminal hostage, offers Allow and Deny buttons for permission prompts, keeps a small log of what it did (`keel log`), takes messages while Claude is working (`/stop` halts it), shows one progress message while you are away, holds the Mac awake while it waits, and can give each project its own topic in a Telegram group, linked with a one-time code.
- **Safety by design.** Agents cannot delete, never see secret values (only `env:NAME` references), and send messages only after a preview.

## What it is not

It is not a hosted service, and it has no accounts. It is local first, one writer at a time, and it is alpha: the data format is frozen at version 1 with a tested migration, but the tool surface can still change between alphas.

## Where it stands

The alphas are on PyPI (0.1.0a8 on 23 December 2026). New in it:

- **A crew.** `keel ask @project what to do` hands a job to that project's agent. The crew works one job per project, in parallel, asks you when it must, and cannot push.
- **A guard.** Git hooks that enforce the owner's rules, such as no push without a yes, whichever tool or model is at work.
- **[Smriti](/smriti/) in the briefing.** Your preferences, goals and to-dos reach every agent that reads it.
- **Private workspaces.** Keep `.keel/` out of a public repository, and save and sync it with `keel save` and `keel sync`.

Next: handing jobs to agents from the web page, and a stable release.

Install it with `uv tool install --prerelease allow "keelhq[mcp]"`, then run `keel init --preset tracker` in a project and `keel agent-guide` to see what an agent sees.
