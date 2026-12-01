---
id: CS-029
title: "Remove the print-only contact block from the old resume page"
status: todo
phase: hosting
priority: low
size: S
depends_on: []
created: 2026-11-30
---

## Why

The resume page on the old site under `/wp` carries a contact block that only shows when printed, but it is in the page source for anything that fetches it. Cody is not worried about it, so this is tidy-up, not urgent.

## Done when

- [ ] The contact block is gone from the page source, or the page is retired
- [ ] The change survives the static export in CS-025

## Notes

If CS-025 lands first, drop the block during the export instead of editing the live WordPress.
