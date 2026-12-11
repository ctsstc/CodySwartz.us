---
id: CS-018
title: "SEO fixes from the audit"
status: in-progress
phase: quality
priority: high
size: S
depends_on: [CS-001]
created: 2026-11-30
---

## Why

The live page has no meta description, no canonical URL, no social card and no structured data, and there is no sitemap.

## Done when

- [x] Title and meta description per page
- [x] Canonical URLs
- [x] Open Graph and Twitter card tags with an image
- [x] JSON-LD: Person and ProfilePage, plus Organization if CS-009 lands on the LLC
- [x] sitemap.xml and a robots.txt that points to it
- [x] A real 404 page
- [ ] The existing Google Search Console verification keeps working after cutover

## Notes

Audit of the live site on 2026-11-30:

- The homepage has a title and nothing else: no description, canonical, `lang`, social tags or structured data.
- `robots.txt` is a bare `User-agent: *` with no rules and no sitemap line. `/sitemap.xml` is a 404.
- `/favicon.ico` answers 200 with a 1x1 GIF, so anything that asks for the default icon gets a blank.
- The old site under `/wp` is indexable and carries its own decade-old meta description, so it competes with the homepage for the same name search. Decide between `noindex`, a canonical strategy, or leaving it as an archive on purpose.
- Redirects are sound: http to https and www to apex are single 301s.
- Headings jump from `h1` to `h3`, and several list items are anchors with no `href`.

2026-12-01, SEO head layer:

- The homepage has a title, a proposed meta description, a canonical URL built from Astro's `site`, Open Graph and Twitter card tags, and `ProfilePage` JSON-LD whose `mainEntity` is the `Person` with the LinkedIn, GitHub and StackOverflow links as `sameAs`. No `Organization` while CS-009 is open, so the JSON-LD box covers Person and ProfilePage only.
- The social card is `public/images/og-image.png` (2400 by 1260 in full color, 167 KB), built by `scripts/og-image.sh` from the page artwork in Arial Bold.
- `/sitemap.xml` is a static endpoint, `src/pages/sitemap.xml.ts`, lighter than `@astrojs/sitemap` for one page and served at the path Search Console expects. Add new pages to its list.
- `src/pages/404.astro` is served for missing paths through `not_found_handling` in `wrangler.jsonc`.
- Local Lighthouse: mobile 100 / 89 / 100 / 100, desktop 100 / 89 / 100 / 100. Accessibility is CS-015.

2026-12-10, after the redesign: the head, sitemap, robots file and 404 page carry over to the new page. Local Lighthouse on the redesigned page: SEO goes from 91 to 100, with performance 100, accessibility 94 and best practices 100 on mobile and desktop. Accessibility is CS-015.

2026-12-10: Cody approved the proposed title and description for now.
