---
id: CS-001
title: "Pick a framework and port the current page"
status: done
phase: foundation
priority: high
size: M
depends_on: []
created: 2026-11-30
---

## Why

The site is one page on Next.js 12 and React 17 from 2022. Its pnpm lockfile no longer installs with current pnpm, so the tooling has to be rebuilt either way.

## Done when

- [x] Framework chosen: Astro 7, static output, no client JavaScript
- [x] Current page ported with no visual change, compared against a build of the old code at ten widths from 360 to 1920 pixels
- [x] `pnpm install` and `pnpm build` work on current Node and pnpm
- [x] Type-check script in place (`pnpm check`); lint and format move to CS-004

## Notes

Alternatives considered: Next.js 16 static export (stays in React, ships the React runtime for a static page) and plain HTML with Vite (no content model once the site grows).
