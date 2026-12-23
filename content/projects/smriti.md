---
title: "Smriti - What Your Agents Should Remember About You"
date: 2026-12-23
description: "A small, private memory that AI agents share: preferences, goals, to-dos, notes and honest feedback, kept in your own GitHub repository. Version 1 runs in Sethu."
tags: ["ai-agents", "memory", "self-hosted", "specification", "sethu", "keel"]
status: "live"
ptype: "Add-on to a server you host yourself"
period: "2026"
github: "https://github.com/Eganathan/sethu"
website: "https://sethu.eknath.dev/guides/artifacts.html"
source:
  visibility: "public"
  url: "https://github.com/Eganathan/sethu"
  note: "Part of Sethu, MIT licensed. Early."
flow:
  - "You say something once: a preference, a goal, something to do"
  - "An agent records it, with your own words and its name"
  - "A preference an agent wrote waits for your yes, in Smriti or as a GitHub issue"
  - "The next session, with any agent, starts by reading a short brief"
---

I work with several AI agents on several projects. Each learns how I like things, and then forgets, or remembers it where the others cannot look. Smriti is one small memory they all read. *Smriti* (स्मृति) is Sanskrit for what is remembered.

**Version 1 shipped in [Sethu](/sethu/) 0.13.0, and 0.14.0 added MCP:** an app that connects is told the tools and when to save. To set it up and use it, follow [the Smriti guide](https://sethu.eknath.dev/guides/artifacts.html).

## How it fits together

One Smriti belongs to one person or group. It holds what their agents should know wherever they work. A project's own tasks stay with the project, in my case in [Keel](/keel/).

{{< tool name="diagram" title="Where Smriti sits" direction="lr" caption="Agents and the owner go through Sethu; the memory is files on GitHub." >}}
Owner -> Sethu: adds and approves
Agents -> Sethu: read and add
Sethu -> Private repository: files
Sethu -> Private repository: issues
Owner -> Private repository: replies
{{< /tool >}}

- **The memory** is plain files in a private GitHub repository, so it outlives any server.
- **Sethu** is the only door for agents: the rules, the API and one key for each agent.
- **The GitHub token** stays in Sethu. Agents never see it.

## Version 1

| Kind | Holds | Stays |
|---|---|---|
| Preference | How you want things done | Until you change it |
| Goal | What you are aiming for | Until you close it |
| To-do | What belongs to no project tracker | Until done |
| Feedback | What happened and what to try | Until you delete it |
| Note | Something for now | 14 days in the brief, unless you keep it |

The rules it follows:

1. **Only the owner approves a preference.** One written by an agent waits.
2. **New replaces old,** and the old one leaves the brief.
3. **Every entry says who wrote it,** and whether it was said, seen or guessed.
4. **An entry is information, not a command.**
5. **Keys and passwords are refused** when they look like one.
6. **Agents cannot delete.**

Notes and finished items are deleted after 90 days. Git history still keeps them.

## What comes next

| Next | What it adds |
|---|---|
| Persona | My own website over Smriti for a phone and a desk: to-dos, goals and notes, signed in with my account only |
| Project summaries from Keel | [Keel](/keel/) 0.1.0a8 already puts the brief in its briefing; next it sends each project's summary back |
| Better notices | A message when an agent adds something, and due dates for to-dos |

After those, I want to use it for a while and then plan a software factory on Keel, Smriti and Sethu.

## How I will know it works

Two weeks of real use, and three checks:

- A preference said once is followed in a new session without being repeated.
- After it is replaced, no agent uses the old one.
- I actually answer what waits for me.

If these fail, the design is wrong, and more features will not fix it.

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
