---
title: "Tazk - Personal Task Management Tool"
date: 2025-10-09
description: "A task manager organised into groups and projects, with due dates, assignments, invitations and real-time updates. React and InstantDB, signed in with an email code."
tags: ["tasks", "productivity", "react", "instantdb", "real-time", "collaboration"]
status: "archived"
ptype: "Web app"
period: "2025"
demo: "https://tazk.eknath.dev"
website: "https://tazk.eknath.dev"
source:
  visibility: "private"
stack:
  - group: "Frontend"
    items: ["React 19", "React Router", "Tailwind CSS", "Heroicons"]
  - group: "Backend"
    items: ["InstantDB (real-time database)"]
  - group: "Auth"
    items: ["Email + one-time code (magic link)"]
  - group: "Hosting"
    items: ["Vercel"]
languages:
  - { name: "JavaScript", bytes: 172540 }
  - { name: "CSS", bytes: 5706 }
  - { name: "HTML", bytes: 482 }
flow:
  - "Sign in with email and a one-time code"
  - "Create a group for a part of life (work, home, a project)"
  - "Add tasks with notes, due dates and optional assignees"
  - "Invite members by email, with owner, admin or member roles"
  - "Dashboard and My Tasks show what is due and what changed, live"
---

> **Archived (December 2026).** No longer under active development. The source repository is private.

Task management matters whether the task is a work deadline, a household chore or preparing a speech. Tazk keeps those separate in groups, and keeps each task's context (notes, dates, who owns it) attached to it.

## Architecture

{{< tool name="diagram" title="How Tazk fits together" caption="The app runs in the browser and is deployed on Vercel. InstantDB holds the data and handles sign-in." >}}
group Browser (React 19, Tailwind): Pages, Components, Auth context, Instant client
group InstantDB: Real-time queries, Magic-code sign-in, Roles and membership
Pages -> Instant client
Components -> Instant client
Auth context -> Instant client
Instant client -> Real-time queries: every open tab stays in sync
Instant client -> Magic-code sign-in
Instant client -> Roles and membership: group and project permissions
{{< /tool >}}

- **Pages:** Dashboard, MyTasks, Projects, ProjectDetail, Login.
- **Components:** the Create modals (group, project, task, personal task), TaskCard, TaskDetailModal and the invite and invitation managers.

## What it does

- **Groups and projects** to separate areas of life, with personal tasks that need no group.
- **Tasks** with notes, due dates, assignments and a detail view; task cards carry per-task timers.
- **Invitations and roles:** invite people to a group or a project, with owner, admin and member roles.
- **Live collaboration:** changes appear in every connected session without a refresh.
- **Dashboard** with personal stats and upcoming deadlines.

## Notes

The original idea was a single-person tool, and collaboration was listed as a future feature. The code has since grown group and project invitations and shared tasks, so this page now describes what is actually built. Shared templates and deeper analytics remain ideas.
