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
| `U` | Pull. If both sides have new commits, it offers to rebase yours on top |
| `P` | Push, setting the upstream if there isn't one |

`^k` adds **Force push with lease** when your branch and its upstream have diverged.

## Branches

**B** switches branch. Remote branches are in the list too, and picking one makes
a local branch that tracks it. **-** goes to the previous branch.

If local changes are in the way, hop offers to carry them over: it stashes them,
switches, and puts them back.

`^k` can also create, rename, merge, rebase, and delete branches, and clean up
the ones that are merged or gone from the remote.

## The log {#log}

**3** lists the branch's commits, with **Compare with base** to see everything the
branch adds.

The files that the selected commit changed show as a tree below the list. **tab** moves
from the commits to the files, then to the diff. Select a file to scroll the diff to it;
as you scroll the diff, the tree follows. **enter** on a folder folds it. On a short
terminal the tree hides, and **O** lists the files instead.

On a commit, **o** lists what you can do with it:

- restore a file from it, or bring back one it deleted (**z** undoes that),
- add your staged files to it, now or as a fixup commit to fold in later,
- cherry-pick it onto another branch,
- revert it, or reset the branch to it, keeping your changes,
- start a new branch from it.

To bring a commit here instead, choose **Cherry-pick from another branch** in `^k`.
It lists only the commits this branch doesn't have.

**Undo the last commit** and **Amend the last commit** work from anywhere in the
repo.

## Compare two refs {#compare}

Choose **Compare two refs** in **^k**, then pick a source and a destination: a branch,
a tag, or a recent commit. You can also type anything git understands, such as
`HEAD~3` or a full hash. To start from a commit in the log, press **o** on it and
choose **Compare with**.

The log then shows **all changes** and, below it, the commits that only the source has.

- **s** swaps source and destination.
- **d** switches between what the source added since the two split, like a pull
  request, and every difference between them, which suits comparing two tags.
- **esc** returns to the full log.

## When there's a conflict

A pull with rebase, a rebase, a cherry-pick, or a revert that hits a conflict is called off, so
nothing is left half done. A merge stays open for you to
[resolve](/docs/changes/#conflicts). **Abort** and
**Continue** are in `^k` under **Resolve**.

## Your git program

**g** opens lazygit, gitui, or tig in the repo, whichever you have. Set `handoff`
to choose another.
