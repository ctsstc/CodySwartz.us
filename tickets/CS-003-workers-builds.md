---
id: CS-003
title: "Connect the repo to Workers Builds"
status: done
phase: foundation
priority: medium
size: S
depends_on: [CS-002]
created: 2026-11-30
---

## Why

With the repo connected, every pull request gets its preview URL posted as a comment without anyone running a command.

## Done when

- [x] Repo connected under Workers Builds with preview builds enabled
- [x] A test pull request receives a preview comment

## Notes

The comment can lag well behind the build. On the first preview pull request it arrived about 85 minutes after the build passed, with no new build in between. The preview URL is also in the build log as soon as the build finishes.
