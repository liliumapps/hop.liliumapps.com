---
title: Add your own commands
label: Commands
description: Put a shell command in the palette, give it a key, and say where it applies.
---

A command needs a name and something to run:

```toml
[[command]]
name = "Open pull request"
run  = "gh pr view --web || gh pr create --web"
```

It's now in **^k** for every repo, and runs in the repo you have selected.

## A fuller one

```toml
[[command]]
id      = "my.deploy"
name    = "Deploy {repo}"
run     = "./deploy.sh"
key     = "^y"
on      = ["list", "changes"]
when    = { files = "deploy.sh", branch = ["main", "release/*"], dirty = false }
confirm = "Deploy {repo} from {branch}?"
output  = "terminal"
```

| Field | Means | Default |
| --- | --- | --- |
| `name` | What the palette says | Required |
| `run` | A shell command | Required |
| `id` | Its name for [keys](/docs/settings/#keys) and [the palette](/docs/settings/#palette) | `custom.<name>` |
| `category` | Its group in the palette | `Custom` |
| `key` | A key that runs it | |
| `on` | Screens: `list`, `changes`, `log`, `files`, `search` | All |
| `target` | What it runs on; see below | `repo` |
| `when` | Conditions; see below | Always |
| `confirm` | A question to ask first | |
| `output` | `status` shows the last line, `terminal` gives it the terminal, `silent` shows nothing | `status` |
| `suggest` | List it first | `false` |

## What it runs on {#target}

| `target` | Runs |
| --- | --- |
| `repo` | In the selected repo |
| `folder` | Once, in the open folder |
| `each` | In every repo of that folder |
| `any` | Whatever is selected |

## When it shows {#when}

Every condition has to match.

| Condition | Matches |
| --- | --- |
| `repos` | The repo's name or path, such as `"~/work/**"` |
| `files` | One of these files exists |
| `branch` | The branch's name |
| `dirty` | `true` with local changes, `false` without |

## What it knows {#variables}

`name` and `confirm` can use `{repo}`, `{branch}`, `{folder}`, `{path}`, `{file}`,
`{line}`, and `{commit}`. `run` gets them as variables instead, so a strange file
name can't break your command:

| Variable | Holds |
| --- | --- |
| `HOP_REPO`, `HOP_PATH`, `HOP_FOLDER` | The repo, the selected place, the open folder |
| `HOP_REPOS` | The folder's repos |
| `HOP_BRANCH`, `HOP_UPSTREAM` | The branch and what it tracks |
| `HOP_AHEAD`, `HOP_BEHIND` | Commits to push and pull |
| `HOP_FILE`, `HOP_LINE` | Where you are in the diff or file |
| `HOP_COMMIT` | The selected commit |
| `HOP_SCREEN` | The screen you're on |

> **Quote them:** write `"$HOP_FILE"`, not `$HOP_FILE`.

Need to ask a question or pick from a list? [Use JavaScript](/docs/javascript/).
