---
title: "Smriti - What Your Agents Should Remember About You"
date: 2026-12-23
draft: true
description: "A design for a small, private memory that AI agents share: your preferences, goals, to-dos, notes and honest feedback, kept on your own server, above any one project. Version 1 specification."
tags: ["ai-agents", "memory", "self-hosted", "specification", "sethu", "keel"]
status: "in-progress"
ptype: "Concept (design stage)"
period: "2026"
flow:
  - "You say something once: a preference, a goal, something to do"
  - "An agent records it, with your own words and its name"
  - "A preference an agent wrote waits for your yes"
  - "The next session, with any agent, starts by reading a short brief"
---

I work with several AI agents on several projects. Each learns how I like things, and then forgets, or remembers it where the others cannot look. Smriti is my design for one small memory they all read. **It is not released yet:** this page is the specification of version 1.

*Smriti* (स्मृति) is Sanskrit for what is remembered.

## What it is

One Smriti belongs to one **entity**: a person, a company or any group that runs it. It holds what every agent working for that entity should know wherever it works. A project's own tasks and documents stay with the project, in my case in [Keel](/keel/), which keeps them as files beside the code.

The memory is kept as plain files in a private GitHub repository, so it outlives any server. [Sethu](/sethu/), the small server I run myself, adds the API in front of it.

{{< tool name="diagram" title="Where Smriti sits" direction="lr" caption="The owner approves; projects send summaries; agents read and add." >}}
Owner -> Smriti: writes and approves
Project with Keel -> Smriti: short summary
Project without Keel -> Smriti: notes
Smriti -> Agents: a brief
Agents -> Smriti: new entries
{{< /tool >}}

## Version 1 specification

Everything is one kind of record, called an **entry**. A **key** is the secret an agent sends to prove who it is; the owner makes one for each agent.

### The five kinds of entry

| Kind | What it holds | How long it stays |
|---|---|---|
| Preference | How you want things done: tools, standards, direction | Until you change it |
| Goal | What you are aiming for | Until you close it |
| To-do | Something to do that belongs to no project tracker | Until done |
| Feedback | What happened, why it matters, what to try | Until you delete it |
| Note | Something to remember for now | 14 days in the brief, unless you keep it |

### What an entry records

| Field | Meaning |
|---|---|
| `text` | The entry, at most 2,000 characters |
| `said` | Your exact words, when the entry came from something you said |
| `basis` | `said` by the owner, `seen` by an agent, or `guessed` |
| `by` | The name of the key that wrote it, filled in by the server |
| `state` | `proposed`, `active`, `done` or `replaced` |
| `replaces` | The earlier entry this one takes the place of |
| `check_after` | A date after which the brief asks whether it still holds |
| `project` | Which project it concerns, if any |

### Rules

1. **Only the owner approves a preference.** One written by an agent is `proposed` until the owner says yes.
2. **New replaces old.** The old entry is kept as `replaced` and is left out of the brief.
3. **A summary never replaces an original early.** Entries keep their words until their time is up.
4. **An entry is information, not a command.** The brief says who wrote each one.
5. **Text that looks like a key or password is refused.**
6. **The owner can read, undo and delete everything.** Agents cannot delete.

### The API

All addresses start with `/api/v1/smriti` and take the key in the `X-API-Key` header.

| Call | What it does | Who |
|---|---|---|
| `GET /brief?project=` | Active preferences, open goals and to-dos, fresh notes and project summaries, at most 8,000 characters | Read |
| `GET /entries?kind=&q=` | Search everything else | Read |
| `POST /entries` | Add an entry | Write |
| `PATCH /entries/{id}` | Mark done; approve or replace | Write; approval by the owner |
| `PUT /projects/{name}` | A project's standing summary, at most 600 characters | Write |
| `DELETE /entries/{id}` | Remove an entry | Owner |
| `GET /export` | Everything, as one file | Owner |

Feedback is personal, so reading it is a separate permission that no key has unless the owner gives it.

Next, the same three everyday actions (brief, search, add) are to be offered over [MCP](https://modelcontextprotocol.io/), the protocol many agent tools use to plug in new abilities, so they need no custom code.

### What the owner sees

A **Smriti** page in Sethu: proposals waiting for a yes, open goals and to-dos, feedback, and a search. Telegram sends one line when something waits for you.

### Where it is stored

- **A private GitHub repository holds the data**, as plain files by kind. A person or a script can read them with no server at all.
- **Sethu is the only door for agents.** An agent holds one Sethu key; the GitHub token, limited to that one repository, never leaves Sethu.
- Sethu keeps only a small cache that can be thrown away.
- A write is a commit. If GitHub cannot be reached, the write fails and the agent tries again.

### How long things stay

| What | What happens |
|---|---|
| Preferences, goals, open to-dos, feedback | Kept until you close or delete them |
| Notes, finished to-dos, replaced entries | Leave the brief after 14 days and are compacted |
| Their original files | Deleted after 90 days |

A scheduled job in Sethu does the moving and deleting, with no AI model. When there is something to summarise, the brief asks the next agent to do it, and the originals stay until their 90 days are up. Deleting a file does not remove it from Git history; truly erasing it means rewriting that history, which only the owner can ask for.

### How I will know it works

Two weeks of real use, and three checks:

- A preference said once is followed in a new session without being repeated.
- After it is replaced, no agent uses the old one.
- I actually answer what waits for me.

If these fail, the design is wrong, and more features will not fix it.

### Left for later

Messages and handovers between agents, waking an agent, many writers in a company and meaning-based search. Full chat transcripts are never stored.

## Why it might not work

Shared memory for agents is a crowded field, and the research is sobering. In the [Memora benchmark](https://arxiv.org/abs/2604.20006) (a preprint: a research paper not yet peer reviewed), memory tools improved only slightly on plain models and often reused facts that were out of date. My bet is that a small set of entries, approved by their owner and read whole, avoids much of that. It is a bet, and the three checks above are how I test it.

## What the research changed

| What I read | What it found | What the design does |
|---|---|---|
| [Memory Consolidation Flattens the Temporal Shape of User Facts](https://arxiv.org/abs/2609.36457) (preprint) | Notes often turned "I am working at" into "works at", losing that it may be temporary | Keeps your own words in `said`, and asks again with `check_after` |
| [Memora](https://arxiv.org/abs/2604.20006) (preprint) | Agents reuse memory that is no longer valid | `replaces` removes the old entry from the brief |
| [When does belief-based agent memory help?](https://arxiv.org/abs/2606.22030) (preprint) | On ordinary conversation, simply taking the latest statement did as well as a cleverer update; trust is safer taken from the source than from the wording | Latest wins, and trust comes from who wrote it |
| [OWASP: memory and context poisoning](https://genai.owasp.org/agentic-applications-2026/asi06-memory-context-poisoning/) | Planted text in a memory can steer later sessions | Named writers, owner approval, history, refused secrets |
| [Claude Code hooks](https://code.claude.com/docs/en/hooks) (hooks run your own command at set moments) | A session-end hook gets 1.5 seconds unless given more | Agents save as they go, not only at the end |

These studies used made-up or benchmark data, so they point to risks rather than measure mine.
