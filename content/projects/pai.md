---
title: "pai - The Developer's Bag"
icon: "/img/pai/logo.svg"
date: 2026-12-25
description: "A small Go tool for one person's machine: environment variables in one file, saved commands, and what is holding your ports. In a terminal or a local web page. macOS and Linux."
tags: ["cli", "go", "developer-tools", "environment-variables", "productivity", "open-source"]
status: "in-progress"
ptype: "Command-line tool"
period: "2026"
github: "https://github.com/Eganathan/pai"
download: "https://github.com/Eganathan/pai/releases/latest"
source:
  visibility: "public"
  url: "https://github.com/Eganathan/pai"
  note: "Apache 2.0 licensed. Early."
stack:
  - group: "Tool"
    items: ["Go, standard library only"]
  - group: "Web page"
    items: ["Go net/http", "One embedded HTML file"]
  - group: "Distribution"
    items: ["GitHub Releases (macOS and Linux, amd64 and arm64)", "Shell install script that checks the download"]
flow:
  - "pai set TOKEN asks for the value, hidden, and keeps it in one file"
  - "pai run -- COMMAND gives the command your variables"
  - "pai cmd add saves a command; pai do runs it from anywhere"
  - "pai ports shows what is listening, and stops it when you ask"
  - "pai ui opens all of it in your browser"
---

*Pai* (பை) is Tamil for "bag". My tokens were spread over shell files, my commands over notes, and I kept looking up how to find what was using port 3000. pai is one small program for these.

## What it does

| Part | What you get |
|---|---|
| Variables | Names and values in one file. A value is asked for hidden, so it stays out of your shell history |
| Commands | A command saved with its folder, to run from anywhere |
| Ports | The port, the program and the folder it runs in, with a way to open or stop it |
| Page | The same three in your browser, on your own machine only |

## Coming in the next release

These are built and wait for a release after 0.2.0:

- **Encrypted backup.** Variables and commands in one file, locked with a passphrase. A lost passphrase cannot be recovered.
- **Clearer ports.** Search by port, program or folder, and a plain message when a program did not stop.
- **Names as [Keel](/keel/) writes them.** Keel points to a variable as `env:NAME`, and pai now takes that too.

## What to know first

- **The variables file is not encrypted.** Only your user can read it, but so can any program you run. Only the backup is encrypted.
- **The page can run commands as you.** It answers only on your machine and only through the link it prints, so do not share that link.
- **Windows is not supported.**
