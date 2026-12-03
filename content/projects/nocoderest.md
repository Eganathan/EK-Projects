---
title: "NoCodeREST - Instant REST Backends for People and AI Agents"
date: 2026-12-03
description: "A prototype backend workspace: design tables, set access, publish a versioned REST API, and connect an app or AI agent without writing backend boilerplate. Archived, with its full design and OpenAPI contract."
tags: ["rest-api", "kotlin", "ktor", "react", "mcp", "ai-agents", "architecture"]
status: "archived"
actions:
  - label: "Full write-up (blog)"
    url: "https://md.eknath.dev/posts/software-development/nocoderest-the-small-decisions-that-make-a-backend-usable/"
    external: true
  - label: "Archived OpenAPI 3.1 Contract"
    url: "/nocoderest/openapi.json"
    external: true
  - label: "Archived Agent Skill (SKILL.md)"
    url: "/nocoderest/SKILL.md"
    external: true
  - label: "Why Write Backends From Scratch?"
    url: "https://md.eknath.dev/posts/software-development/why-are-we-still-writing-backends-from-scratch/"
    external: true
ptype: "Platform prototype (archived)"
period: "Oct – Dec 2026"
source:
  visibility: "private"
  note: "Design docs, OpenAPI contract and agent skill are archived on this site."
stack:
  - group: "Backend"
    items: ["Kotlin", "Ktor", "Gradle"]
  - group: "Console"
    items: ["React", "Vite"]
  - group: "Agents"
    items: ["Node.js MCP server", "SKILL.md"]
  - group: "Platform"
    items: ["Zoho Catalyst AppSail", "Catalyst NoSQL", "Firebase Admin (app auth)"]
languages:
  - { name: "Kotlin" }
  - { name: "JavaScript" }
flowlanes:
  - lane: "Builder"
    note: "Console, signed-in session"
    steps:
      - { title: "Sign in", text: "Invite-only; email and password" }
      - { title: "Create organization", text: "Team, members, monthly allowance" }
      - { title: "Create project", text: "One isolated backend per app" }
      - { title: "Design tables", text: "Fields, types, search/filter/sort flags" }
      - { title: "Set access", text: "Operations, owner-only or public rows" }
      - { title: "Test", text: "Request sandbox on the draft" }
      - { title: "Review and publish", text: "Immutable version v1, v2 ...", key: true }
  - lane: "App or AI agent"
    note: "Scoped connection key"
    from: "Publishing creates /api/v{n}/{project}/{table}"
    steps:
      - { title: "Get a key", text: "Named, scoped, shown once" }
      - { title: "Read capabilities", text: "Agent calls get_capabilities, or read the OpenAPI file" }
      - { title: "Call the API", text: "POST with Idempotency-Key, PATCH with If-Match" }
      - { title: "Access check", text: "Key, version, policy and row rule must all allow it", key: true }
      - { title: "Response", text: "JSON data, or one error shape" }
  - lane: "End users"
    note: "Optional app sign-in"
    from: "The project turns on app auth"
    steps:
      - { title: "Sign in", text: "Email code, or a Firebase ID token" }
      - { title: "Project user ID", text: "Provider role claims are ignored" }
      - { title: "Owner-only rows", text: "Each user reaches only their own records" }
---

> **Archived (December 2026).** The hosted development instance is offline because of hosting cost. The design lives on here and in the [full write-up](https://md.eknath.dev/posts/software-development/nocoderest-the-small-decisions-that-make-a-backend-usable/).

A small idea shouldn't start with days of backend plumbing. NoCodeREST let a solo maker, a small team or an AI coding agent define tables, choose who can do what, and publish a versioned REST API, with no backend code and no database to run. It was a working prototype built to test the ideas in [Seeing Software Through Abstraction](https://md.eknath.dev/posts/software-development/seeing-software-through-abstraction/).

## The idea in three rules

1. **Definitions are data, never code.** A table is interpreted metadata: no customer SQL, no executable expressions.
2. **Publishing is deliberate.** Drafts change freely. Published versions are immutable, share one dataset, and only accept compatible changes.
3. **Three realms never mix.** Builders use the console, integrations use scoped keys, and a customer's end users sign in through the project's own app auth.

## Architecture at a glance

```text
Console / Apps / AI agents ──▶ HTTPS ──▶ Identity & session boundary
                                            ├─▶ Control API ── draft compiler, publish review,
                                            │                  publication state machine ─▶ metadata
                                            └─▶ Published data runtime /api/v{n}/{project}/{table}
                                                   ├─ policy engine  (intersection of all grants)
                                                   ├─ query planner  (declared search/filter/sort only)
                                                   └─ storage adapter ─▶ records, files
```

Every request must pass the intersection of: credential ∩ project ∩ key or role ceiling ∩ published version ∩ inherited policy (organization → project → folder → table) ∩ row rule ∩ lifecycle and quota.

## What made it usable

- Readable table names in URLs, optional folders, stable field IDs under renamable labels.
- Search, filter and sort exist only where declared, so the console and agents always know what is allowed.
- Idempotent creates, `If-Match` updates, signed cursors that fail loudly when data changes, one error shape.
- Keys that are scoped, named, shown once and stored as hashes.
- A task-first console: chips, copy buttons that copy the right URL, lock and globe markers, skippable tours on isolated sample data.
- An agent kit (skill plus MCP server) whose rules include a mandatory publish review and no tools for destructive account actions.

## Stack and limits

Kotlin and Ktor, React and Vite, a local Node MCP adapter, hosted on a managed Java runtime with bounded NoSQL storage (200 record IDs per table, 10 fields per table). That storage was the real ceiling. A rebuild would use PostgreSQL with indexes created at publish time. The blog write-up has the full stack map and what I would keep or replace.
