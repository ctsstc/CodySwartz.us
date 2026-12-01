---
id: CS-020
title: "Agent-facing endpoint: profile tools and lead capture"
status: todo
phase: quality
priority: low
size: M
depends_on: [CS-002, CS-021]
created: 2026-11-30
---

## Why

An MCP endpoint lets an assistant ask what Cody does, whether he is available, and pass along a request to talk, without a public inbox.

## Done when

- [ ] Remote MCP server on the Worker with read tools (profile, projects, availability)
- [ ] A contact-request tool that queues a lead and notifies Cody
- [ ] Rate limits and size limits on anything that writes

## Notes

Experimental. Decide after CS-021, since both need the same delivery path.
