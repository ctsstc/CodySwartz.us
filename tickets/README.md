# Tickets

One Markdown file per work item. The frontmatter is the source of truth, so there is no index to keep in sync.

| Field | Values |
| --- | --- |
| `id` | `CS-NNN`, never reused |
| `status` | `todo`, `in-progress`, `blocked`, `done` |
| `phase` | `foundation`, `content`, `design`, `quality`, `hosting` |
| `priority` | `high`, `medium`, `low` |
| `size` | `S` under a day of agent time, `M` a few days, `L` a week or more |
| `depends_on` | ids that must be done first |
| `needs_cody` | present when the ticket waits on a decision or access |

List open work:

```bash
rg -l '^status: (todo|in-progress|blocked)' tickets
```

List what waits on a decision:

```bash
rg '^needs_cody:' tickets
```

> [!IMPORTANT]
> This repo is public. Server paths, addresses and anything else that only the server's own notes should hold stay out of tickets.
