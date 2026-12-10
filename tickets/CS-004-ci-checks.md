---
id: CS-004
title: "CI: build, typecheck, lint and a Lighthouse budget"
status: done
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
- [x] Lighthouse CI asserts the budget from CS-017 against the built site

## Notes

`.github/workflows/ci.yml` runs on every pull request, whatever its base, and on pushes to `master`. After `bun install --frozen-lockfile` it runs `bun run format:check`, `bun run lint`, `bun run check` and `bun run build`. Each check runs even when an earlier one fails.

Prettier with `prettier-plugin-astro` formats, because of the candidates it alone formats the `<style lang="scss">` blocks inside `.astro` files. Biome lints (`--error-on-warnings`) with its full Astro support turned on. Biome's formatter skips those Sass blocks, and ESLint with `eslint-plugin-astro` would add about 110 packages for no extra coverage. Nothing lints the Sass yet; Stylelint would.

2026-12-01: a second job, `lighthouse`, builds the site and runs Lighthouse CI (`@lhci/cli` 0.16.1 through `bunx`, so it adds nothing to the lockfile) on `dist/` with `lighthouserc.json`. It audits only `/index.html`, since the 404 page is `noindex` and would fail SEO. Three runs each for mobile and the desktop preset; the median must score 100 in all four categories, keep CLS at or under 0.01 and list no render-blocking requests. Reports stay on the filesystem and are kept as a 14 day workflow artifact. Run it locally with `bun run lighthouse:mobile` and `bun run lighthouse:desktop` after a build.

On GitHub's runners the first mobile run is the slow one: Chrome starts cold and shows up to 450 ms of total blocking time on a page with no script. Two job runs scored mobile performance 99, 100, 100 and 89, 100, 100, and desktop 100 in all six. The median run absorbs that cold start. Lowering the floor to 0.95 would hide a real regression.

2026-12-10, after the redesign: both jobs carry over to the new page. Prettier reformatted eleven of its files with a byte-identical build, Biome's one finding was a pine graphic missing `aria-hidden`, and the Lighthouse job needed the stylesheet inlined (CS-017).

2026-12-10, first runs on the redesigned page: the performance score is now judged by the best of its three runs, not the median. Five `lighthouse` jobs ran on GitHub's runners. Desktop scored 100 in all fifteen runs. Mobile scored 79, 92, 100, 75 and 84 on the cold first run, and one job also had a slow second run (93), so its median missed 100 and the job failed. Every miss was total blocking time, between 314 and 1,393 ms, on a page whose paint times and layout shift did not move. With the median, about one job in five fails for no change in the code. A real regression lowers every run, so the best run still has to be 100. Accessibility, best practices, SEO, layout shift and render-blocking requests stay on the median.
