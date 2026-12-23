---
title: Search text
label: Search
description: Search one repo or a whole folder of them, with each match in view.
---

Press **4** in a repo, or **^f** from anywhere. Matches are on the left, and the
file is open at the match on the right.

| Key | Does |
| --- | --- |
| `/` | Change the search |
| `R` | Regular expression |
| `I` | Match case |
| `]` `[` | Next and previous match |
| `enter` | Into the file |
| `e` | Edit at the match |

To search only some files, add them after two dashes:

```text
checkout -- *.go
```

## Many repos at once

In Places, select a folder and press **^f**. hop goes through its repos one by
one and respects each one's `.gitignore`.

## Keep a search {#saved}

Save one you repeat as a [view](/docs/views/), such as every `TODO`:

```toml
[[view]]
id    = "todos"
name  = "TODOs"
kind  = "grep"
query = "TODO|FIXME|HACK"
regex = true
```
