---
title: Places, your list of repos
label: Places
description: Read the list, filter it, pin what you use, and tell hop where to look.
---

`hop` opens Places: every repo it knows, and the folders that hold them.

## How it's sorted

1. **Pinned**: the ones you chose.
2. **Needs attention**: up to eight repos. Conflicts come first, then new commits
   to pull, then changes from the last two weeks.
3. **Each folder** with its repos, nearest to you first.

## Reading a row

| Mark | Means |
| --- | --- |
| `●` and a number | Files changed |
| `↑2` | Commits to push |
| `↓3` | Commits to pull |
| `↓3 new` | Commits that arrived in the last fetch, until you open the repo |
| `≡1` | Stashes |
| A branch name | You're not on the usual branch (`main`, `mainline`, and so on) |
| `4m`, `2d` | The last commit or edit |

A dimmed repo is clean. The right side shows the selected repo's changes, latest
commits, and the start of its README.

## Finding and opening

| Key | Does |
| --- | --- |
| letters | Filter |
| `tab` | Only repos with changes |
| `enter` | Go there |
| `→` | Open it: a repo with changes opens [Changes](/docs/changes/), a clean one [Files](/docs/files/), a folder its repos |
| `←` | Back out of a folder |
| `^p` | Open its files |
| `^f` | Search its text |
| `^e` `^o` `^g` | Editor, file manager, git program |

Letters filter the list, so commands here use control. Press `^k`, or `/` while
the filter is empty, for all of them.

## Pin, clone, delete

These are in `^k`:

- **Pin or unpin the place** keeps it at the top.
- **Clone a repo** gets a new one.
- **Delete folder** moves a repo or folder to the system trash, after asking.
  hop never deletes a folder for good, and it refuses your home folder.

A repo you delete somewhere else leaves the list on its own.

## Where hop looks {#roots}

hop scans these folders in your home folder, when they exist: `code`, `src`,
`dev`, `projects`, `repos`, `git`, `github`, `workspace`, `work`, `Developer`,
`go/src`, and `GitHub`, `code`, or `projects` in `Documents`.

When you visit a repo elsewhere, hop adds it and looks beside it for others. To
add a folder yourself, put this at the end of your [settings](/docs/settings/):

```toml
[[root]]
path  = "~/clients"
depth = 4
```

`^r` scans again right away.
