---
id: CS-019
title: "AI discoverability: llms.txt and Markdown mirrors"
status: done
phase: quality
priority: medium
size: S
depends_on: [CS-012]
created: 2026-11-30
---

## Why

Assistants and AI search answer questions about people from what they can fetch cheaply. A plain-text summary makes the answer accurate.

## Done when

- [x] `/llms.txt` with a short profile, services and links
- [x] `/llms-full.txt` or per-page Markdown mirrors generated from the same content
- [x] robots.txt states a deliberate policy for AI crawlers

## Notes

2026-12-01, first pass:

- `/llms.txt` (`src/pages/llms.txt.ts`) has the name, the meta description as its summary, the intro paragraph, the profile links and a link to the Markdown mirror. It has no services section: positioning is open in CS-009, so the page says nothing about services and neither does this file.
- `/index.md` (`src/pages/index.md.ts`) mirrors the home page. Both endpoints and `index.astro` read `src/data/home.ts`, so a copy change lands in all three. The page head links to the mirror with `rel="alternate" type="text/markdown"`, as llmstxt.org suggests, and `public/_headers` sends a canonical `Link` header from the mirror to the home page.
- Neither file is in `sitemap.xml`. The sitemap lists canonical HTML pages, and the mirror is a copy of one.
- `robots.txt` ships the retrieval-only policy: search and user-initiated agents are allowed, training tokens are disallowed. `Google-Extended` also covers Gemini grounding, so disallowing it keeps the page out of Gemini answers grounded in Search as well as out of training. The other policy, retrieval and training, is written out in the pull request for Cody to choose.
- ByteDance publishes no crawler documentation, so `Bytespider` is listed from third-party reports.

2026-12-10, after the redesign: `/index.md` now mirrors the whole page. After the hero it renders Work, Journey, Community and Contact from `src/data/run.ts`, in the nav's order from `src/data/sections.ts`. The one-line intro under each section heading is not mirrored, because that copy is written in the components and not in the data.

2026-12-10: Cody chose retrieval only. Search and assistant lookups are allowed, and training crawlers are blocked.
