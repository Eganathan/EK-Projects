---
title: "ConnectionApp (working title) - Connect Once, Stay Connected"
date: 2026-12-10
description: "A relationship app where people exchange connections, not values: share only the details you choose, see them stay up to date, and take them back when you decide. Built to value real connection when so many are artificial. Full design notes, open to anyone."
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
---

A phone number, a job or a link is only an attribute of a connection, and it can change without losing the connection. ConnectionApp is built around that idea: **connect once, stay connected.**

It exists to value real human connection in a time when so many connections are artificial: no feed, no follower counts, no streaks, no ads, and no selling of data. These are design notes, not a finished spec, and nothing is built yet. The idea is open: take any of it and use it.

## The core

Four things, and every new part has to earn its place against them.

| | Question it answers |
|---|---|
| **Identity** | Who am I? One profile, with each detail shareable on its own. |
| **Connection** | How are we related? Who, when, and how it started. |
| **Sharing** | Which part of myself do I share with you, and for how long? |
| **Time** | The connection lasts; what is shared can change, expire or be taken back. |

Everything else (introductions, small signals, trust evidence, status, projects, roles, links) hangs off these four.

## Principles

1. It exists to strengthen real human connections, not to manufacture engagement.
2. It respects people's time: it should get more useful without asking for more screen time.
3. It does not sell relationships or data, and there are no ads.
4. It does not turn people into content: no feed, no follower counts, no streaks, no engagement scores.
5. People decide what they share, with whom, and for how long.
6. **A person's connections belong to them**, not to the app: exportable, and not held hostage if the company stops.
7. **Nobody's details are passed on without their say.** An introduction is a request the introduced person accepts.
8. The app gives evidence, never a verdict. It never says a person is trustworthy.
9. The business serves the product, not the other way round. Users are the customers.

The test for any feature: does it help two people understand, maintain or use a real connection? If its main purpose is to make people spend more time in the app, leave it out.

## The model

### Identity
One canonical profile owned by the person. Each field (phone, email, WhatsApp, links, location, birthday, company) is shareable on its own. Links, projects and roles are later just more fields, not separate products.

### Connection
A link between two identities. It holds the created date, how it started (QR code, link, or an introduction), a circle or relationship label (a default for sharing, not a rigid permission) and the last interaction. Both sides own their half of it.

### Share
What one side lets the other see. For each field there are only two settings:

- **mode:** *snapshot* (the other side keeps what they were given) or *live* (they see updates);
- **expiry:** an optional date.

Four familiar names come out of those two settings:

| Name | In this model |
|---|---|
| One-time | snapshot |
| Temporary | live, with an expiry |
| Live | live, no expiry |
| Until revoked | live, no expiry (revoke at any time) |

A circle only suggests defaults ("Friends usually see phone and birthday; share these with Arun?"). The person can still choose field by field. The receiver does not see a "snapshot" or "live" label, because it adds social judgement for no benefit.

### Introduction (later)
A shares B with C. C receives B marked "introduced by A". **B must accept** before C sees anything, or B must have said in advance that introductions are fine. The path (C to A to B) is kept, so the network grows from real introductions.

## Awkward cases to settle

- **Revoking** stops future live updates. It cannot make someone forget what they already saw or kept as a snapshot, and the product should say so.
- **A live field changes while the other side is offline:** they get the new value the next time they sync. What do they see until then?
- **Expiry:** at the end, does the field disappear, or does the last value stay as a snapshot?
- **An introduction accepted, then the person changes their mind:** treated as any other revoke.
- **Deleting an account:** what the other side keeps, and what the connection looks like afterwards.
- **Blocking** also stops signals and any new introductions.

## Trust: evidence, not a score

There is no number. The app shows signals the person can weigh: phone verified, connected since, how many shared connections, connected through whom, and network distance (capped at two or three hops). More connections does not mean more trustworthy.

Four different things are easy to mix up:

1. **Identity confidence:** is this really Arun?
2. **Network confidence:** do people I know connect with Arun?
3. **Relationship trust:** how much do I trust Arun? The person decides.
4. **Information access:** what will I let Arun know? The person decides.

The app can help with 1 and 2, can support 3, and leaves 4 entirely to the user. One privacy catch: "connected to 3 people you know" reveals who else someone knows, so it has to be opt-in per person.

## Small interactions (later)

A tiny touch such as a wave, thanks or thinking of you. It never demands a reply and needs no conversation. Which ones are available can depend on the relationship. It needs mute, block and a rate limit from the start, and nothing sexualised as a default action. Status text with an expiry (an hour, today, a week) fits here: context about a person, with no views and no likes.

## Where it starts

Only contact-like connections, then build outward. Two people connect (QR code or link). Each picks which fields to share, live or snapshot, with an optional expiry. Later they can release more. The other side sees only what was shared, and sees changes only for live fields.

- **Live sharing is in the first version.** It is the main reason to use the app: a friend changes their number and your contact stays right.
- **Encryption is a separate layer on top.** The server is built as a blind relay of opaque payloads so the layer slots in without redesign.
- **Left out of the start:** introductions, signals, status, trust evidence, projects and roles, circles.

If it feels good between a hundred real people, build outward.

## Open questions and risks

1. **Live sharing means a server holds people's details.** Who can read them, and whether end-to-end encryption is worth giving up server-side search and the graph.
2. **Cold start:** a network only helps once your people are on it. One concrete way in, for example a conference where everyone connects in ten seconds with a QR code.
3. **Staying correct in the phone's own contacts:** pushing updates into the native contacts app is what makes the promise real, and it needs the contacts permission on both platforms.
4. **Law:** storing other people's contact details brings in data-protection rules such as India's DPDP Act and the GDPR. Consent for introductions is part of the answer.
5. **Running cost over years:** servers, support and abuse handling cost money even with a principled model.
6. **Scope creep:** the temptation to be a link page, a professional network, a contacts app and a CRM all at once. The proposition is one line: *Connect once. Stay connected.*

## Not decided

Backend and stack (after the entities and privacy rules are solid), name and brand, pricing (a free tier then a modest subscription was the direction), and whether organisations ever come in.

## Why it is also an engineering project

It is the base for a full product: a REST API, sign-in, mobile and web clients, an encryption layer and a CI/CD pipeline, built in the open as design notes and specs first. The code is kept private.
