---
title: Review and commit changes
label: Changes
description: Read diffs, mark what you've reviewed, stage files or single lines, undo a discard, and commit.
---

Press **→** on a repo with changes, press **1** inside any repo, or run `hop -c`.

Files are on the left: conflicts, changes, staged files, and stashes, each with
lines added and removed. The diff is on the right. **enter** moves into the diff
and **esc** moves back.

## Read

| Key | Does |
| --- | --- |
| `n` `N` | Next and previous hunk |
| `]` `[` | Next and previous file |
| `w` | The whole file, or only the changes |
| `v` | Next layout: inline or side by side |
| `p` | The rendered file instead of its diff |
| `/` | Find in the diff |
| `e` | Open your editor at this line |

## Keep your place {#reviewed}

- **x** marks the file reviewed and goes to the next one. In the diff, it marks
  the hunk.
- **L** shows only what changed since your last look.
- **M** marks everything as seen.

Marks belong to the content. If the file changes again, its mark clears, so
you never skip something you haven't read. The top right counts your progress.

## Stage

| Key | Does |
| --- | --- |
| `space` | Stage or unstage the file |
| `s` `u` | Stage or unstage the hunk |
| `V`, then `s` or `u` | Only the lines you select |
| `S` | Stash |

For several files, press **V** on each one in the list. Then `space`, `D`, `x`, and
**A** act on all of them. **esc** clears the selection.

**i** adds an untracked file to `.gitignore`: only that file, its folder, or every
file of its type.

Diffs refresh as files change. hop won't stage from a diff that is out of
date.

## Discard, and undo it {#discard}

**D** discards a file, a hunk, or the selected lines. **z** brings them back.

## Resolve conflicts {#conflicts}

**n** and **N** go from one conflict to the next, through every file. **t** keeps a
side: ours, theirs, or both for the conflict under the cursor, or one side for the
whole file. **z** undoes it. When the file is right, **space** marks it resolved.

## Commit

**c** commits what is staged, or everything when nothing is. Press **^e** while
typing the message to write a longer one in your editor.

`^k` has the rest: amend, undo the last commit, stage or discard everything, and
[more](/docs/git/).

## Copy

| Key | Copies |
| --- | --- |
| `y` | The line, or the selection |
| `Y` | Where it is: `cart.go:33` |
| `C` | A Markdown code block with the path and lines |
