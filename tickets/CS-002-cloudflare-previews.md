---
id: CS-002
title: "Cloudflare Worker with per-branch previews"
status: in-progress
phase: foundation
priority: high
size: S
depends_on: [CS-001]
needs_cody: "The Worker is created on the Cloudflare side as part of the server work, not from this repo"
created: 2026-11-30
---

## Why

Changes should be visible on a real URL while they are being made. Nothing exists on Cloudflare for this site yet.

## Done when

- [x] Worker configuration for static assets in `wrangler.jsonc`, validated with `wrangler deploy --dry-run`
- [ ] The Worker exists in the Cloudflare account
- [ ] `wrangler preview` gives each branch a stable preview URL
- [ ] Production traffic and DNS are untouched by this ticket

## Notes

Cloudflare now recommends Workers with static assets and Worker Previews over Pages for new projects. Needs Wrangler 4.135 or later.
