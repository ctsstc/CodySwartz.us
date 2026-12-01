---
id: CS-001
title: "Pick a framework and port the current page"
status: todo
phase: foundation
priority: high
size: M
depends_on: []
needs_cody: "Framework decision"
created: 2026-11-30
---

## Why

The site is one page on Next.js 12 and React 17 from 2022. Its pnpm lockfile no longer installs with current pnpm, so the tooling has to be rebuilt either way.

## Done when

- [ ] Framework chosen (recommendation: Astro, static output, no client JavaScript by default)
- [ ] Current page ported with no visual change, compared against the live site at phone and desktop widths
- [ ] `pnpm install` and `pnpm build` work on current Node and pnpm
- [ ] TypeScript, lint and format scripts in place

## Notes

Alternatives considered: Next.js 16 static export (stays in React, ships the React runtime for a static page) and plain HTML with Vite (no content model once the site grows).
