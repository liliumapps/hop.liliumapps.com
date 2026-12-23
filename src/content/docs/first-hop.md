---
title: Your first hop
label: Your first hop
description: Five minutes with hop, from opening the list to committing a change.
---

Type `hop` and press enter. The first list may take a moment while hop looks
through your usual code folders.

## 1. Go somewhere

Type a few letters of a repo's name. They don't have to be next to each other.
Press **enter**. hop closes, and your shell is in that repo.

Next time, skip the list:

```sh
hop shop        # the best match for "shop"
hop -           # back to where you were
```

## 2. See what changed

Open `hop` again and look at **Needs attention**, at the top. Pick a repo with
a yellow dot and press **→**. You're in **Changes**, with files on the left and
the diff on the right.

- **↑ ↓** pick a file, and **enter** moves into its diff.
- **n** goes to the next hunk.
- **x** marks what you read as reviewed and moves on.

## 3. Commit

- **space** stages the whole file. **s** stages only the hunk you're on.
- **c** commits. Type a message and press enter.
- **P** pushes.

## 4. Look around

**2** shows the repo's files, **3** its commits, and **4** searches its text.
**0** goes back to the list.

Already in a repo? `hop .` opens just that one, and **esc** closes it again. More in
[your shell](/docs/shell/#here).

## If you remember two keys

**^k** (control and k) lists every command by name. **?** shows the keys for the
screen you're on. **esc** always steps back.

> **Reading the guide:** `^k` means control and k. `U` means shift and u.
