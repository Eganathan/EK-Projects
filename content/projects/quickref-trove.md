---
title: "QRef: Trove"
icon: "/img/quickref/logo.svg"
date: 2026-12-07
description: "Talks, playlists, videos, fonts, palettes and tools made by other people, kept because they were useful. Every entry says why. Videos play on the page only after you press play."
tags: ["trove", "curation", "bookmarks", "hugo", "markdown", "quickref"]
status: "live"
ptype: "Static reference site (one area of QuickRef)"
period: "2026 – present"
github: "https://github.com/Eganathan/EK-quickRef"
website: "https://qref.eknath.dev/trove/"
source:
  visibility: "public"
  url: "https://github.com/Eganathan/EK-quickRef"
stack:
  - group: "Generator"
    items: ["Hugo", "Custom quickref theme (shared design system)"]
  - group: "Content"
    items: ["Markdown with front matter"]
  - group: "Frontend"
    items: ["Vanilla JavaScript (search, copy, area switch)", "CSS (responsive, print)"]
  - group: "Hosting"
    items: ["GitHub Actions to a static host"]
languages:
  - { name: "Markdown" }
  - { name: "Hugo templates" }
  - { name: "JavaScript" }
actions:
  - label: "Open the Trove"
    url: "https://qref.eknath.dev/trove/"
    external: true
flow:
  - "Add one Markdown file per entry: a link, a kind and the reason it is here"
  - "Videos and playlists name a YouTube id so they can play on the page"
  - "Hugo groups entries by kind and builds the list, search and tags"
  - "The player loads from YouTube only when a reader presses play"
---

A bookmark list gets long and then stops meaning anything. The Trove is the opposite: a short shelf of other people's work where every entry has to say why it is there. No reason, no entry.

## What an entry is

One small Markdown file with a link, a kind and a reason:

```text
refkind   channel, talk, video, playlist, article, tool, font, palette or collection
link      where it lives, on someone else's site
why       one or two sentences on why it is useful
tags      for example the speaker's name
video     optional: a YouTube id, to play it on the page
cta       optional: a second link, shown as the main button
```

Entries are grouped by kind. A talk, a playlist, a channel and a video all sit together under "Talks and videos".

## Privacy

A page with a video does not contact YouTube until you press play. Before that there is a plain button, and after it the player loads from YouTube's privacy-enhanced address.

## Why it is mine

I add entries myself, one at a time, as I find things worth keeping. I do not seed it with a list of popular links. The first entry is a Linux terminal video by the person who taught me to stay in the terminal, with a button to his open-source Tech Career Boost on GitHub.

## Where it stands

Live and small on purpose, with one entry so far. Links go stale: the playlist I added first had its videos made private within a day, so I took it out and kept the one video that still plays. That is why a check for dead links is on the list, along with related entries and a way to find an entry by its speaker.
