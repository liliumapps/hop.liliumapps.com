---
title: What hop keeps, and where
label: Files hop keeps
description: hop's settings, lists, and saved state on your disk, and how to remove them.
---

Everything hop saves is on your computer, in plain files.

| Where | What |
| --- | --- |
| `~/.config/hop/config.toml` | Your settings |
| `~/.config/hop/commands/` | Your JavaScript commands |
| `~/.local/share/hop/index.json` | The repos it knows |
| `~/.local/share/hop/usage.json` | How often you visit each, for ranking |
| `~/.local/share/hop/pins.json` | Your pins |
| `~/.local/state/hop/state.json` | How you left each repo: view, open folders, layout |
| `~/.local/state/hop/review.json` | Reviewed marks and notes |
| `~/.local/state/hop/trust.json` | Projects whose commands you allowed |
| `~/.local/state/hop/commands.log` | Messages from JavaScript commands |

If you set `XDG_CONFIG_HOME`, `XDG_DATA_HOME`, or `XDG_STATE_HOME`, hop uses those.

## Start fresh

**Reset this project's saved view state** and **Reset all saved view state** are in
`^k`.

## Remove hop

1. Take the `hop init` line out of your shell's settings file.
2. Delete `~/.local/bin/hop`.
3. If you added hop to Herdr, [remove it there](/docs/herdr/#remove-it).
4. If you want its data gone too, delete the three `hop` folders above.
