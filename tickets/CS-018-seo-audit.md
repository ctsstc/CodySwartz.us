---
id: CS-018
title: "SEO fixes from the audit"
status: todo
phase: quality
priority: high
size: S
depends_on: [CS-001]
created: 2026-11-30
---

## Why

The live page has no meta description, no canonical URL, no social card and no structured data, and there is no sitemap.

## Done when

- [ ] Title and meta description per page
- [ ] Canonical URLs
- [ ] Open Graph and Twitter card tags with an image
- [ ] JSON-LD: Person and ProfilePage, plus Organization if CS-009 lands on the LLC
- [ ] sitemap.xml and a robots.txt that points to it
- [ ] A real 404 page
- [ ] The existing Google Search Console verification keeps working after cutover

## Notes

Audit of the live site on 2026-11-30:

- The homepage has a title and nothing else: no description, canonical, `lang`, social tags or structured data.
- `robots.txt` is a bare `User-agent: *` with no rules and no sitemap line. `/sitemap.xml` is a 404.
- `/favicon.ico` answers 200 with a 1x1 GIF, so anything that asks for the default icon gets a blank.
- The old site under `/wp` is indexable and carries its own decade-old meta description, so it competes with the homepage for the same name search. Decide between `noindex`, a canonical strategy, or leaving it as an archive on purpose.
- Redirects are sound: http to https and www to apex are single 301s.
- Headings jump from `h1` to `h3`, and several list items are anchors with no `href`.
