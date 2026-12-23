---
title: "Sethu - A Small Backend You Run Yourself"
icon: "/img/sethu/logo.svg"
date: 2026-12-21
description: "One program for a cheap server: tables with a REST API, webhooks, cron jobs, a store that expires and Telegram alerts, set up in a browser. Open source, with its full specification and guide."
tags: ["go", "sqlite", "webhooks", "cron", "rest-api", "self-hosted", "open-source"]
status: "in-progress"
ptype: "Server you host yourself"
period: "2026"
github: "https://github.com/Eganathan/sethu"
website: "https://sethu.eknath.dev/"
source:
  visibility: "public"
  url: "https://github.com/Eganathan/sethu"
  note: "MIT licensed. Early: versions start with 0."
stack:
  - group: "Server"
    items: ["Go, one program", "SQLite, one file"]
  - group: "UI"
    items: ["React, built into the program"]
  - group: "Running it"
    items: ["A systemd service, put there by one command", "HTTPS handled in front of it"]
languages:
  - { name: "Go", bytes: 350615 }
  - { name: "JavaScript", bytes: 135719 }
  - { name: "CSS", bytes: 11490 }
  - { name: "Shell", bytes: 6398 }
actions:
  - label: "Read the guide"
    url: "https://sethu.eknath.dev/guides/"
    external: true
flow:
  - "Something happens: a webhook arrives, a job's time comes, or an app calls a table"
  - "The request is checked before anything else runs"
  - "A webhook or a job is written down first, and the sender gets an answer"
  - "The work runs afterwards, is tried again if it fails, and can be replayed"
---

My small projects keep needing the same few things: somewhere to receive a webhook, something to run every morning, and a place to keep a little data. Sethu is one program that does those on a small rented server, for all my projects at once. You set it up in a browser.

