---
title: "Hopper - Short Links in Your Own Google Sheet"
date: 2026-12-09
description: "Short links on your own domain, kept in a Google Sheet. A static site forwards, one Google script reads and writes, and only your Google account can change anything. Open source."
tags: ["short-links", "google-apps-script", "google-sheets", "github-pages", "javascript", "open-source"]
status: "live"
ptype: "Web app you host yourself"
period: "2026"
github: "https://github.com/Eganathan/hopper"
website: "https://hop.eknath.dev/"
source:
  visibility: "public"
  url: "https://github.com/Eganathan/hopper"
  note: "MIT licensed. Replaces an earlier Kotlin version that kept its links in a file."
stack:
  - group: "Site"
    items: ["Plain HTML, CSS and JavaScript, no build step", "GitHub Pages, published by GitHub Actions"]
  - group: "Data and logic"
    items: ["Google Apps Script, deployed twice", "Google Sheets"]
  - group: "Quality"
    items: ["Node test runner, running the real script against an imitation of Google"]
languages:
  - { name: "HTML", bytes: 20940 }
  - { name: "JavaScript", bytes: 26168 }
  - { name: "CSS", bytes: 6152 }
actions:
  - label: "Set up your own"
    url: "https://github.com/Eganathan/hopper#set-up-your-own"
    external: true
  - label: "Source"
    url: "https://github.com/Eganathan/hopper"
    external: true
flow:
  - "A visitor opens yoursite/talk and the page asks your script where it goes"
  - "The public script answers for that one code, and can only read"
  - "You add and change links on an admin page that Google serves to your account alone"
  - "The device remembers what it has seen, so a repeat visit does not wait"
---

I wanted short links for talks and notes that I could change later. My first version kept them in a file in the repository, which meant a commit for every link, and in the end I did not use it. Hopper keeps them in a Google Sheet.

## What it looks like

A visitor who opens the bare address can type a code or pick a public link.

![The Hopper home page: a box to type a code, and a list of public links](/img/hopper/home.webp)

The owner adds, edits and deletes links on a page that Google serves, with a QR button for slides.

![The admin page: a form to add a link, and saved links with copy, edit, delete and QR buttons](/img/hopper/admin.webp)

## How it fits together

{{< tool name="diagram" title="The parts of Hopper" direction="lr" caption="One Google script, deployed twice. The public address only reads; the admin page opens only for the owner." >}}
Visitor -> Site: opens /talk
Site -> Public script: where does talk go?
Public script -> Sheet: read only
Owner -> Admin page: signed in to Google
Admin page -> Sheet: add, edit, delete
{{< /tool >}}

## Decisions

The choices that shaped it are these.

| Decision | Why | Cost |
|---|---|---|
| A Google Sheet as the database | Anyone can read and fix it, and there is nothing to run | Google takes a few seconds to answer |
| The public script only reads | A visitor has nothing to attack that writes | The admin page lives on a Google address |
| Google signs the owner in | No password of its own to store, guess or leak | It depends on that account's two-step sign-in |
| No copy of the links on the site | The full list stays private, and edits apply at once | A first visit waits for Google |

I built a password sign-in first, with two-step codes and attempt limits. Moving the admin page behind Google removed all of it, which was the better answer.

## Where it stands

My own copy runs at [hop.eknath.dev](https://hop.eknath.dev/). The setup guide has not yet been followed by someone starting from nothing, so expect a rough edge there.
