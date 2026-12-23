---
title: Use hop inside Herdr
label: Herdr
description: Open hop over your agents in Herdr, go to any repo as a workspace, and send your notes to the agent already at work there.
---

[Herdr](https://herdr.dev) keeps coding agents running side by side. hop adds a
quick way to any repo, the repo you are in one key away, and a review that talks
back to the agent that wrote the code.

Herdr comes as a terminal program and as a desktop app. hop works in both, and
each is set up separately.

## In the terminal {#terminal}

You need Herdr 0.9 or later. In the folder you
[cloned hop into](/docs/install/):

```sh
make herdr
```

This installs hop and links its plugin. Then choose keys in
`~/.config/herdr/config.toml`:

```toml
[[keys.command]]
key = "prefix+f"
type = "plugin_action"
command = "liliumapps.hop.go"

[[keys.command]]
key = "prefix+."
type = "plugin_action"
command = "liliumapps.hop.here"

[[keys.command]]
key = "prefix+>"
type = "plugin_action"
command = "liliumapps.hop.here-tab"

[[keys.command]]
key = "prefix+i"
type = "plugin_action"
command = "liliumapps.hop.review"

[[keys.command]]
key = "prefix+shift+i"
type = "plugin_action"
command = "liliumapps.hop.review-tab"
```

Run `herdr server reload-config` to load them. The prefix is **^b**, unless you
changed it.

## In the desktop app {#app}

Open the app once, then run:

```sh
hop init herdr-app
```

Add keys to the `"global"` part of `~/.config/herdr-app/keys.json`. The app picks
them up when you save:

```json
"cmd-shift-o": "mod.open:hop-go",
"cmd-shift-e": "mod.open:hop-here",
"cmd-alt-e": "mod.open:hop-here-tab",
"cmd-shift-r": "mod.open:hop-review",
"cmd-alt-r": "mod.open:hop-review-tab",
```

They are in the app's command palette too: search for hop. Run
`hop init herdr-app` again if you move hop.

## Go to a repo

Press **prefix f**, or **⌘⇧O** in the app, and pick a repo as usual. If it is already open, Herdr shows it.
If not, it opens in a new workspace (the app calls these spaces).

![hop's list of repos over Herdr, with the ones that need attention at the top](/screens/herdr-go.webp)

## Open the folder you're in {#here}

**prefix .** or **⌘⇧E** opens the repo of the pane you're in, or the repos in its
folder, like [`hop .`](/docs/shell/#here). **esc** closes it. With **prefix >** or
**⌘⌥E** it opens in a tab that stays while you work.

## Review what an agent did

**prefix i** or **⌘⇧R** shows the changes in the repo of the pane you're in.
**prefix ⇧I** or **⌘⌥R** puts them in a tab.

![The changes in cart.go over an agent in Herdr, with a note being written on line 30](/screens/herdr-note.webp)

![hop in its own Herdr tab, next to three agents](/screens/herdr-tab.webp)

Press **A** to [leave notes](/docs/agents/), then **a** to send them. Agents already
running in that repo come first in the list, with what each is doing. The one you
pick gets your notes as its next message.

![hop asking where to send one note, with the running Claude Code first](/screens/herdr-send.webp)

If it is waiting for an answer, nothing is sent and your notes stay. Reply to it
first, then send again.

This also works when you start hop yourself in a Herdr pane.

## If it doesn't work {#problems}

- **Nothing opens in the terminal.** Run
  `herdr plugin log list --plugin liliumapps.hop`. If it can't find hop, start Herdr
  from a shell where `hop --version` works.
- **Nothing opens in the app.** `herdr-app status` lists errors in its files.
- **Another machine.** hop reads the repos on this computer, so it can't review a
  space on another one.

## Remove it

In the terminal, run `make herdr-remove` while Herdr is running. In the app, delete
the folders that start with `hop-` from
`~/.config/herdr-app/mods`. Then take out the keys you added.
