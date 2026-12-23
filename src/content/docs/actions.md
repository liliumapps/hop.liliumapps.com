---
title: Every action
label: Actions
description: The id and key of everything hop can do, for your own keys and scripts.
---

Use these ids to [change keys](/docs/settings/#keys), to
[arrange the palette](/docs/settings/#palette), and with
[`hop.run`](/docs/javascript/#api). `hop actions` prints the same list with your own
keys and commands in it.

The same key can do different things on different screens.

## Go

| Id | Key | Does |
| --- | --- | --- |
| `go.cd` | `enter` | Go to the place or repo (cd) |
| `go.open` | `→` | Open the selected folder or repo |
| `go.back` | `←` | Back out of the opened folder |
| `go.places` | `0` `esc` | Back to where hop started |
| `go.all-places` |  | Show all places |
| `go.clear-filter` | `esc` | Clear the filter |
| `go.line` |  | Go to line |

## Places

| Id | Key | Does |
| --- | --- | --- |
| `place.pin` |  | Pin or unpin the place |
| `place.clone` |  | Clone a repo |
| `place.hide` |  | Hide the place from Places |
| `place.trash` |  | Move the folder to the Trash |
| `place.changed-only` | `tab` | Show only repos with changes |

## Open

| Id | Key | Does |
| --- | --- | --- |
| `open.editor` | `^e` | Open in the editor |
| `open.folder` | `o` `^o` | Open in the file manager |
| `open.git-tool` | `g` `^g` | Open the git tool |
| `open.remote` |  | Open on the remote |
| `open.line-on-remote` |  | Open this line on the remote |
| `open.terminal` |  | Open a terminal here |

## Copy

| Id | Key | Does |
| --- | --- | --- |
| `copy.path` |  | Copy the place's path |
| `copy.repo-list` |  | Copy the folder's repo list |
| `copy.branch` |  | Copy the branch name |
| `copy.commit-hash` |  | Copy the commit hash |
| `copy.commit-message` |  | Copy the commit message |
| `copy.text` | `y` | Copy the line or selection |
| `copy.reference` | `Y` | Copy path:line |
| `copy.snippet` | `C` | Copy a code snippet for AI |
| `copy.file-path` |  | Copy the file path |
| `copy.relative-path` |  | Copy the relative path |
| `copy.remote-url` |  | Copy the remote URL to this line |
| `copy.patch` |  | Copy the diff as a patch |

## hop

| Id | Key | Does |
| --- | --- | --- |
| `hop.help` | `?` | Keys for this screen |
| `hop.rescan` | `^r` | Scan for repos |
| `hop.refresh` | `r` | Refresh |
| `hop.reload` |  | Reload JavaScript commands |
| `hop.settings` |  | Edit hop settings |
| `hop.reset-project` |  | Reset this project's saved view state |
| `hop.reset-all` |  | Reset all saved view state |
| `hop.sidebar` | `b` | Show or hide the sidebar |
| `hop.sidebar-narrower` | `<` | Narrow the sidebar |
| `hop.sidebar-wider` | `>` | Widen the sidebar |
| `hop.sidebar-reset` |  | Reset the sidebar width |
| `hop.quit` |  | Quit |

## Workspace

| Id | Key | Does |
| --- | --- | --- |
| `workspace.changes` |  | Changes across all repos in the folder |
| `workspace.sync` | `^s` | Sync all repos in the folder |
| `workspace.fetch` |  | Fetch all repos in the folder |
| `workspace.search` |  | Search text across the folder's repos |
| `workspace.pull` |  | Pull all repos in the folder |
| `workspace.pull-rebase` |  | Pull all with rebase |
| `workspace.switch-branch` |  | Switch all repos to a branch |
| `workspace.editor` |  | Open the folder in the editor |

## Worktree

| Id | Key | Does |
| --- | --- | --- |
| `worktree.show` | `W` | Show this repo's worktrees |
| `worktree.show-all` | `^t` | Show all worktrees |
| `worktree.switch` |  | Switch worktree |
| `worktree.new` |  | New worktree |
| `worktree.remove` |  | Remove a worktree |

## Commit

| Id | Key | Does |
| --- | --- | --- |
| `commit.create` | `c` | Commit the staged files |
| `commit.staged-all` | `c` | Commit the staged files in several repos |
| `commit.all` | `c` | Commit all changes |
| `commit.amend` |  | Amend the last commit |
| `commit.undo` |  | Undo the last commit |
| `commit.revert` |  | Revert the selected commit |
| `commit.reset` |  | Reset the branch to the selected commit |

## Branch

| Id | Key | Does |
| --- | --- | --- |
| `branch.switch` | `B` | Switch branch |
| `branch.previous` | `-` | Switch to the previous branch |
| `branch.new` |  | New branch |
| `branch.new-from-commit` |  | New branch from the selected commit |
| `branch.rename` |  | Rename the branch |
| `branch.merge` |  | Merge a branch into this one |
| `branch.rebase` |  | Rebase onto a branch |
| `branch.delete` |  | Delete a branch |
| `branch.clean-up` |  | Clean up merged and gone branches |
| `branch.compare` |  | Compare with the branch base |
| `branch.details` |  | Branch and sync details |

## Sync

| Id | Key | Does |
| --- | --- | --- |
| `git.fetch` | `f` | Fetch |
| `git.pull` | `U` | Pull (fast-forward) |
| `git.pull-rebase` |  | Pull with rebase |
| `git.push` | `P` | Push |
| `git.force-push` |  | Force push with lease |

## Resolve

| Id | Key | Does |
| --- | --- | --- |
| `resolve.abort` |  | Abort the merge, rebase, or revert |
| `resolve.continue` |  | Continue the merge, rebase, or revert |

## Stage

| Id | Key | Does |
| --- | --- | --- |
| `stage.toggle` | `space` | Stage or unstage the file |
| `stage.stage` | `s` | Stage the hunk, lines, or file |
| `stage.unstage` | `u` | Unstage the hunk, lines, or file |
| `stage.discard` | `D` | Discard the hunk, lines, or file |
| `stage.undo-discard` | `z` | Undo a discard |
| `stage.all` |  | Stage all changes |
| `stage.unstage-all` |  | Unstage all |
| `stage.discard-all` |  | Discard all unstaged changes |
| `stage.discard-all-untracked` |  | Discard all unstaged changes and untracked files |

## Stash

| Id | Key | Does |
| --- | --- | --- |
| `stash.push` | `S` | Stash changes |
| `stash.push-staged` |  | Stash the staged changes |
| `stash.pop` |  | Pop a stash |
| `stash.apply` |  | Apply the selected stash |
| `stash.drop` |  | Drop the selected stash |

## History

| Id | Key | Does |
| --- | --- | --- |
| `history.file` |  | File history |
| `history.blame` |  | Blame the line |
| `history.full` |  | Show the full branch history |

## Review

| Id | Key | Does |
| --- | --- | --- |
| `review.next-hunk` | `n` | Next hunk or match |
| `review.previous-hunk` | `N` | Previous hunk or match |
| `review.next-section` | `}` | Next section or file in the diff |
| `review.previous-section` | `{` | Previous section or file in the diff |
| `review.jump-to-file` | `O` | Jump to a file in the diff |
| `review.layout` | `v` | Next diff layout |
| `review.layout-auto` |  | Diff layout: auto |
| `review.layout-inline` |  | Diff layout: inline |
| `review.layout-split` |  | Diff layout: side by side |
| `review.mark` | `x` | Mark as reviewed |
| `review.mark-all` | `M` | Mark everything as seen |
| `review.since` | `L` | Show changes since your last look |
| `review.whole-file` | `w` | Show the whole file or only changes |

## File

| Id | Key | Does |
| --- | --- | --- |
| `file.edit` | `e` | Edit the file at this line |
| `file.next` | `]` | Next file or commit |
| `file.previous` | `[` | Previous file or commit |
| `file.quick-open` | `^p` | Quick Open |
| `file.history-back` | `alt+left` | Previous file in the jump history |
| `file.history-forward` | `alt+right` | Next file in the jump history |
| `file.new` |  | New file |
| `file.rename` |  | Rename or move the file |
| `file.duplicate` |  | Duplicate the file |
| `file.delete` |  | Delete the file |

## Files

| Id | Key | Does |
| --- | --- | --- |
| `files.ignored` | `.` | Show or hide ignored files |
| `files.view` | `t` | Next file view (tree, recent, docs) |
| `files.docs` | `d` | Show only docs |

## Preview

| Id | Key | Does |
| --- | --- | --- |
| `preview.toggle` | `p` | Switch between diff and preview |
| `preview.raw` | `m` | Switch between raw and rendered |
| `preview.wrap` | `w` | Soft wrap |
| `preview.follow` | `F` | Follow file updates |
| `preview.outline` | `O` | Jump to a heading or symbol |

## Search

| Id | Key | Does |
| --- | --- | --- |
| `search.text` | `^f` | Search text across files |
| `search.in-file` | `/` | Search in the file |
| `search.next` | `]` | Next search match |
| `search.previous` | `[` | Previous search match |
| `search.reveal` |  | Show the matched file in Files |

## Agent

| Id | Key | Does |
| --- | --- | --- |
| `agent.add` | `A` | Add to the prompt |
| `agent.copy` | `^y` | Copy the feedback for AI |
| `agent.edit` |  | Edit the feedback for AI |
| `agent.send` | `a` | Send the feedback to an agent |

## View

| Id | Key | Does |
| --- | --- | --- |
| `view.changes` |  | Show Changes |
| `view.files` | `^p` | Show Files |
| `view.log` |  | Show Log |
| `view.search` |  | Show Search |

## Views

| Id | Key | Does |
| --- | --- | --- |
| `views.switch` | `^v` | Switch view |
| `views.configure-project` |  | Configure this project's top bar |
| `views.configure-global` |  | Configure the top bar everywhere |
| `views.pin-project` |  | Pin the view in this project |
| `views.pin-global` |  | Pin the view everywhere |
