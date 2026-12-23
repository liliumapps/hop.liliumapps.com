---
title: Commands and flags
label: Command line
description: Everything you can type after hop.
---

| Command | Does |
| --- | --- |
| `hop` | Open Places |
| `hop <words>` | Go to the best match |
| `hop <file>` | Read a file |
| `hop . [folder]` | [Stay here](/docs/shell/#here): this repo, or only the repos in this folder |
| `hop -c [repo]` | Open Changes |
| `hop -f [path]` | Open Files |
| `hop --view <id> [path]` | Open any view |
| `hop -w` | Places, only from [this workspace](/docs/workspaces/#roots) |
| `hop -a` | All of Places, whatever [`start`](/docs/settings/#behaviour) says |
| `hop --refresh [folder]` | [Look for new and deleted repos](/docs/places/#refresh) now; `-r` for short |
| `hop - [n]` | Back |
| `hop + [n]` | Forward |
| `hop -- <words>` | Go to a match, even if the words are a command |

## Setting up

| Command | Does |
| --- | --- |
| `hop init zsh` | Print the shell function (also `bash`, `fish`) |
| `hop init zsh --key '^G'` | And [bind a key](/docs/shell/#key) |
| `hop init js` | Set up [JavaScript commands](/docs/javascript/) |
| `hop init herdr-app` | Add hop to the [Herdr desktop app](/docs/herdr/#app) |
| `hop config check` | Find mistakes in your settings, scripts, and `.hop.toml` |
| `hop config path` | Where `config.toml` is |
| `hop config schema` | Its JSON Schema |
| `hop actions [--json]` | Every action's id and keys, with yours |
| `hop --version` | The version |
| `hop --help` | Help |

`hop config check` exits with an error when it finds a problem, so you can use it
in a script.
