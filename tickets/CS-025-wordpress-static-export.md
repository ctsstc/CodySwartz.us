---
id: CS-025
title: "Static export of the old WordPress site"
status: todo
phase: hosting
priority: medium
size: L
depends_on: [CS-026]
created: 2026-11-30
---

## Why

The old site at /wp is live WordPress, locked down to read-only. A static copy removes the last public PHP.

## Done when

- [ ] Every public post and page exported as static files
- [ ] Homepage paging works from pre-generated JSON
- [ ] Search dropped or replaced with a client-side index
- [ ] Feeds and query-string URLs redirect or resolve
- [ ] Public PHP switched off for the site

## Notes

The old theme's pages link `/favico.ico` at the site root (that spelling), so the export has to carry that file over.
