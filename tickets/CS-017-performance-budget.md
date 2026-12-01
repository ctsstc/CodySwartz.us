---
id: CS-017
title: "Hold a perfect PageSpeed score"
status: todo
phase: quality
priority: high
size: S
depends_on: [CS-001]
created: 2026-11-30
---

## Why

People do check. Baseline on 2026-11-30 (Lighthouse, mobile, live site): Performance 100, Accessibility 89, Best Practices 100, SEO 92. The redesign adds content and must not lose the 100.

## Done when

- [ ] Performance, Accessibility, Best Practices and SEO all at 100 on mobile and desktop
- [ ] No render-blocking requests
- [ ] Images have explicit width and height
- [ ] Client JavaScript only where a feature needs it (baseline wastes 166 KiB of unused script)
