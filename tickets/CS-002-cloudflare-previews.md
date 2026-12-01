---
id: CS-002
title: "Cloudflare Worker with per-branch previews"
status: todo
phase: foundation
priority: high
size: S
depends_on: [CS-001]
needs_cody: "Go-ahead to create the Worker in the personal Cloudflare account"
created: 2026-11-30
---

## Why

Changes should be visible on a real URL while they are being made. Nothing exists on Cloudflare for this site yet.

## Done when

- [ ] One Worker with static assets serves the build output
- [ ] `wrangler preview` gives each branch a stable preview URL
- [ ] Production traffic and DNS are untouched by this ticket

## Notes

Cloudflare now recommends Workers with static assets and Worker Previews over Pages for new projects. Needs Wrangler 4.135 or later.
