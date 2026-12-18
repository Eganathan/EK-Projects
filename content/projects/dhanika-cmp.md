---
title: "Dhanika CMP - Know What Is Left to Spend"
icon: "/img/dhanika-cmp/logo.svg"
date: 2026-12-16
description: "A private money app for Android, iOS, desktop and the web from one Kotlin codebase. Shows what is left to spend this month and this week, keeps accounts, budgets and tags, and keeps your data on your device, or in a Google Sheet you own. Try it in a browser, or download it."
tags: ["budget", "finance", "privacy", "offline-first", "kotlin-multiplatform", "compose-multiplatform", "room", "android", "ios", "google-sheets"]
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
    items: ["Room 3.0.3 on SQLite, on every platform", "Sync through Google Apps Script in your own sheet, with Ktor 3.6", "JSON backups", "CSV import and export"]
  - group: "Phones"
    items: ["Glance widgets on Android", "WidgetKit widget on iOS", "App shortcuts, reminders and app lock"]
  - group: "Quality and publishing"
    items: ["Automated tests, including the sheet script run in Node", "GitHub Actions: one tag builds every platform", "GitHub Pages for the web version"]
languages:
  - { name: "Kotlin", bytes: 633169 }
  - { name: "Swift", bytes: 11049 }
  - { name: "JavaScript", bytes: 10506 }
actions:
  - label: "Try it in your browser"
    url: "https://dhanika.eknath.dev/"
    external: true
  - label: "Download for your device"
    url: "https://github.com/Eganathan/Dhanika-CMP/releases"
    external: true
  - label: "Source"
    url: "https://github.com/Eganathan/Dhanika-CMP"
    external: true
flow:
  - "Start with example data, set up your own, or restore a backup"
  - "Add a transaction: amount, category and account, and a note or tags if you like"
  - "It is saved in a database on your device. With a Google Sheet of your own connected, it goes there too, and nowhere else"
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

## Your own Google Sheet

Dhanika works without an account. To use the same data on your phone and your computer, connect a Google Sheet that belongs to you: Dhanika keeps a copy of your transactions, categories and accounts there, in plain tabs you can read and change.

- **Set up once, in four steps:** make a copy of the Dhanika sheet, deploy its script and copy its address, choose **Dhanika > Connect a device** and paste the address, then paste the code it shows into the app.
- **Sync** happens when you open or leave the app and a few seconds after a change, or when you press **Sync now**.
- **Nothing is lost** when a sync stops halfway or a device is offline: changes wait and go with the next sync.
- **No server of mine** is involved. The app talks to your sheet's script, and the script only answers with your secret key.

The setup and what to do when something goes wrong are in the [sheet guide](https://github.com/Eganathan/Dhanika-CMP/blob/master/sheet/README.md).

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
| Sync | Optional, only with a Google Sheet you own. A change made offline waits; two devices that both change the same row keep the later change. |
| Privacy | No account, no server of mine and no tracking. With a sheet connected, your data goes to that sheet and nowhere else. Reminders never show amounts. |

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

It is in daily development and not in any app store yet. A test release with files for every platform was built on 18 December 2026; this is how far each platform was tested:

| Platform | State |
| --- | --- |
| Web | Live, and tested the most |
| Android | Runs. Tested in an emulator: updating, app lock, reminders, adding transactions and budgets |
| iOS | Runs in iPhone and iPad simulators. App lock and reminders are not tested there yet |
| Desktop | Runs on a Mac. Windows and Linux installers are built, not tried yet |
| Sheet sync | Works in the browser with a real sheet. Not tried on phones yet |

## Honest notes

- Without a sheet, each device keeps its own data, and a backup moves it.
- The downloads aren't signed by Apple or Microsoft yet, so a Mac or Windows warns the first time; the release page says what to press. The iPhone file is for a jailbroken phone or to sign yourself.
- In a browser, clearing the site's data deletes your transactions, so save a backup.
- A limit is for one currency. Choosing another changes the symbol and converts nothing.
- On Android, the daily reminder comes between 8 and 9 in the evening, because the system may hold it back to save battery.

## What is next

Apart from a first look at the components, none of this exists yet. It is the plan, in no fixed order:

- **The components on [design.eknath.dev](https://design.eknath.dev/).** Each with a preview to play with and how it is used. An [early overview](https://design.eknath.dev/compose/) with the live gallery is there already.
- **A Compose Multiplatform template.** The form rules, the modules and the layout for every screen size, ready for the next app.
- **Google Play and the App Store.** The Android key and the release workflow are ready; next are the store listings and their reviews. How the releases are built is in [Compose Multiplatform Release with GitHub Actions](https://md.eknath.dev/posts/cmp/cmp-release-github-actions/).

Smaller ideas and known problems are in the [GitHub issues](https://github.com/Eganathan/Dhanika-CMP/issues), where you can also report one.
