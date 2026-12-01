---
id: CS-026
title: "Archive the WordPress source privately"
status: in-progress
phase: hosting
priority: high
size: S
depends_on: []
needs_cody: "Whether to refresh the encrypted database dump now"
created: 2026-11-30
---

## Why

The current WordPress state has no git history and one off-server copy. The custom theme is the only place that work exists.

## Done when

- [x] Private repo holding the custom theme, the must-use plugins and the uploads (created 2026-11-30)
- [ ] Fresh database dump and files tarball stored off the server, encrypted
- [x] Restore steps written down (in that repo's README)

## Notes

Private because the database carries commenter emails and password hashes, and the theme was never reviewed for publication.
