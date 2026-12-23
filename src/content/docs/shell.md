---
title: hop in your shell
label: In your shell
description: Jump straight to a repo, complete names with tab, go back and forward, and bind a key.
---

## Jump without the list

`hop` followed by words goes to the best match. If nothing matches, the list
opens with your words in it.

```sh
hop api
hop shop web
```

**Tab** completes the best matches in order, so `hop we` and tab shows
the repos it would pick.

hop ranks places by how often and how recently you go there. The shell function
notes each folder you visit, so `cd` counts too.

## Back and forward

Each terminal has its own history.

```sh
hop -        # back
hop +        # forward
hop - 3      # back three places
```

## Open something directly

```sh
hop .             # this repo, or this folder of repos
hop -c            # changes in this repo
hop -f docs       # files in docs
hop README.md     # one file, rendered
hop --view log    # any view by its id
```

## Stay in one repo or folder {#here}

hop stays where you start it. Open a repo with any of the commands above and
**esc** steps back inside it, then quits. If you go to another repo from there,
**0** brings you back.

`hop .` in a folder of repos lists only those. If hop hasn't seen the folder
before, it looks for the repos first.

To see every repo after all, choose **All places** in **^k**, or click the repo's
name at the top left. **^c** quits from anywhere.

Want this every time? With `start = "here"` in
[your settings](/docs/settings/#behaviour), `hop` alone does what `hop .` does, and
`hop -a` opens all of Places.

## Names that are commands

A repo with a name that is also a hop command needs `--` first:
`hop -- config`.

## A key that opens hop {#key}

Add `--key` to the line in your shell's settings file:

```sh
eval "$(hop init zsh --key '^G')"
```

Now **^G** opens hop from the prompt. It lists only the
[workspace](/docs/workspaces/#roots) you're in, or everything when you're outside
one.

See [every command and flag](/docs/cli/).
