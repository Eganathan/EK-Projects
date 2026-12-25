---
title: "Keel - A Project Workspace for People and AI Agents"
icon: "/img/keel/logo.svg"
date: 2026-12-06
description: "A local, file-based workspace for todos, bugs, changelogs, docs and saved scripts that people and AI coding agents share. It records finished work by itself, a crew of agents works your jobs, and Telegram reaches your phone. Alpha, open source."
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
    items: ["MCP server (45 tools, 14 shown up front)", "Claude Code hooks and slash commands", "Markdown skills and an agent guide", "Crew agents that run without a window"]
  - group: "People interface"
    items: ["CLI", "Local web page (standard library HTTP server, plain JavaScript)", "Telegram"]
  - group: "Quality"
    items: ["pytest (1,800+ tests)", "ruff and mypy strict", "A browser check with Playwright"]
languages:
  - { name: "Python" }
  - { name: "JavaScript" }
  - { name: "CSS" }
  - { name: "Markdown" }
actions:
  - label: "Install from PyPI"
    url: "https://pypi.org/project/keelhq/"
    external: true
  - label: "Read the guide"
    url: "https://github.com/Eganathan/keel/blob/main/docs/guide.md"
    external: true
flow:
  - "keel init makes a .keel/ folder in your project: todos, bugs, releases, a changelog, docs"
  - "An AI agent reads a briefing at session start and works through the MCP tools or the same commands"
  - "Every change is checked against a workflow, so a refused move says which rule failed"
  - "If the agent changes files and records nothing, Keel records the work when it stops"
  - "Claude Code can ping your phone on Telegram when it stops, and your reply continues the session"
---

Every AI coding session started the same way: I had to explain again where things stood. In April 2026 I tried a folder of Markdown files above my repositories. It worked, but the rules were only conventions. Nothing checked them. Keel turns those conventions into a tool that checks them.

## What it is

Keel keeps a project's working state in one hidden `.keel/` folder: todos, bugs (written up as root cause analyses), releases, a changelog, docs and saved scripts. Each item is one small file in JSON, a plain text data format. Git, the version control tool, shows exactly what changed.

You use Keel in two ways. A **web page** (`keel ui`) runs on your own computer. A **command line tool** (`keel`) does the same work from a terminal. Your AI agent uses Keel through an **MCP server**. MCP (Model Context Protocol) is a standard way for an AI tool to call another program's functions. Claude Code uses it, and other MCP clients can too.

The workspace itself never calls an AI model. It is the place an agent reads from, writes to and is held to.

## How it got here

