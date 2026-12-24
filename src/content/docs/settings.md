---
title: Settings
label: Settings
description: Every setting in config.toml, with its default.
---

Settings are in `~/.config/hop/config.toml`, and all of them are optional. The
quick way to start is **^k**, then **Edit hop settings**: it makes a file that
explains every setting. It also writes a schema beside it, so editors with TOML
support can complete and check what you type.

After a change, run:

```sh
hop config check
```

It finds misspelled settings, keys that clash, and scripts that don't load.

## Look

| Setting | Default | Does |
| --- | --- | --- |
| `theme` | `"auto"` | `auto` follows your terminal; or `dark`, `light` |
| `compact` | `false` | Leaves out the space around the panes |
| `views` | `["changes", "files", "log", "search"]` | The numbered [views](/docs/views/) |
| `wide_at` | `120` | The diff's width, in columns, for side by side |
| `preview_wrap` | `false` | Wrap long lines in previews |

## Programs

Each takes a name hop knows or a command.

| Setting | Names it knows | When unset |
| --- | --- | --- |
| `editor` | `code`, `cursor`, `zed`, `subl`, `idea`, `goland`, `nvim`, `vim`, `hx`, and more | `$VISUAL`, `$EDITOR`, then the first installed |
| `opener` | `finder`, `iterm`, `terminal`, `ghostty`, `warp`, `yazi`, `ranger`, `lf`, `nnn`, and more | The file manager |
| `handoff` | `lazygit`, `gitui`, `tig`, `fork`, `tower`, `github`, `gitkraken`, `smerge` | The first of lazygit, gitui, tig |
| `agent` | `claude`, `codex`, `gemini` | Offers the installed ones |
| `node` | A path | `node` on your PATH |

Your own command can use `{file}`, `{line}`, and `{dir}` for the editor, `{dir}`
for the opener and git program, and `{prompt}` for the agent:

```toml
editor = "myeditor --line {line} {file}"
```

`diff` and `diff_wide` replace hop's diff with another program's:

```toml
diff = "delta --paging=never --line-numbers --width={width}"
```

## Finding repos and files

| Setting | Default | Does |
| --- | --- | --- |
| `roots` | The usual code folders | [Folders to scan](/docs/places/#roots) |
| `scan_depth` | `4` | How many levels below a root to look |
| `[[workspace]]` | | [Your own workspace](/docs/places/#own), with a `name` and `folders` |
| `hide` | `[]` | Folders or patterns left out of Places |
| `ignore` | `[]` | Folder names never scanned |
| `learn_levels` | `2` | How far above a newly visited repo to look for others |
| `root_markers` | `[]` | [What marks a workspace](/docs/places/#workspaces) |
| `file_ignore` | `[]` | More files to hide, such as `"*.lock"` |
| `show_ignored` | `false` | Start with ignored files shown |

## Behaviour {#behaviour}

| Setting | Default | Does |
| --- | --- | --- |
| `auto_fetch` | `""` | [Fetch in the background](/docs/workspaces/#auto-fetch), such as `"30m"` |
| `start` | `"everywhere"` | What `hop` alone opens: all of Places, or `"here"` for [this repo or folder](/docs/shell/#here) |
| `keep_open` | `false` | Esc doesn't quit from the first screen; `^c` does |
| `workers` | Number of CPUs | How many git processes run at once |

## Keys {#keys}

`[keys]` binds [any action](/docs/actions/) by its id: to one key, several, or
none.

```toml
[keys]
"place.trash"     = "^x"
"git.fetch"       = ["f", "f5"]
"review.mark-all" = ""
```

Your keys win over hop's, and the help follows. Enter, esc, tab, arrows, digits,
and vim movement can't change. In Places, letters filter the list, so only
control, alt, and function keys work there.

## The command list {#palette}

`^k` opens with the commands you're likely to want. Type to search all of them.

`[actions]` hides or promotes actions in `^k`, by id or pattern. Hidden ones keep
their keys.

```toml
[actions]
hide    = ["git.force-push"]
suggest = ["commit.amend"]
```

> **Order matters in TOML:** put plain settings first. A setting after a
> `[section]` belongs to that section.
