---
title: "ConnectionApp (working title) - Connect Once, Stay Connected"
date: 2026-12-10
description: "A relationship app where people exchange connections, not values: share only the details you choose, see them stay up to date, and take them back when you decide. Built to value real connection when so many are artificial."
tags: ["connections", "contacts", "privacy", "rest-api", "auth", "android", "ci-cd", "full-stack"]
status: "in-progress"
ptype: "Concept (design stage)"
period: "2026 –"
source:
  visibility: "private"
  note: "The code is private. Design notes only so far; nothing is built yet."
flow:
  - "Connect: two people meet and connect once, by QR code or link"
  - "Share: each picks which details to share, live or as a snapshot, with an optional end date"
  - "Stay connected: a changed number reaches everyone it is shared with, and sharing can be stopped at any time"
draft: true
---

A phone number, a job or a link is only an attribute of a connection, and it can change without losing the connection. ConnectionApp is built around that idea: **connect once, stay connected.**

It exists to value real human connection in a time when so many connections are artificial: no feed, no follower counts, no streaks, no ads, and no selling of data.

## The core

Four things, and everything else has to earn its place against them.

| | Question it answers |
|---|---|
| **Identity** | Who am I? One profile, with each detail shareable on its own. |
| **Connection** | How are we related? Who, when, and how it started. |
| **Sharing** | Which part of myself do I share with you, and for how long? |
| **Time** | The connection lasts; what is shared can change, expire or be taken back. |

## Principles

- A person's connections belong to them, not to the app: they can take them out.
- People decide what they share, with whom, and for how long.
- The app gives evidence, never a verdict on whether someone is trustworthy.
- Nothing is built to keep people in the app longer.

## Where it starts

Only contact-like connections: two people connect, choose what to share, and the other side sees changes to live details. Introductions, small signals, status and the rest come later, only if the first part proves itself.

## Why it is also an engineering project

It is the base for a full product: a REST API, sign-in, mobile and web clients, an encryption layer and a CI/CD pipeline, built in the open as design notes and specs first. The code is kept private.
