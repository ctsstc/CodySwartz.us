# codyswartz.us

Cody Swartz's personal site. A static [Astro](https://astro.build/) build with no client JavaScript.

## Develop

Needs Node 22.23.4 or newer and [Bun](https://bun.sh/) 1.4.4 or newer. Bun installs the dependencies and runs the scripts. Astro itself still runs on Node. Older Bun versions cannot read `bun.lock`, and [.tool-versions](.tool-versions) selects the right one under asdf.

```bash
bun install
```

```bash
bun run dev
```

| Command | Does |
| --- | --- |
| `bun run dev` | Dev server on http://localhost:4321 |
| `bun run build` | Static build into `dist/` |
| `bun run preview` | Serve the built `dist/` locally |
| `bun run check` | Type-check `.astro` and TypeScript files |
| `bun run lint` | Lint with Biome |
| `bun run format` | Format with Prettier (`format:check` only reports) |

Keep the `run` in `bun run build`. A bare `bun build` is Bun's own bundler, not the Astro build.

## Deploys and previews

The site is a Cloudflare Worker that serves `dist/` as static assets. [wrangler.jsonc](wrangler.jsonc) holds the whole configuration, and there is no Worker script.

With the repo connected under Workers Builds, Cloudflare does the rest:

| Push to | Runs | Result |
| --- | --- | --- |
| `master` | `bun run build`, then `npx wrangler deploy` | Production deploy |
| Any other branch | `bun run build`, then `npx wrangler preview` | A preview URL for that branch, posted on its pull request |

To put up a preview by hand from a signed-in machine:

```bash
bun run build && bunx wrangler preview
```

> [!NOTE]
> Preview URLs on `workers.dev` are public but unlisted, and Cloudflare marks them `noindex`. The production `workers.dev` address is off (`workers_dev: false`), so a production deploy is not reachable until the custom domain is attached.

## Layout

| Path | Holds |
| --- | --- |
| `src/pages/` | One `.astro` file per route |
| `src/components/` | Shared components |
| `src/styles/` | Global styles and Sass partials (colors, fonts, breakpoints) |
| `public/` | Files served as-is: fonts and images |
| `tickets/` | The backlog, one Markdown file per item. See [tickets/README.md](tickets/README.md). |
