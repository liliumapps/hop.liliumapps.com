---
title: Work on many repos at once
label: Workspaces
description: Sync, search, and switch branch across a folder of repos.
---

A folder that holds several repos is a [workspace](/docs/places/#workspaces). Press **→** on one in Places, or run
`hop .` inside it.

## Sync everything {#sync}

**^s** fetches every repo in the folder and moves the clean ones forward. Then it
says what moved and what it left alone:

- repos with local changes,
- branches that have diverged,
- branches with no upstream.

It never merges, rebases, or touches your changes.

## More, in ^k

Under **Workspace**:

| Command | Does |
| --- | --- |
| Changes across all repos | One review for the whole folder |
| Search text across the folder's repos | One search for all of them |
| Fetch, Pull, or Pull with rebase | On every repo |
| Switch all repos to a branch | The same branch everywhere |

Your own commands can run on every repo too, with
[`target = "each"`](/docs/commands/#target).

## Only this workspace {#roots}

`hop . <folder>` lists only the repos in that folder. To have hop find the
workspace itself, however deep it is, name a file or folder that marks its top:

```toml
root_markers = [".workspace", "pnpm-workspace.yaml"]
```

Now `hop -w`, or [your hop key](/docs/shell/#key), lists only the workspace you
are in.

## Fetch in the background {#auto-fetch}

hop doesn't fetch on its own unless you ask it to:

```toml
auto_fetch = "30m"
```

It then fetches the repos you look at when their last fetch is older than that.
