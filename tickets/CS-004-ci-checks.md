---
id: CS-004
title: "CI: build, typecheck, lint and a Lighthouse budget"
status: in-progress
phase: foundation
priority: medium
size: S
depends_on: [CS-001]
created: 2026-11-30
---

## Why

The scores this site is aiming for only hold if a pull request that drops them fails.

## Done when

- [x] GitHub Actions workflow runs build, typecheck and lint on pull requests
- [ ] Lighthouse CI asserts the budget from CS-014 against the built site

## Notes

`.github/workflows/ci.yml` runs on every pull request, whatever its base, and on pushes to `master`. After `bun install --frozen-lockfile` it runs `bun run format:check`, `bun run lint`, `bun run check` and `bun run build`. Each check runs even when an earlier one fails.

Prettier with `prettier-plugin-astro` formats, because of the candidates it alone formats the `<style lang="scss">` blocks inside `.astro` files. Biome lints (`--error-on-warnings`) with its full Astro support turned on. Biome's formatter skips those Sass blocks, and ESLint with `eslint-plugin-astro` would add about 110 packages for no extra coverage. Nothing lints the Sass yet; Stylelint would.
