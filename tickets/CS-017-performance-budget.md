---
id: CS-017
title: "Hold a perfect PageSpeed score"
status: in-progress
phase: quality
priority: high
size: S
depends_on: [CS-001]
created: 2026-11-30
---

## Why

People do check. Baseline on 2026-11-30 (Lighthouse, mobile, live site): Performance 100, Accessibility 89, Best Practices 100, SEO 92. The redesign adds content and must not lose the 100.

## Done when

- [ ] Performance, Accessibility, Best Practices and SEO all at 100 on mobile and desktop
- [ ] No render-blocking requests
- [x] Images have explicit width and height
- [ ] Client JavaScript only where a feature needs it (baseline wastes 166 KiB of unused script)

## Notes

First Cloudflare preview on 2026-12-01 (Lighthouse, mobile): Performance 94, Accessibility 89, Best Practices 100. The lost points are layout shift, CLS 0.146. A layout-shift trace on the preview shows two moves:

- 0.144 when `snowboarder.svg` arrives. The `<img>` has no `width` and `height`, so on narrow screens the links column under it is pushed down.
- 0.018 when the web fonts arrive (CS-016).

A local server hides both because everything loads before first paint. SEO reads low on every preview because Cloudflare serves them with `noindex`, so score SEO on production or a local build.

2026-12-01: the snowboarder `<img>` now has `width` and `height` from its viewBox, with `height: auto` in CSS. On a local build with slow 4G emulation, mobile CLS went from 0.163 to 0.019 (Lighthouse mobile 0.146 to 0.000, performance 94 to 100). What remains is the web font swap (CS-016): 0.018 at 390 wide and 0.011 at 1440 wide. The `mountains.svg` background causes no shift, since CSS backgrounds take no layout space.
