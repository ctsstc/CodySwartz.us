# codyswartz.us

Cody Swartz's personal site. A static [Astro](https://astro.build/) build with no client JavaScript.

## Develop

Needs Node 22.23.4 or newer and pnpm.

```bash
pnpm install
```

```bash
pnpm dev
```

| Command | Does |
| --- | --- |
| `pnpm dev` | Dev server on http://localhost:4321 |
| `pnpm build` | Static build into `dist/` |
| `pnpm preview` | Serve the built `dist/` locally |
| `pnpm check` | Type-check `.astro` and TypeScript files |

## Layout

| Path | Holds |
| --- | --- |
| `src/pages/` | One `.astro` file per route |
| `src/components/` | Shared components |
| `src/styles/` | Global styles and Sass partials (colors, fonts, breakpoints) |
| `public/` | Files served as-is: fonts and images |
| `tickets/` | The backlog, one Markdown file per item. See [tickets/README.md](tickets/README.md). |
