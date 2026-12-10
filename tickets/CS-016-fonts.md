---
id: CS-016
title: "Fonts: confirm licenses or switch, then load them well"
status: in-progress
phase: design
priority: medium
size: S
depends_on: []
needs_cody: "Whether web licenses exist for the two faces"
created: 2026-11-30
---

## Why

The repo bundles Avenir Next LT Pro and Founders Grotesk. Confirm the web licenses cover self-hosting from a public repo, or replace the faces. The CSS also points at .woff files that are not in the repo.

## Done when

- [ ] Licenses confirmed, or the fonts replaced with open or system faces
- [x] `font-display: swap` and a preload for the heading face
- [x] No references to missing files

## Notes

2026-12-01: every `@font-face` now has `font-display: swap`, and the page preloads `FoundersGrotesk-Bold.woff2`, the face the `h1` uses. Swap and the preload alone left the shift unchanged, so the font stacks now go through Arial fallback faces with `size-adjust` and ascent, descent and line gap overrides measured from the woff2 files against the page's own text. On a local build with slow 4G emulation, CLS went from 0.019 to 0 at 390 wide and from 0.011 to 0.002 at 1440 wide. The overrides need recomputing if a face changes, which matters for the license box above.

2026-12-10, after the redesign: the same three changes carry over to the new page. On a local build over an emulated slow 4G connection, the load-time layout shift went from 0.012 to 0.000 at 390 wide and from 0.009 to 0.002 at 1440 wide.
