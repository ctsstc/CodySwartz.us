---
id: CS-015
title: "Accessibility and contrast pass"
status: done
phase: design
priority: high
size: S
depends_on: [CS-001]
created: 2026-11-30
---

## Why

Lighthouse accessibility is 89 on the live page. Section headings are light gray on white and links do not stand out.

## Done when

- [x] `lang` set on the html element
- [x] Heading levels descend in order
- [x] Touch targets at least 24 by 24 CSS pixels with spacing
- [x] Text and link contrast meet WCAG AA
- [x] Lighthouse accessibility at 100

## Notes

Carries over GitHub issue 13 on this repo.

2026-12-01: `lang="en"` was already on both pages. Section headings are now `h2` under the `h1`. List items with no URL are plain text instead of anchors without an `href`. Section links are 24 pixels tall. Heading gray `#ccc` to `#868686` (3.64:1 on white, 3:1 on the darkest mountain shade) with `font-weight: bold`, which renders the same face and makes the headings large text. Name orange `#ffa500` to `#db7e00` (3:1 on white). Local Lighthouse accessibility 100 on mobile and desktop for the home page and the 404 page. Home page performance, best practices and SEO stay at 100.
