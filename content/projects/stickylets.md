---
title: "Stickylets - Java Swing Sticky Notes App"
date: 2025-10-09
description: "A desktop sticky-notes app built from scratch with Java Swing and MySQL: a window per note, rich-text basics, search, a-z sort and a recycle bin with restore."
tags: ["java", "swing", "mysql", "jdbc", "desktop", "notes"]
status: "archived"
ptype: "Desktop app"
period: "2021"
github: "https://github.com/Eganathan/Stickylets"
source:
  visibility: "public"
  url: "https://github.com/Eganathan/Stickylets"
  note: "Archived. Demo video linked in the repository README."
stack:
  - group: "Language"
    items: ["Java"]
  - group: "UI"
    items: ["Java Swing"]
  - group: "Data"
    items: ["MySQL", "JDBC"]
languages:
  - { name: "Java", bytes: 39322 }
flow:
  - "Create a sticky note window on the desktop"
  - "Notes are saved to a local MySQL database over JDBC"
  - "Format with bold, italic and upper-case; search and sort the list"
  - "Deleting sends a note to the recycle bin, where it can be restored"
---

> **Archived.** The repository is archived on GitHub.

A desktop sticky-notes app inspired by the Windows one, written from scratch in Java: notes live in a MySQL database, each note opens in its own small window, and deleted notes go to a recycle bin before they are gone. It was the first application I built that felt truly fulfilling, back in the pre-AI era, when the whole job was connecting a database to a user interface by hand.

## Architecture

The app is a few Java classes (Swing, with MySQL for storage):

- **`Stickylets.java`:** the entry point.
- **`Notes.java`:** the main window (a `JFrame`) with the list of notes, a search field, an a-z sort, New Note and Recycle.
- **`Leafs.java`:** one window per note (`JTextPane` with a `StyledDocument`) with Bold, Italic and UPPERCASE buttons.
- **`DisabledNote.java`:** a trashed note, with Restore and Delete.
- **`TextChangeTemp.java` and `AttributeSaver.java`:** small callbacks and holders.
- **`DB.java`:** talks to MySQL over JDBC. The notes table has an `intrash` flag for the recycle bin.

## What it does

- **Notes in their own windows:** create a note, type in it, close it; the main window lists everything.
- **Rich text basics:** bold, italic and upper-case formatting, using Swing's styled document support.
- **Search and sort:** filter the list from a search field and sort it a-z.
- **Recycle bin:** deleting moves a note to the bin (a flag in the database); from there you can restore it or delete it for good.
- **Real persistence:** notes are stored in MySQL through plain JDBC queries.

## Honest notes

- It was a learning project. The database connection is hard-coded to a local MySQL instance, and the SQL is built by string concatenation, which I would not do today (use prepared statements).
- The repository is archived and has a demo video linked in its README.

## Why it matters to me

It taught the fundamentals that every later project rests on: modelling data, wiring a UI to storage, and handling the awkward edges such as deleting, restoring and searching.
