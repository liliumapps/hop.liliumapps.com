---
title: Places, your list of repos
label: Places
description: Read the list, filter it, pin what you use, and tell hop where to look.
---

`hop` opens Places: your workspaces, and the repos that are in none. A workspace
is a folder that holds several repos. It takes one row, and **→** lists its repos.

## How it's sorted

1. **Pinned** places, marked `★`.
2. **What you used last**. Using a repo counts for its workspace too.
3. The rest, by name.

## Reading a row

| Mark | Means |
| --- | --- |
| `▸` | A workspace, with how many of its repos changed |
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
| letters | Find workspaces, and repos inside them |
| `tab` | Only repos with changes |
| `enter` | Go there |
| `→` | Open it: a repo with changes opens [Changes](/docs/changes/), a clean one [Files](/docs/files/), a workspace its repos |
| `←` | Back out of a workspace |
| `^p` | Open its files |
| `^f` | Search its text |
| `^e` `^o` `^g` | Editor, file manager, git program |

Letters filter the list, so commands here use control. Press `^k`, or `/` while
the filter is empty, for all of them.

## Pin, hide, clone, delete

These are in `^k`:

- **Pin or unpin the place** keeps it at the top.
- **Hide the place** takes it out of the list. It goes under `hide` in your
  settings; remove it there to get it back.
- **Clone a repo** gets a new one.
- **Delete folder** moves a repo or folder to the system trash, after asking.
  hop never deletes a folder for good, and it refuses your home folder.

A repo you delete somewhere else leaves the list on its own.

## Where hop looks {#roots}

Name the folders you keep repos in:

```toml
roots = ["~/work", "~/code"]
```

Without `roots`, hop scans these folders in your home folder, when they exist:
`code`, `src`, `dev`, `projects`, `repos`, `git`, `github`, `workspace`, `work`,
`Developer`, `go/src`, and `GitHub`, `code`, or `projects` in `Documents`.

When you visit a repo elsewhere, hop adds it and looks beside it for others.

## What is a workspace {#workspaces}

hop decides by itself, so a new folder needs no setup:

1. A folder that holds one of your `root_markers` is a workspace, however deep it is.
2. Otherwise, a folder right inside a root is one when it holds two or more repos.
3. Any other repo gets its own row.

To list what is inside a folder separately, add the folder to `roots`.

### Make your own {#own}

Put repos from any folders in one list:

```toml
[[workspace]]
name    = "Store"
folders = ["~/work/store", "~/code/shared-ui"]

[[workspace]]
name    = "Tickets"
folders = ["~/work/TICKET-*"]
```

**enter** goes to the first folder listed. A repo can be in several of your
workspaces. A folder brings every repo below it, and a pattern takes in folders made later. A
repo listed here leaves the workspace hop had put it in. Keep these blocks last in
the file.

## Scan again {#refresh}

hop scans every few hours, and when you change these settings. To scan now, press
`^r`, or run:

| Command | Does |
| --- | --- |
| `hop --refresh` | Looks in every folder hop knows |
| `hop --refresh ~/work/store` | Looks in one folder, and remembers it if it's new |

Both add new repos and drop deleted ones. They don't fetch.
