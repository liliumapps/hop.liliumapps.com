---
title: Worktrees
label: Worktrees
description: Give each branch or agent its own folder, and see all of them on one screen.
---

A worktree is a second checkout of the same repo, in its own folder and on its
own branch. It's a good way to let an agent work while you do something else.

## See them all

**^t** in Places shows the worktrees of every repo. **W** inside a repo shows its
own. Each row has the branch, commits ahead, changes, and last activity.

| Key | Does |
| --- | --- |
| `enter` | Review its changes |
| `g` | Go there in your shell |
| `n` | Make a new one |
| `d` | Remove a clean one |
| `e` | Open it in your editor |

Removing a worktree keeps its branch. hop never removes the main one.

## A round with an agent

1. Press **n** and name a branch, such as `agent/discounts`.
2. Press **g** to go there, and start your agent.
3. When its row shows new commits or changes, press **enter** and
   [review them](/docs/changes/).
4. Send [feedback](/docs/agents/), or merge the branch from `^k`.
5. Press **d** to remove the worktree.
