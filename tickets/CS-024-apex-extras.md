---
id: CS-024
title: "Carry over what else lives on the apex"
status: todo
phase: hosting
priority: medium
size: S
depends_on: []
needs_cody: "Decision on the coursework folders"
created: 2026-11-30
---

## Why

The server answers more than the homepage on codyswartz.us. Each path needs a home or a deliberate goodbye before cutover.

## Done when

- [ ] Unlisted download link keeps working (its path stays out of this repo)
- [ ] Icon files used by external alerts keep their URLs
- [ ] Existing redirects and the www redirect recreated
- [ ] Search Console verification file carried over
- [ ] Decision on the old coursework folders

## Notes

The unlisted download is just over the 25 MiB per-file limit for Workers static assets, so it cannot ship from `public/`. It stays on the server, or moves to R2, behind a redirect rule set in the Cloudflare dashboard. That also keeps its path out of this repo.
