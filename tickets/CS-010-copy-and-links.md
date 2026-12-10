---
id: CS-010
title: "Update the intro copy and links"
status: in-progress
phase: content
priority: medium
size: S
depends_on: [CS-009]
created: 2026-11-30
---

## Why

The intro paragraph and several links are stale, and some list items are not links at all.

## Done when

- [ ] Intro rewritten to match CS-009
- [ ] Every list item either links somewhere or is removed

## Notes

Carries over GitHub issue 12 on this repo.

2026-12-01: the draft PR applies the most conservative intro (same facts and order, "I am currently working" reworded) and keeps the three link-less items as plain text. The other intro options and a per-item proposal for the plain text items are in the PR body. Both boxes stay open until CS-009 settles the positioning and Cody picks the options.

Link check on 2026-12-01 with `curl -sI`: every URL answers. `upte.ch` gave a 301 to `www.uptechstudio.com`, so the link now points there. LinkedIn answers `HEAD` with 405 and a `GET` with a 301 to the same profile without the trailing slash, so it stays.

Any new intro has to wrap to the same number of lines in Avenir, in the adjusted fallback and in plain Arial (CI's Linux Chrome behaves like plain Arial, which suggests the `local()` fallback does not match there). The body centers the page vertically, so one extra line after the font swap moves everything, and the desktop CLS budget of 0.01 fails.

2026-12-10: Cody approved the applied intro wording for now, and chose to keep the three items without links ("Happy Hour", "EZ Menu & Delivery" and "Escape this continent") as plain text. The first box stays open until CS-009 settles the positioning.

2026-12-10: the hero lists were refreshed with current work. "What I'm Working On" is now Uptech Studio, Cornerstone Pizza, The YardStand and Gridcore (coming soon, no link). Deschutes Tech Guild joins the social list. "Side Projects & Dreams" is now the Pebble AeroPress Timer, the Cube Rule Oracle and Kumoricon. "Discord Chat with Logic Happens", "Happy Hour" and "EZ Menu & Delivery" were dropped. Two items still have no link: Gridcore, until it is released, and "Escape this continent".
