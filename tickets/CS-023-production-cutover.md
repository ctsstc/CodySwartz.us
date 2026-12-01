---
id: CS-023
title: "Production cutover to Cloudflare"
status: todo
phase: hosting
priority: medium
size: L
depends_on: [CS-002, CS-024, CS-025]
needs_cody: "Go-ahead and a maintenance window"
created: 2026-11-30
---

## Why

The live site is still the 2023 build served by the personal server, described there as interim until the Cloudflare static setup.

## Done when

- [ ] DNS zone on Cloudflare with every current record copied
- [ ] Non-HTTP and private hostnames left DNS-only
- [ ] Server certificates renew through the new DNS provider
- [ ] Server health checks updated for the new layout
- [ ] Apex serves the Worker build

## Notes

Coordinate with the server migration notes before touching DNS. Keep server details out of this public repo.
