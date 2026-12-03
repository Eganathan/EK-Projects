---
title: "Tanto-Cashier-Tool"
date: 2018-09-06
description: "A basic simple Python application that was developed for solving a real-world restaurant cashier problem in Auroville"
tags: ["python", "tkinter", "tools", "pre-gpt-era"]
status: "archived"
github: "https://github.com/Eganathan/Tanto-Srima-Cashier-Tool"
ptype: "Desktop tool"
period: "2018"
source:
  visibility: "public"
  url: "https://github.com/Eganathan/Tanto-Srima-Cashier-Tool"
stack:
  - group: "Language"
    items: ["Python"]
  - group: "UI"
    items: ["Tkinter"]
languages:
  - { name: "Python", bytes: 5723 }
flow:
  - "Cashier enters the bill"
  - "Picks the customer type: resident, volunteer or outsider"
  - "Tool applies the matching discount or tax rule"
  - "Shows the final amount to charge"
---
In 2018 I was working in a restaurant in Auroville, where the price a guest paid depended on who they were: residents got a discount, volunteers got a smaller one, and outsiders paid extra tax. Doing that arithmetic by hand during a rush was slow and error-prone, so I wrote a small Python tool for the cashier.

## Architecture

```text
Single Python file (Tkinter GUI, no dependencies beyond the standard library)
 ├── Price entry field ── Enter / buttons ──▶ add or subtract from a running bill
 ├── Calculate ──▶ shows two results from the same total
 │                   • total with 5% tax        (the outsider price)
 │                   • total less 20%           (the resident price)
 ├── Running "today's sale" total across bills
 ├── Reset for the next customer
 └── Keyboard shortcuts window (add, subtract and calculate without the mouse)
```

## What it does

- Add item prices one at a time and subtract mistakes, watching the running total.
- Press Calculate to see both the taxed and the discounted totals at once, so the cashier reads out whichever applies.
- Keeps a running total of the day's sales and resets cleanly between customers.
- Works from the keyboard, which matters when a queue is waiting.

## Honest notes

- The README describes three rules (residents -20%, volunteers -10%, outsiders +5%). The code in the repository implements the 20% and 5% cases; the volunteer rate is not in this beta.
- It is a single-file beta and was never packaged beyond an `.ico` and a script. It was built before AI assistants existed, which is part of why I kept it: it is a plain example of solving a real problem with a few hours and a standard library.
