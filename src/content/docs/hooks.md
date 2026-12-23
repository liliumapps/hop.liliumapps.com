---
title: Run something when things happen
label: Hooks
description: React when hop opens or fetches a repo, when one is removed, or when a command ends.
---

A hook runs a shell command in the background:

```toml
[[hook]]
on  = "repo.fetched"
run = 'test "$HOP_NEW" -gt 0 && say "new commits in $(basename "$HOP_REPO")"'
```

| Event | When |
| --- | --- |
| `repo.opened` | You open a repo |
| `repo.fetched` | A fetch ends |
| `repo.removed` | A repo leaves the list because it was deleted |
| `command.done` | One of your commands ends |

Hooks take the same [`when`](/docs/commands/#when) as commands, and get the same
[variables](/docs/commands/#variables), with four more:

| Variable | Holds |
| --- | --- |
| `HOP_EVENT` | The event |
| `HOP_NEW` | How many commits the fetch brought |
| `HOP_COMMAND` | The command's id |
| `HOP_OK` | `1` if it worked, `0` if not |

What a hook does never sets off another hook, so they can't loop. JavaScript can
listen too, with [`hop.on`](/docs/javascript/#events).
