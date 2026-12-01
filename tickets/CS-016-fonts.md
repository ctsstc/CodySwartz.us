---
id: CS-016
title: "Fonts: confirm licences or switch, then load them well"
status: todo
phase: design
priority: medium
size: S
depends_on: []
needs_cody: "Whether web licences exist for the two faces"
created: 2026-11-30
---

## Why

The repo bundles Avenir Next LT Pro and Founders Grotesk. Confirm the web licences cover self-hosting from a public repo, or replace the faces. The CSS also points at .woff files that are not in the repo.

## Done when

- [ ] Licences confirmed, or the fonts replaced with open or system faces
- [ ] `font-display: swap` and a preload for the heading face
- [ ] No references to missing files
