---
id: CS-022
title: "Analytics: replace the dead tag or go without"
status: done
phase: quality
priority: low
size: S
depends_on: [CS-002]
needs_cody: "Cody's call"
created: 2026-11-30
---

## Why

The Universal Analytics tag was removed because Google shut that product down in 2023. Nothing measures visits now.

## Done when

- [x] Decision: Cloudflare Web Analytics (cookie-free), another tool, or none

## Notes

2026-12-10: Cody chose Cloudflare Web Analytics. It sets no cookies, needs no consent banner, and works through one script without moving DNS or proxying the site, so it does not wait for the cutover (CS-023). The site is registered in the Cloudflare dashboard as `codyswartz.us`. `src/scripts/web-analytics.ts` loads the beacon only on that hostname, because the site token is tied to it, so previews, local builds and the Lighthouse job never request it.

It has no custom events, so it cannot say which links or cards get clicked. If that starts to matter, PostHog is the next step. The old site under `/wp` still carries the dead Universal Analytics tag.
