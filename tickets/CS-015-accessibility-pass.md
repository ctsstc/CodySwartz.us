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
- [x] Text and link contrast meet WCAG AA, apart from the orange name highlight
- [x] Lighthouse accessibility at 100

## Notes

Carries over GitHub issue 13 on this repo.

2026-12-01: `lang="en"` was already on both pages. Section headings are now `h2` under the `h1`. List items with no URL are plain text instead of anchors without an `href`. Section links are 24 pixels tall. Heading gray `#ccc` to `#868686` (3.64:1 on white, 3:1 on the darkest mountain shade) with `font-weight: bold`, which renders the same face and makes the headings large text. Local Lighthouse accessibility 100 on mobile and desktop for the home page and the 404 page. Home page performance, best practices and SEO stay at 100.

2026-12-07: The name highlight and the link hover keep `orange`. It is 1.97:1 on white, under the 3:1 that large text needs, and it stays because orange is the site's signature colour. Lighthouse still scores 100: the mountain background image means its contrast audit cannot judge any text on the page, so contrast here is checked by hand.

2026-12-10, after the redesign: the hero still renders its link lists with the old component, and those lists were the new page's only two Lighthouse accessibility failures, heading order and target size. The same four fixes clear both: local Lighthouse accessibility goes from 94 to 100 on mobile and desktop, and it reports nothing in the new sections.