**The product page is [sethu.eknath.dev](https://sethu.eknath.dev/)**, with the [guide](https://sethu.eknath.dev/guides/) and the install command. This page is the longer story: the name, the specification and why it is built this way.

## The name: a bridge

*Setu* (सेतु) is Sanskrit for a bridge or a causeway; in Tamil it is சேது, *Sethu*. The best-known one is [Rama Setu](https://en.wikipedia.org/wiki/Adam%27s_Bridge), the bridge to Lanka in the Ramayana, which [Nala](https://en.wikipedia.org/wiki/Nala_(Ramayana)) built with an army that carried the stones.

A much-loved telling adds a squirrel. Too small to lift a stone, it rolled in the sand and shook the grains into the gaps between them. When the others laughed, Rama stroked its back, and that is why the palm squirrel has three stripes.

Both halves fit. A bridge is what the program is: it stands between the things that happen (a release on GitHub, a clock, a visitor's browser) and the things that should follow (a saved row, a message on your phone). And it is deliberately the squirrel's size. It runs on the cheapest server I could rent, and fills the small gaps that a project would otherwise need a new service for.

## What it looks like

Every delivery and every run is listed with its result, so you can see what happened and run a failed one again. The screens here hold made-up data.

![A project's activity in Sethu: each job that ran, when, and that it is done](/img/sethu/activity-dark.webp)

A table is declared, not programmed. Publishing it gives it a REST API.

![Two published tables, orders and products, each with its version, row count and who can reach it](/img/sethu/tables-dark.webp)

Cron jobs say in words when they run, each in its own time zone.

![Three cron jobs: a morning report, a page check and a weekly job](/img/sethu/cron-dark.webp)

## How it fits together

{{< tool name="diagram" title="The parts of Sethu" direction="lr" caption="One program and one file. A webhook or a job is written down before any work is done." >}}
Apps and sites -> Sethu: tables, store
Other services -> Sethu: webhooks
Clock -> Sethu: cron jobs
Sethu -> SQLite: record first
Sethu -> Telegram: alerts
Sethu -> Your scripts: run
{{< /tool >}}

## The specification

This describes version 0.14.0.

### What each project has

A project keeps its own data, keys and history.

| Part | What it does | Limits and rules |
|---|---|---|
| Tables | Declared fields with a REST API: list, filter, search, sort, create, change, delete | Published versions never change; old versions keep working until retired |
| Store | JSON values under `collection/key`, with an optional time to live | 256 KB a value |
| Webhooks | An address that accepts a sender's deliveries | Signature, secret header or secret address |
| Cron jobs | Work on a schedule, in a chosen time zone | Five-field cron; a missed run is skipped or run once |
| Keys | Access for your scripts and servers | One project only, with only the scopes you tick |
| Sethu keys | Access for your agents and tools, in no project | The AI model and announcements only |
| API page | Every address, field and error of the project's tables | Also downloads as Markdown and OpenAPI |

Tables take these field types: text, integer, decimal, boolean, date, datetime, email, choice and json.

### What an event can do

A webhook or a cron job chooses one.

| Action | What happens |
|---|---|
| Record it | It is kept in Activity |
| Send it on | It is posted to an address of yours, signed if you set a signing secret |
| Tell me on Telegram | A message of your own, with placeholders such as `{date}` or `{payload.repository.name}` |
| Run a script | A script on the server runs, and can send what it printed |
| Server status report | Cron only: disk, memory, events, traffic and last backup |
| Check a page | Cron only: says when a page fails, is slow or lacks some text, and when it recovers |

### Extras and agents

| Part | What it does | Limits and rules |
|---|---|---|
| AI model | Your own Gemini key behind one API: an answer, or a quick yes, no or score | 50 calls a day until you change it |
| Announcements | Posts to your Telegram channel, from the UI or an agent, with templates | 20 a day; only the last post is kept |
| Sign-in code | A second sign-in step: your bot sends a code | A session lasts 12 hours |
| [Smriti](/smriti/) | A memory your agents share, in your own private GitHub repository | One key for each agent |

Announcements, the sign-in code and Smriti are **artifacts**: extras that are off until you add them, and whose data goes when you remove them. The AI and announcement calls are described in one [OpenAPI file](https://raw.githubusercontent.com/Eganathan/sethu/master/docs/openapi.json) you can hand to an agent.

### How events are handled

- A delivery or a run is **written down before any work**, so a restart loses nothing.
- A failure is tried up to **5 times**, then marked failed and reported. A script gets **one** try, because it may not be safe to run twice.
- Anything can be **replayed** from Activity. Delivery to your own address can happen more than once, so it carries an `Idempotency-Key`.
- Events are kept **7 days** by default, at most 2,000 or 10 MB a project.

### Who can reach a table

| Choice | Read | Write |
|---|---|---|
| Private | You and project keys | You and project keys |
| Personal | A signed-in person, their own rows | The same |
| Shared | Any signed-in person, every row | You and project keys |
| Public | Anyone | You and project keys |

Sign-in is by [Firebase](https://firebase.google.com/docs/auth) ID tokens: one Firebase project serves all your sites, and Sethu only checks the token.

### Addresses

| Address | Is |
|---|---|
| `/api/v1/{project}/{table}` | A table |
| `/api/v1/projects/{project}/store/{collection}/{key}` | A stored item |
| `/hooks/{name}` | A webhook |
| `/ui/` | The browser UI |
| `/healthz` | A health check, open to anyone |

A second domain can serve only the data, with shorter addresses such as `api.example.com/{project}/v1/{table}`. Your owner key is refused there.

### Data, backup and limits

- Everything is in **one SQLite file** plus a few small files beside it. Moving to another server is a backup and a restore.
- Download a backup, or have one sent to Telegram weekly or monthly, **encrypted with a passphrase**. `sethu restore` puts it back and keeps what was there before.
- A request or item is at most 256 KB, a key may make 600 requests a minute, and a project's store and tables share 25 MB. The last two can be changed.

### Security

- Every request needs a key or a sign-in, except the health check, webhooks (checked their own way) and reads of public tables.
- The owner key is made at first start. It can be replaced in Settings, or reset from the server's console.
- Addresses can be blocked, and a key can be limited to some addresses.
- Scripts run as an ordinary user, without Sethu's secrets. Writing them in the browser is off until you turn it on in a file on the server.
- There is no shell in the browser, and Telegram commands cannot run one.

### Running it

| | |
|---|---|
| Server | Linux, x86 or ARM; 1 GB of memory is plenty |
| Memory | About 16 MB when idle in my test, and 60 MB while sending a 42 MB backup; capped at 256 MB |
| Install | [One command](https://sethu.eknath.dev/guides/install.html): its own user, a systemd service |
| Upgrade | The same command. It copies the data first and goes back if the new version does not start |
| HTTPS | In front of it: your provider's proxy, Caddy or Cloudflare |

### Left out on purpose

Organisations, teams, roles, billing, email, file storage, and running on more than one server. One person runs their own copy.

## The guide

To get from an empty server to a working API:

1. **Install** on a Linux server, as root:

   ```bash
   curl -fsSL https://raw.githubusercontent.com/Eganathan/sethu/master/deploy/install.sh | sudo bash
   ```

2. **Point your domain** at port 3000, then open it and sign in with the owner key the installer made.
3. **Make a project**, add a table, give it fields and publish it.
4. **Call it** with the command shown on the table's REST API tab.

The full guide is on the product page, and the **?** button in the app opens it at the page for the screen you're on.

| To | Read |
|---|---|
| Set up a new server | [Install](https://sethu.eknath.dev/guides/install.html), then [First steps](https://sethu.eknath.dev/guides/first-steps.html) |
| Keep data | [Tables](https://sethu.eknath.dev/guides/tables.html) and [Store](https://sethu.eknath.dev/guides/store.html) |
| React to things | [Webhooks and cron jobs](https://sethu.eknath.dev/guides/webhooks-and-cron.html), [Scripts](https://sethu.eknath.dev/guides/scripts.html) |
| Be told | [Telegram](https://sethu.eknath.dev/guides/telegram.html) |
| Run it safely | [Backups and security](https://sethu.eknath.dev/guides/backup-and-security.html) |
| Call it from apps | [Sign-in](https://sethu.eknath.dev/guides/sign-in.html), [API domain](https://sethu.eknath.dev/guides/api-domain.html), [API reference](https://sethu.eknath.dev/API.html) |

## Decisions

| Decision | Why | Cost |
|---|---|---|
| One program and one SQLite file | Nothing else to run, and moving is copying | One writer at a time |
| Write the event down before acting on it | Nothing is lost, and a failure can be run again | A job can run twice, so handlers have to allow for that |
| Set up in a browser, not by command line | Too many cases to remember otherwise | A UI to keep up |
| Every webhook proves who sent it | The address is public | Each kind of sender needs its own check |
| A key works in one project only | A leaked key does less damage | More than one key to look after |
| No web terminal | A stolen sign-in would become a shell | Server chores still need the server's console |

## From NoCodeREST

Sethu follows [NoCodeREST](/nocoderest/), which I archived. The idea of designing a table and getting a REST API stays. The organisations, plans and managed cloud do not.

{{< tool name="compare" title="What changes from NoCodeREST" >}}
Part | NoCodeREST | Sethu
Who it is for | Organisations and their members | Anyone, each with their own copy
Where it runs | Zoho Catalyst | Any small server
Server code | Kotlin and Ktor | Go, one program
Data | Catalyst NoSQL | One SQLite file
Besides tables | App sign-in, files | Webhooks, cron jobs, a store that expires
{{< /tool >}}

## Where it stands

It runs on my own small server. It is early, so some parts have been tested by me but not yet used for real.

{{< tool name="checklist" title="Progress" >}}
[x] Tables and their REST APIs
[x] Store, webhooks and cron jobs
[x] Telegram alerts and commands
[x] Backup and restore
[x] Installer, releases and guide
[x] Running on a server
[x] A second sign-in step for the owner
[x] An AI model and announcements, for agents too
[x] Smriti, a memory agents share
[ ] A full description of every call an agent can make
[ ] Artifacts anyone can make and install
[ ] Export a table's rows
[ ] Version 1.0, after some weeks of real use
{{< /tool >}}
