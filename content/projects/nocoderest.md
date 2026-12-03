---
title: "NoCodeREST - Instant REST Backends for People and AI Agents"
date: 2026-12-03
description: "A visual and AI-agent-ready backend workspace for designing tables, publishing versioned REST APIs, and shipping small apps without backend boilerplate."
tags: ["kotlin", "rest-api", "zoho-catalyst", "mcp", "ai-agents", "backend"]
status: "in-progress"
website: "https://ncr-10137353709.development.catalystappsail.com/"
actions:
  - label: "Documentation"
    url: "https://ncr-10137353709.development.catalystappsail.com/docs/"
    external: true
  - label: "OpenAPI Contract"
    url: "https://ncr-10137353709.development.catalystappsail.com/openapi.json"
    external: true
  - label: "Agent Skill"
    url: "https://ncr-10137353709.development.catalystappsail.com/agent/SKILL.md"
    external: true
  - label: "Architecture Essay"
    url: "https://md.eknath.dev/posts/software-development/why-are-we-still-writing-backends-from-scratch/"
    external: true
---

A small idea shouldn't start with days of backend plumbing. **NoCodeREST** is a backend workspace built with Kotlin on Zoho Catalyst where you design tables, choose allowed operations, publish versioned REST APIs, and connect either your own application or an AI coding agent through scoped credentials.

> **Current status:** NoCodeREST is running as an invite-only Development beta. Registration currently requires an invitation access code while storage ceilings, the full console permission-matrix UI, and account lifecycle flows are still being completed.

## Why I Built It

Every new weekend app, internal tool, or side project repeats the same backend setup: authentication, tenant boundaries, table CRUD, pagination cursors, and access control. With AI coding tools making frontend generation fast, backend wiring becomes the bottleneck.

I explored this idea across two essays on MangoDriod—[Seeing Software Through Abstraction](https://md.eknath.dev/posts/software-development/seeing-software-through-abstraction/) and [Why Are We Still Writing Backends from Scratch?](https://md.eknath.dev/posts/software-development/why-are-we-still-writing-backends-from-scratch/). NoCodeREST is the working proof of concept testing those patterns against real requests, schemas, and clients.

## How It Works

1. **Create an organization and project**: Organizations hold your team, plan, and shared monthly API usage; projects isolate each app's tables, keys, and configuration.
2. **Design tables visually or with an agent**: Organize tables directly or inside optional folders, define typed columns, add same-project relationships, and attach private files.
3. **Choose operations and publish**: Select which operations (`create`, `get`, `list`, `update`, `delete`) a table exposes and publish a versioned REST contract—keeping existing datasets intact across versions.
4. **Connect your app or server**: Call the generated REST routes from your backend, controlled device service, or AI agent host without embedding private project keys in a browser bundle.

## Core Capabilities

### Versioned REST Semantics

NoCodeREST exposes predictable versioned endpoints with explicit safety primitives rather than loose prototypes:

- **Idempotent creates**: Send an `Idempotency-Key` so identical retries after uncertain responses reconcile safely instead of creating duplicates.
- **Optimistic concurrency**: Update and delete operations use `If-Match` revision checks, returning `412` when a record has changed underneath you.
- **Consistent cursor pagination**: List queries enforce declared filter, search, and sort policies (`sort_by` / `sort_order`) and signal `RESULT_SET_CHANGED` if the underlying result set shifts mid-pagination.
- **Publication review gate**: Changes remain drafts until reviewed and explicitly published, so live apps do not break mid-edit.

### Built for Humans and AI Coding Agents

Both the visual console and AI coding agents operate against the same backend and authorization rules:

- **Scoped project keys**: Schema design, publishing, file access, and record operations are separate permissions—letting you grant an agent draft-only access or full build permissions on selected tables.
- **Downloadable Agent Kit & Local MCP**: Includes a local stdio MCP server (Node.js 22+), `get_capabilities` discovery, workflow resources (`nocoderest://guide`, `nocoderest://workflows`), a reusable `SKILL.md`, and an `/openapi.json` contract.
- **Clear privilege boundaries**: Agents cannot create organizations, issue or revoke keys, manage billing/plans, or permanently delete resources—those stay owner-only in the console.

### App Sign-In and Public Reads

Builder authentication (getting into NoCodeREST) is kept strictly separate from authentication for end users of your own app:

- **Private API**: Scoped server keys for trusted backend routes, AI hosts, or controlled services.
- **App User Sign-In**: Opt-in per project with built-in email OTP (`/auth/v1/projects/{projectId}/otp-challenges` and `/otp-verifications`) or a Firebase ID token adapter (verifying email identity while keeping NoCodeREST ownership rules).
- **Own Records & Public Read**: Let signed-in users manage records they own, or mark specific rows with a boolean visibility column so public portfolios and directories can fetch chosen columns without credentials.

## Example Use Cases

- **Digital Signage Fleets**: Manage `campaigns`, `screens`, and `playback_events`, giving an admin service write access while players use narrow read/event keys.
- **AI-First Projects**: Give a coding agent a scoped project key so it can inspect existing tables, propose schemas, and wire a habit tracker, portal, or utility backend in minutes.
- **Collections & Directories**: Power searchable bookmark lists, local business directories, or curated resource hubs with public-read columns and server-protected writes.
- **Small Business Tools**: Build focused inventory boards or customer request trackers with attachments and related records without wrestling with spreadsheets.

## Technology Stack & Architecture

NoCodeREST is packaged as a single deployable backend with an embedded web console and a downloadable local MCP adapter:

- **Backend & HTTP API**: **Kotlin** (`JVM 21` bytecode on a **Java 25** runtime) with **Ktor 3** (`Netty`, content negotiation, status pages, and `kotlinx.serialization` JSON), built with Gradle into a standalone fat JAR (`nocoderest-api.jar`).
- **Console, Landing & Docs UI**: **React 19** + **Vite 8** (SWC), compiled during the Gradle build and bundled inside the Ktor JAR so `/`, `/docs/`, `/console/`, and `/openapi.json` run under a same-origin session boundary.
- **Cloud Infrastructure & Storage**: **Zoho Catalyst** (`java-sdk` 2.5.0) running on **Catalyst AppSail** (Java SE managed runtime), backed by Catalyst record and file storage adapters.
- **App Authentication & Mail**: **Firebase Admin SDK** (`9.11.0`) for opt-in external ID token verification and **Jakarta Mail** (`angus`) for SMTP email-OTP challenges.
- **AI Agent Tooling**: A local stdio **MCP Server** (`Node.js 22+`, `@modelcontextprotocol/server`, `zod`) paired with `SKILL.md` workflow instructions and the OpenAPI contract inside a downloadable agent kit.
- **Verification**: JUnit 5 + `ktor-server-test-host` HTTP contract proofs, Node.js model/MCP unit suites, and automated contract checks.

## Current Beta Boundaries & What's Next

NoCodeREST is intentionally documented with clear boundaries while in Development beta:

- **Active work**: Lifting POC storage ceilings for larger public workloads, solving indexed querying over dynamic user-defined properties in relational storage, finishing the console's full permission-matrix UI, and completing account recovery, backup/restore proof, and data-erasure flows.
- **Outside the current phase**: Arbitrary joins, cross-project relationships, custom app roles/IAM providers, and built-in analytics aggregation (applications aggregate their own event tables).
- **Hosted Development note**: Signed-in app calls on the Development environment are designed to route through a server endpoint on your own app domain, while public-read tables can be fetched directly.
