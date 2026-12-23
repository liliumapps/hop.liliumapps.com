---
title: Views
label: Views
description: Change the numbered tabs, and make views of your own from files or a search.
---

A repo opens with four views: **1** Changes, **2** Files, **3** Log, and **4**
Search. More are ready when you want them, with **^v**:

| View | Shows |
| --- | --- |
| Docs | Markdown and other text documents |
| Recent | Files by when they last changed |
| Configs | Settings files: TOML, YAML, Makefiles, and so on |
| Data | JSON, CSV, logs, and databases |
| Tests | Test files |
| Assets | Pictures and PDFs |

## Choose the tabs

In `^k`, **Configure the top bar everywhere** changes the tabs for every repo, and
**Configure this project's top bar** for one. Or set them:

```toml
views = ["changes", "files", "docs", "search"]
```

There's room for nine.

## Make one {#custom}

From files:

```toml
[[view]]
id      = "specs"
name    = "Specs"
include = ["docs/**/*.md", "AGENTS.md"]
repos   = ["~/work/**"]
bar     = true
```

From a search:

```toml
[[view]]
id    = "todos"
name  = "TODOs"
kind  = "grep"
query = "TODO|FIXME"
regex = true
```

| Field | Means |
| --- | --- |
| `id` | Required. `hop --view specs` opens it |
| `name` | What the tab says |
| `kind` | `files` or `grep` |
| `bar` | Put it in the tabs; otherwise it's in `^v` |
| `hide_empty` | Leave the tab out when no file matches |
| `repos`, `exclude_repos` | Which repos have it, by name or path |
| `detect` | Only where one of these files or folders exists |
| `include`, `exclude` | Which files, for `files` |
| `layout`, `sort` | `tree` or `flat`; `tree`, `name`, or `recent` |
| `preview` | `rendered` or `raw` |
| `show_ignored`, `follow` | Show ignored files; follow the end of the file |
| `query`, `regex` | What to search for, for `grep` |

Use the id of one of hop's own views to change it. A project can
[carry its own](/docs/projects/).
