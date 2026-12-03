---
title: "Jots - Alternative to Google Keep"
date: 2025-10-09
description: "A Google Keep-style notes app built to test Zoho Catalyst as a backend: a Java REST function, a plain HTML/JS client and a small shell CLI. Archived."
tags: ["notes", "rest-api", "zoho-catalyst", "java", "serverless", "experiment"]
status: "archived"
ptype: "Web app + REST API (experiment)"
period: "2024 – 2025"
github: "https://github.com/Eganathan/jot-catalyst-app"
source:
  visibility: "public"
  url: "https://github.com/Eganathan/jot-catalyst-app"
  note: "An earlier native Android version (Kotlin, Compose) is archived at JOT-Notes-and-more."
stack:
  - group: "Client"
    items: ["HTML", "CSS", "Vanilla JavaScript"]
  - group: "Backend"
    items: ["Java function (Catalyst)", "REST endpoints"]
  - group: "Platform"
    items: ["Zoho Catalyst (serverless functions + hosting)", "Catalyst Data Store (ZCQL, `notes` table)"]
  - group: "Tooling"
    items: ["Shell CLI (jot_cli)"]
languages:
  - { name: "Java", bytes: 41969 }
  - { name: "HTML", bytes: 21851 }
  - { name: "JavaScript", bytes: 14481 }
  - { name: "Shell", bytes: 5520 }
  - { name: "CSS", bytes: 5332 }
flow:
  - "Browser client calls the Jot REST API on Catalyst"
  - "The Java function validates the request and reads or writes the note"
  - "Notes return as JSON with id, title, note and timestamps"
  - "The same API is usable from the shell CLI for scripting"
---

> **Archived (December 2026).** The experiment is finished and the hosted app is offline. The source stays public on GitHub.

Jots was an experiment, not a product. I wanted to learn where Zoho Catalyst is strong and where it hurts as a backend, and a notes app is the smallest thing that still needs real CRUD, listing and search.

## Architecture

```text
Client (client/)                       Catalyst serverless
 index.html · home.html · collections.html        │
 main.js  ───────── HTTPS / JSON ───────▶  JotServerApp (Java function)
                                            ├─ JotServerApp      routing
                                            ├─ BaseService       single-note CRUD
                                            ├─ BulkBaseService   list / bulk
                                            ├─ JotDTO · JotException
                                            └─ Catalyst Data Store: `notes` table via ZCQL / ZCRowObject
jot_cli/jot_cli.sh ───────────────────────▶ same REST API
```

## The API

A small, regular REST surface under `/server/JotServerApp/jots`:

| Operation | Shape |
| --- | --- |
| Create / update | JSON body `{ "jot": { "title": "...", "note": "..." } }` |
| Get one | `GET .../jots/{id}` returns `{ "data": { "jot": { id, title, note, created_time, modified_time } }, "status": "success" }` |
| Delete | `DELETE .../jots/{id}` |
| List | `GET .../jots` returns notes newest-modified first, paginated (`page`, `per_page`, `has_more`) |

## What it was for

Jots was the smallest app that still needs real CRUD, listing and a REST contract, which made it a fair test of Catalyst's serverless Java functions plus a static client. The routing, validation, DTOs and error handling were all hand-written, which is the same plumbing I later tried to remove with [NoCodeREST](/projects/nocoderest/).

## Status

Development stopped once the experiment had answered its question, and the hosted app is now offline. The earlier native Android app, [JOT-Notes-and-more](https://github.com/Eganathan/JOT-Notes-and-more) (Kotlin, Jetpack Compose, Room, Hilt, offline-first), is archived.
