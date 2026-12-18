---
title: "Dhanika CMP - Know What Is Left to Spend"
icon: "/img/dhanika-cmp/logo.svg"
date: 2026-12-16
description: "A private money app for Android, iOS, desktop and the web from one Kotlin codebase. Shows what is left to spend this month and this week, keeps accounts, budgets and tags, and sends nothing anywhere. Try it in a browser."
tags: ["budget", "finance", "privacy", "offline-first", "kotlin-multiplatform", "compose-multiplatform", "room", "android", "ios"]
status: "in-progress"
ptype: "App for Android, iOS, desktop and web"
period: "2025 – present"
github: "https://github.com/Eganathan/Dhanika-CMP"
website: "https://dhanika.eknath.dev/"
source:
  visibility: "public"
  url: "https://github.com/Eganathan/Dhanika-CMP"
  note: "All rights reserved: read the code, but ask before reusing it. Not in the app stores."
stack:
  - group: "App"
    items: ["Kotlin 2.5.0", "Compose Multiplatform 1.13.0", "Navigation Compose 2.10.0", "Koin 4.2.2"]
  - group: "Data"
    items: ["Room 3.0.3 on SQLite, on every platform", "JSON backups", "CSV import and export"]
  - group: "Phones"
    items: ["Glance widgets on Android", "WidgetKit widget on iOS", "App shortcuts, reminders and app lock"]
  - group: "Quality and publishing"
    items: ["80 automated tests", "GitHub Actions", "GitHub Pages for the web version"]
languages:
  - { name: "Kotlin", bytes: 633169 }
  - { name: "Swift", bytes: 11049 }
  - { name: "JavaScript", bytes: 10506 }
actions:
  - label: "Try it in your browser"
    url: "https://dhanika.eknath.dev/"
    external: true
  - label: "Source"
    url: "https://github.com/Eganathan/Dhanika-CMP"
    external: true
flow:
  - "Start with example data, set up your own, or restore a backup"
  - "Add a transaction: amount, category and account, and a note or tags if you like"
  - "It is saved in a database on your device, and nothing is sent anywhere"
  - "Home and Budget show what is left for the month, the week and each category"
  - "Press a chart to see which transactions are behind it"
---

Most money apps tell me what I have already spent. The question I ask in a shop is another one: what is left? Dhanika CMP answers that first, for the month and for this week, and keeps all of it on my device.

It is a new app. The first [Dhanika](/projects/dhanika/) was a web page in plain JavaScript and is archived. "CMP" stands for Compose Multiplatform, which draws the same screens on Android, iOS, desktop and the web from one Kotlin codebase.

## One app on every screen

All of these come from the same code and show the same example data. The menu moves with the space: a bar at the bottom on a phone, a rail at the side on a tablet, and a full sidebar in a wide window.

On an iPhone, an Android phone and an iPad:

![Dhanika CMP on an iPhone, an Android phone and an iPad, showing what is left to spend and the transactions of each day](/img/dhanika-cmp/devices.webp)

On a desktop, where the details of a transaction open beside the list:

![The desktop version with a sidebar, the list of transactions, and room for details on the right](/img/dhanika-cmp/desktop.webp)

In a browser, here in dark mode with the Budget page:

![The web version in dark mode: a ring with what is left this month, next to the limit of each category](/img/dhanika-cmp/web.webp)