Keel began as an experiment. In April 2026 I wrote about a [Command Center](https://md.eknath.dev/posts/software-development/ai-command-center-expriment/): one folder above all my repositories, so an agent did not need everything explained again. The first version did too much, and I cut it back to plain Markdown. What was left worked, but nothing checked the rules. [Keel](https://md.eknath.dev/posts/software-development/keel-from-folder-of-markdown-to-a-workspace-agents-can-trust/) is the version that does.

{{< tool name="timeline" title="From a folder of notes to a crew" caption="The milestones. Every release is listed under Where it stands." >}}
[x] 2026-04-26 | The Command Center experiment | One folder of notes above every repository
[x] 2026-12-03 | Keel's first alpha | The same idea, with the rules checked
[x] 2026-12-04 | My own Command Center moves to Keel | The old folder is retired
[x] 2026-12-06 | The data format is frozen | Telegram arrives the same day
[x] 2026-12-14 | Keel records finished work by itself | No reminder needed
[x] 2026-12-23 | The first crew | Agents work the jobs you give them
[x] 2026-12-25 | GitHub, add-ons and your phone | One page for issues, reviews and jobs, wherever you are
{{< /tool >}}

Thanks to **Adit Lal**, whose [Ronin Crew](https://ronincrew.dev) inspired me to spend these holidays sharpening Keel further. Two ideas in Keel's crew come from there: a budget for the work, and a short list of reasons to stop and ask a person.

## What it looks like

These are Keel's own screens with made-up data, taken in December 2026.

The first page answers one question first: what needs you. Each line has the button to deal with it. Above it is what the agents cost this week. When today costs far more than a usual day, a line names the job behind it.

![Keel's Home page for a demo company: a greeting, counts, the week's cost with a note about an expensive day, a question to answer, a plan to approve, a finished job to accept, then the agent at work and the todos in progress](/img/keel/home-dark.png)

A job is typed in one box. Typing `@` offers projects and your library, and the jobs below say which one needs you.

![The Crew page: a box for a job, one job at work, two that need an answer or an approval, and one to check](/img/keel/crew-dark.png)

Each job is one timeline, from what you asked to what you got.

![One job's page: what was asked, the worker's turn, the QA turn, a rating and an Accept button](/img/keel/crew-job-dark.png)

Saved scripts run from a page, with no agent.

![The Actions page: a preview server running with a Stop button, and two saved actions](/img/keel/controls-dark.png)

## How it fits together

{{< tool name="diagram" title="The parts of Keel" direction="lr" caption="The agent and the person use the same data. Every change is checked before it is written." >}}
Agent -> Keel: MCP tools, or the keel CLI
Person -> Keel: web page, CLI or Telegram
Crew agents -> Keel: work the jobs you give
Keel -> .keel folder: check, then write
{{< /tool >}}

## It should work without being told to

Early versions relied on instructions: the agent was told to record its work. In a small test it did not. Given an ordinary bug to fix, it recorded nothing in three runs out of three. A plain folder of notes did better.

So Keel now does the recording. When Claude Code stops with changed files and nothing written down, a hook (a small script Claude Code runs at that moment) adds the todo and the changelog row. `keel init-agent --write hooks` installs it. In the same test, a prototype of that hook recorded all three runs, with no extra work for the agent. `keel capture off` turns it off.

The same idea shaped the rest: a shorter tool list, a quieter start to each session, and saved scripts that are ready at once. The cost is that a script the agent wrote can run before you have read it.

The test was small: one tiny project, two kinds of task, three runs each.

## What is in it

- **Workflows with rules.** Each kind of item moves through states. A todo cannot reach testing without what its workflow asks for, such as a changelog entry. A refused move names the rule.
- **A briefing.** At the start of a session the agent gets what is in flight, inside a limit on how much text it reads.
- **A short tool list.** There are 45 tools. An agent is shown 14 everyday ones, plus `use_tool` to reach the rest.
- **Actions.** A repeated chore becomes a Markdown file and a script. One your agent saves is ready at once. One added or edited by hand waits until you approve those exact files.
- **An actions page.** It, and `keel run`, start a saved action or a local server, show what is running and stop it. What you switch off, an agent cannot switch back on.
- **Listeners.** An action can watch for an event, such as a move, and warn about it or block it.
- **Add-ons.** A small program connects Keel to another service. GitHub, Discord, Smriti and Sabha come with Keel, and [the add-ons guide](https://github.com/Eganathan/keel/blob/main/docs/addons.md) shows how to write your own. Each is off until you switch it on, and runs only the files you allowed.
- **Issues and pull requests.** With the GitHub add-on, open issues and pull requests sit beside your todos. You can start a job from an issue. **Review** has an agent that only reads write a report on a pull request.
- **Chat.** One conversation about all your projects. It reads and changes nothing. A change it proposes is a card, and only your click makes a job of it.
- **One goal, many tasks.** You say what you want to reach. An agent splits it into jobs, you approve the plan once, and they run in order, across projects if needed. Another agent then compares the result with your goal.
- **Numbers.** What the crew costs by role and by job, and how often it fails or asks. **Compare a job** has agents redo a finished job in two or more ways, and the job's own tests say which got it right.
- **Your phone.** The same page opens on a phone through a private network such as Tailscale. The set-up looks at what is installed and shows only the next step. You add the phone once with a QR code. Secrets, add-ons, shipping and merging stay at the computer.
- **Hooks.** An approved action can run on an event, such as Claude Code stopping or an item moving.
- **Telegram for Claude Code.** After `keel extensions add telegram`, your phone gets a message when Claude Code stops, needs permission or fails. Reply to continue the same session. Each project can have its own topic in a group.
- **Guard.** `keel guard install` adds git hooks, small scripts git runs on a commit or push. They refuse an AI attribution line, an unlisted author email, a new branch and a push you have not approved. They stop mistakes, not a deliberate attacker.
- **Private workspaces.** `keel private` keeps `.keel/` out of a public repository. `keel save` and `keel sync` move it between machines with plain git.
- **[Smriti](/smriti/) in the briefing.** Smriti is a memory your agents share. On a machine connected to it, your preferences and to-dos reach every agent that reads the briefing.
- **Safety.** Agents cannot delete items. They never see secret values, only references such as `env:NAME`. A message is previewed before it is sent.

## The crew

The **crew** is a set of agents that run without a window and work the jobs you give them. `keel ask @web fix the login page` queues a job for the project `web`. An agent commits on your computer, cannot push, and asks you only when it must.

In the web page you type a job and choose how it is worked:

| Choice | What happens |
|---|---|
| Auto | A project manager writes a brief, sizes the job and picks the team |
| Question | A researcher reads and answers. Nothing changes |
| Write | A writer drafts it in the project and you correct it. Nothing is published |
| Fix | A worker makes a small change, then QA checks it |
| Plan | A planner's design waits for your yes, then a worker and QA |
| Design | As Plan, with a designer, for something you will look at |

A workspace can name its own command for checking or serving a project. Those commands travel with Git, so Keel shows each one and runs it only after you allow it on your computer.

The crew also notices what a project is built for, such as Android, iOS or the web. It gives its agents that platform's spec and suggests the check to run. A plan lists the commands its work needs, so one click approves the plan and allows them.

You watch each step, answer questions, approve or stop. **Try it** serves the finished project on your computer. **Ship** checks the work and pushes it when you click. You can rate a job from 1 to 5, and your words go to that project's next jobs.

You can name things with `@` in the job:

- **`@project:name`** chooses the project. Pick it from the list, or type it first.
- **`@skill:name`** hands the job a skill, a note on how to do one kind of work.
- **`@spec:name`** hands it a spec, a standard the work must meet.
- **`@resource:name`** hands it a resource, something to read.

Skills and specs live in your **library**, with resources to read. You write them there, or keep a copy of one published elsewhere. A kept copy changes only when you accept the new version.

Planned, with no date: `@role:name` to pick a role for a job, and collections of skills or specs that can be handed over as one.

## Decisions

| Decision | Why | Cost |
|---|---|---|
| One small file per item | Git shows each change, and nothing needs a server | One writer at a time |
| Every change is checked first | An agent cannot quietly break the rules | A refused move needs a fix |
| The workspace never calls a model | It works with any agent and stores no model key | The agent runs separately |
| Record from a hook, not from instructions | Agents did not record when only told to | It works through Claude Code's hooks |
| Agents cannot delete or push | A mistake stays recoverable | You do those steps yourself |
| A script the agent saves is ready at once | No trip to another terminal | It can run before you have read it |
| A kept skill changes only when you accept it | A published skill cannot change a job without your say | You accept each update yourself |

## What it is not

It is not a hosted service, and it has no accounts. It is local first, with one writer at a time, and it is alpha: the data format is frozen at version 1 with a tested migration, but the tools can still change between alphas.

## Where it stands

Keel is an alpha. Each alpha is on [PyPI](https://pypi.org/project/keelhq/):

| Version | Date | What it added |
|---|---|---|
| 0.1.0a1 | 3 Dec 2026 | The workspace, an MCP server with 20 tools, the web page and a doctor that checks the setup |
| 0.1.0a2 | 4 Dec 2026 | Modes, a setup checklist, upgrades, an agent guide, batch writes and a project view |
| 0.1.0a3 | 6 Dec 2026 | The data format frozen at version 1, actions, listeners and `keel confirm` |
| 0.1.0a4 | 6 Dec 2026 | Telegram for Claude Code, set up once for every project, and `keel log` |
| 0.1.0a5 | 7 Dec 2026 | One-command Telegram setup, Allow and Deny buttons, and `/` commands from the phone |
| 0.1.0a6 | 7 Dec 2026 | One Telegram topic per project, `find_tool` to find a tool by task, and a permissions step |
| 0.1.0a7 | 14 Dec 2026 | The Controls page, automatic recording and the short tool list |
| 0.1.0a8 | 23 Dec 2026 | The first crew, the guard, Smriti in the briefing, private workspaces and `keel usage` |
| 0.1.0a9 | 23 Dec 2026 | The crew as a team, the Crew and Library pages, a writer, `@` names, Try it and Ship, `keel compact` and `keel shot`, a faster web page and four security fixes |
| 0.1.0a11 | 25 Dec 2026 | A new Home, add-ons, GitHub issues and pull requests, Chat, Numbers, the web page on your phone, hooks, permissions with one click and settings on one page |
| 0.1.0a12 | 25 Dec 2026 | One goal split into many jobs, a Home that greets you and shows the week's cost, and a phone set-up that checks what is there |

There was no 0.1.0a10. There is no date for the next alpha or a stable release.

Coming next, with no dates:

- **Other models.** An add-on for Gemini, OpenAI, DeepSeek and others, small enough for my other projects to use too.
- **A crew on more than Claude.** One role tried on another model first, and compared with Claude on finished jobs.
- **The way to stable.** A few people who set Keel up from the docs alone, a security review by someone who did not write it, then fixes only.

Install it with `uv tool install --prerelease allow "keelhq[mcp]"`. Then run `keel init --preset tracker` in a project, and `keel agent-guide` to see what an agent sees.
