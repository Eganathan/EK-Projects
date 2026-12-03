---
title: "LinkX - Organized Link Management Platform"
date: 2025-10-09
description: "A personal link library with nested folders, tags, search and folder-level public sharing, so good links survive past a 24-hour story. React, TypeScript and InstantDB."
tags: ["links", "bookmarks", "react", "typescript", "instantdb", "sharing"]
status: "archived"
ptype: "Web app"
period: "2025 – 2026"
demo: "https://linkx.eknath.dev"
website: "https://linkx.eknath.dev"
source:
  visibility: "private"
  note: "An earlier prototype, linky, is public (Zoho Catalyst)."
stack:
  - group: "Frontend"
    items: ["React", "TypeScript", "Vite", "Tailwind CSS"]
  - group: "Backend"
    items: ["InstantDB (real-time database + auth)"]
  - group: "Auth"
    items: ["Email sign-in"]
  - group: "Hosting"
    items: ["Vercel (SPA rewrite)"]
languages:
  - { name: "TypeScript", bytes: 190135 }
  - { name: "HTML", bytes: 4377 }
  - { name: "JavaScript", bytes: 1902 }
  - { name: "CSS", bytes: 1881 }
flow:
  - "Sign in with your email"
  - "Save a link into a nested folder, add tags and a description"
  - "Search across titles, descriptions, tags and URLs"
  - "Mark a folder public to share everything inside it"
  - "Visitors open your public profile or a shared folder, read-only"
---

> **Archived (December 2026).** No longer under active development. The source repository is private.

The problem is small and very familiar: someone shares a great playlist or resource in a story, it disappears after 24 hours, and you end up digging through notes apps to find it. LinkX is a permanent, organized home for those links.

## Architecture

```text
Browser (React + TypeScript SPA, built with Vite, served by Vercel)
 ├── Owner area
 │    ├── FolderTree · FolderBreadcrumbs · FolderContentsView
 │    ├── AddLinkForm · AddFolderForm · ConfirmDialog
 │    └── ShareDialog · ShareFolderDialog
 ├── Public area (read-only)
 │    └── PublicProfile · PublicFolderTree · PublicLinkList · SharedFolder
 ├── Hooks / context: useAuth · useAppState · useDemoMode · ThemeContext
 └── lib/instant.ts ───▶ InstantDB (real-time queries, auth, permissions)
                              └── instant.perms.ts: owner-only writes,
                                  public read for folders marked public
```

There is no custom server. InstantDB's permission rules are the security boundary: only the owner can create, edit or delete, and anyone can read a folder that is marked public.

## What it does

- **Nested folders** with breadcrumbs, for example Tech › Web Development › React.
- **Links with descriptions and tags**, plus full search over titles, descriptions, tags and URLs.
- **Folder-level sharing:** one switch makes a folder and everything in it public. Individual link visibility inside a shared folder is a planned refinement.
- **Public profile** that showcases your shared collections.
- **Demo mode and theming:** try it with sample data, and switch light and dark.

## Ideas not built yet

Community discovery (browsing other people's collections, following curators) was part of the original vision. It is not in the current code, so I am listing it as an idea, not a feature.

## History

LinkX grew out of [linky](https://github.com/Eganathan/linky), an earlier personal bookmark space built on Zoho Catalyst with a JavaScript front end. LinkX replaces that server-side function with InstantDB, so there is no custom backend to run.