To try it, open [dhanika.eknath.dev](https://dhanika.eknath.dev/) and choose **Look around with example data**. What you enter stays in that browser.

## What it does

The features, grouped by the question they answer:

- **What is left?** A limit for the month and for each category, what is left this week, and what that means for each day. A month can start on your payday.
- **Where did it go?** A ring and bars you can press, a calendar of the month, and totals for each category, account and tag.
- **What do I have?** Cash, bank accounts, cards, deposits, investments and loans, with net worth and how many months your savings would last.
- **What was it for?** Tags, such as one for a trip, which add up what the whole trip cost.
- **What changes for a while?** Several budgets, such as one for a vacation. One of them is current, and switching keeps your transactions as they are.
- **What comes back?** Repeating transactions that add themselves or ask you first, and reminders on a phone.
- **What if I lose my phone?** A backup in one file, and CSV for a spreadsheet or another app.

On phones there are also Home Screen widgets that you put together yourself, app shortcuts, and a lock that uses your face, fingerprint or phone code.

## The specification

The rules the app follows. If it does something else, that is a bug.

| Subject | Rule |
| --- | --- |
| Spending | Only expenses count. Money moved between your own accounts doesn't. |
| Credit cards | A purchase counts on the day you make it. Paying the bill is a transfer, so nothing counts twice. |
| A month | Starts on any day from the 1st to the 28th. |
| A week | Starts on Monday and ends with the month at the latest. |
| What is left this week | The monthly limit, shared out by the days in that week, minus what was spent in it. What you don't use isn't added to the next week. |
| Budgets | Exactly one is current. Switching changes limits, never transactions. |
| Categories and tags | An expense has one category and any number of tags. A category in use can only be deleted by moving its transactions to another one. |
| Net worth | Every account counts unless you leave it out. Spending from it counts either way. |
| Backup | Holds everything, and restoring replaces everything. A damaged or foreign file changes nothing. The app lock belongs to the device and isn't restored. The file isn't encrypted. |
| Updates | A new version keeps your data. If it can't open the old data, it stops and deletes nothing. |
| Privacy | No account, no server and no tracking in the app. Reminders never show amounts. |

## How it is built

The parts and who uses whom. The independent modules know nothing about Dhanika.

{{< tool name="diagram" title="How Dhanika CMP is built" caption="Four small entry points share one app. The independent modules work without it." >}}
group Entry points: Android, iOS, Desktop, Web
group The app: Shared screens and data, Design system
group Independent modules: Components, Form and screen state, Widget kit and editor, Reminders, App lock, Files, Shortcuts
Android -> Shared screens and data: starts it
iOS -> Shared screens and data: starts it
Desktop -> Shared screens and data: starts it
Web -> Shared screens and data: starts it
Shared screens and data -> Design system: colours and type
Design system -> Components: buttons, sheets, charts
Shared screens and data -> Form and screen state: every form works the same way
Shared screens and data -> Widget kit and editor: widgets people build
Shared screens and data -> Reminders: phones only
Shared screens and data -> App lock: phones only
Shared screens and data -> Files: backups and CSV
Shared screens and data -> Shortcuts: phones only
{{< /tool >}}

Three choices shape the code:

- **Components of its own.** Buttons that sink, chips that fill with ink, and forms that spread from your finger. They respect the system setting for less motion.
- **One way to make a form.** Every form follows one small interface: change a field, leave it, submit. So errors, double presses and failed saves behave the same everywhere.
- **Small modules.** Ten of them never mention Dhanika.

## Where it stands

It is in daily development and not in any app store. This is how far each platform was tested on 16 December 2026:

| Platform | State |
| --- | --- |
| Web | Live, and tested the most |
| Android | Runs. Tested in an emulator: updating, app lock, reminders, adding transactions and budgets |
| iOS | Runs in iPhone and iPad simulators. App lock and reminders are not tested there yet |
| Desktop | Runs on a Mac. Not tried on Windows or Linux |

## Honest notes

- There is no sync. Your phone and your browser each keep their own data, and a backup moves it.
- In a browser, clearing the site's data deletes your transactions, so save a backup.
- A limit is for one currency. Choosing another changes the symbol and converts nothing.
- On Android, the daily reminder comes between 8 and 9 in the evening, because the system may hold it back to save battery.

## What is next

Apart from a first look at the components, none of this exists yet. It is the plan, in no fixed order:

- **Google Sheets as an optional backend.** Your transactions in a sheet you own, so your devices can share them and you can open them as a spreadsheet. The app stays usable without it. It is built and I am trying it on my own sheet. It isn't in the published app yet. [Hopper](/projects/hopper/) keeps its links in a sheet too, and this builds on what I learned there.
- **The components on [design.eknath.dev](https://design.eknath.dev/).** Each with a preview to play with and how it is used. An [early overview](https://design.eknath.dev/compose/) with the live gallery is there already.
- **A Compose Multiplatform template.** The form rules, the modules and the layout for every screen size, ready for the next app.
- **A first release for phones.** This needs signing keys and tests on real devices.

Smaller ideas and known problems are in the [GitHub issues](https://github.com/Eganathan/Dhanika-CMP/issues), where you can also report one.
