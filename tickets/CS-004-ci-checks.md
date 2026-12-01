---
id: CS-004
title: "CI: build, typecheck, lint and a Lighthouse budget"
status: todo
phase: foundation
priority: medium
size: S
depends_on: [CS-001]
created: 2026-11-30
---

## Why

The scores this site is aiming for only hold if a pull request that drops them fails.

## Done when

- [ ] GitHub Actions workflow runs build, typecheck and lint on pull requests
- [ ] Lighthouse CI asserts the budget from CS-014 against the built site
