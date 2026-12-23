---
title: Branches, sync, and history
label: Git
description: Switch branches with changes in the way, pull, push, merge, rebase, and fix a commit.
---

The common ones have keys. All of them are in **^k**, where you can search by
name or by category, such as `branch`.

## Sync

| Key | Does |
| --- | --- |
| `f` | Fetch |
| `U` | Pull, when it can move straight forward |
| `P` | Push, setting the upstream if there isn't one |

`^k` adds **Pull with rebase**, and **Force push with lease** when your branch
and its upstream have diverged.

## Branches

**B** switches branch. Remote branches are in the list too, and picking one makes
a local branch that tracks it. **-** goes to the previous branch.

If local changes are in the way, hop offers to carry them over: it stashes them,
switches, and puts them back.

`^k` can also create, rename, merge, rebase, and delete branches, and clean up
the ones that are merged or gone from the remote.

## The log {#log}

**3** lists the branch's commits, with **Compare with base** to see everything the
branch adds. On a commit, `^k` can:

- revert it,
- reset the branch to it, keeping your changes,
- start a new branch from it.

**Undo the last commit** and **Amend the last commit** work from anywhere in the
repo.

## When there's a conflict

A pull with rebase, a rebase, or a revert that hits a conflict is called off, so
nothing is left half done. A merge stays open for you to resolve. **Abort** and
**Continue** are in `^k` under **Resolve**.

## Your git program

**g** opens lazygit, gitui, or tig in the repo, whichever you have. Set `handoff`
to choose another.
