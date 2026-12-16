---
title: "Dhanika - Personal Budget Tracker"
date: 2025-08-09
description: "A privacy-first budget tracker that runs entirely in the browser: log income and expenses, tag them, and see where the money goes in interactive charts. Also built as a Kotlin Multiplatform app and a cloud-backed Next.js variant."
tags: ["budget", "finance", "privacy", "web-app", "chart-js", "kotlin-multiplatform"]
status: "archived"
ptype: "Web app (client-side only)"
period: "2025 – 2026"
github: "https://github.com/Eganathan/Dhanika"
source:
  visibility: "public"
  url: "https://github.com/Eganathan/Dhanika"
  note: "Related builds: Dhanika-CMP (public), DhanikaPlus (private)."
stack:
  - group: "Frontend"
    items: ["Vanilla JavaScript (ES6+)", "Bootstrap 5", "Chart.js"]
  - group: "Data"
    items: ["LocalStorage", "Web Crypto (AES-256-GCM backups)"]
  - group: "Hosting"
    items: ["GitHub Pages", "Custom domain"]
languages:
  - { name: "JavaScript", bytes: 34994 }
  - { name: "CSS", bytes: 15236 }
  - { name: "HTML", bytes: 7682 }
flow:
  - "Add a transaction: income or expense, amount, category, date, tags"
  - "Saved to LocalStorage in your browser, nothing is sent anywhere"
  - "Home dashboard redraws the charts and summaries instantly"
  - "Search, filter, edit or bulk-delete on the Transactions page"
  - "Export an encrypted backup when you want to move or keep your data"
---

> **Archived (December 2026).** No longer maintained, and its hosted site is offline. The source stays public on GitHub. The app that came after it is [Dhanika CMP](/projects/dhanika-cmp/), for phones, desktop and the web.

I was tracking money in online sheets, and some friends found it hard to *see* where theirs was going. Dhanika is the tool I built for us: enter transactions quickly, and the charts answer "what is draining the budget and what is not".

## Architecture

{{< tool name="diagram" title="How Dhanika is built" caption="Everything runs in the browser. It is served as static files from GitHub Pages, with no server and no database." >}}
group Browser: Page and logic, Category data, Chart.js, LocalStorage, Web Crypto
Page and logic -> Category data: reads the categories and tooltips
Page and logic -> Chart.js: doughnut and pie breakdowns
Page and logic -> LocalStorage: the only data store
Page and logic -> Web Crypto: AES-256-GCM encrypted export
GitHub Pages -> Page and logic: static files
{{< /tool >}}

- **Page and logic:** `index.html` and `assets/js/script.js`, which hold all the application logic (ES6+).
- **Category data:** `assets/json/*.json`, the category and tooltip definitions.

There is no backend at all, which is the point: the data never leaves the device, there is no tracking or analytics, and the whole app is a handful of static files.

## What it does

- **Fast entry:** 8 income and 13 expense categories with emoji, custom tags with autocomplete, and quick date buttons (today, yesterday, this week, last week).
- **Two views:** a home dashboard (charts, recent transactions, quick actions) and a full Transactions page with search, category and type filters.
- **Full CRUD:** edit in a modal that matches the add form, delete one or many with confirmation.
- **Encrypted backups:** exports are encrypted with AES-256-GCM through the Web Crypto API.
- **Mobile first:** responsive layout, slide-out menu, touch-sized controls, glassmorphism-style cards.

## The family

The same idea exists in three builds, each a way to learn something:

| Build | Stack | Data | Source |
| --- | --- | --- | --- |
| **Dhanika** (this page) | Vanilla JS, Bootstrap, Chart.js | Browser only | [Public](https://github.com/Eganathan/Dhanika) |
| **[Dhanika CMP](/projects/dhanika-cmp/)** | Kotlin Multiplatform, Room (Android, iOS, desktop, web) | On device | [Public](https://github.com/Eganathan/Dhanika-CMP) |
| **DhanikaPlus** | Next.js, React, TypeScript, Radix UI, Tailwind, AWS Amplify | Amplify cloud data | Private |

## Honest notes

- This build is deliberately simple: no accounts, no sync. Clearing browser data clears your transactions, so the encrypted export is your backup.
- It is not an installable offline app (there is no service worker), though it is lightweight enough to load fast anywhere.
