---
id: CS-002
title: "Cloudflare Worker with per-branch previews"
status: done
phase: foundation
priority: high
size: S
depends_on: [CS-001]
created: 2026-11-30
---

## Why

Changes should be visible on a real URL while they are being made. Nothing exists on Cloudflare for this site yet.

## Done when

- [x] Worker configuration for static assets in `wrangler.jsonc`, validated with `wrangler deploy --dry-run`
- [x] The Worker exists in the Cloudflare account
- [x] `wrangler preview` gives each branch a stable preview URL
- [x] Production traffic and DNS are untouched by this ticket

## Notes

Cloudflare now recommends Workers with static assets and Worker Previews over Pages for new projects. Needs Wrangler 4.135 or later.

A Preview only gets a URL once a Preview host is on for the Worker. `preview_urls` in `wrangler.jsonc` reaches the Worker through a production `wrangler deploy`, so before the first one the switch is under the Worker's Domains tab in the dashboard. Until it is on, the build passes and its log says the Preview has no active URLs.
