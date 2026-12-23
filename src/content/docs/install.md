---
title: Install hop
label: Install
description: Build hop on macOS or Linux and add it to zsh, bash, or fish.
---

hop runs on macOS and Linux, and needs `git`. It is free and
[open source](https://github.com/liliumapps/hop). There is no packaged release yet, so
for now you build it.

## Build it

You need [Go](https://go.dev/dl/) 1.25 or later.

```sh
git clone https://github.com/liliumapps/hop
cd hop
make install
```

This builds hop and puts it in `~/.local/bin`. Check that your shell finds it:

```sh
hop --version
```

To update, run `git pull` and `make install` in that folder.

> **Command not found?** Add `export PATH="$HOME/.local/bin:$PATH"` to your
> shell's settings file and open a new terminal.

To install somewhere else, set `PREFIX`: `make install PREFIX=/usr/local`.

## Add it to your shell {#shell}

A program can't change your shell's folder by itself, so hop comes with a small
shell function that does. Add one line:

**zsh**, in `~/.zshrc`:

```sh
eval "$(hop init zsh)"
```

**bash**, in `~/.bashrc`:

```sh
eval "$(hop init bash)"
```

**fish**, in `~/.config/fish/config.fish`:

```sh
hop init fish | source
```

Open a new terminal and type `hop`. [Take your first hop](/docs/first-hop/).

## Optional helpers

hop works without these, and uses them when they are installed:

| Program | What it adds |
| --- | --- |
| `rg` (ripgrep) | Text search; without it hop uses `git grep` |
| `pdftotext` | PDF previews |
| `sqlite3` | SQLite previews |
| `node` | [Commands written in JavaScript](/docs/javascript/) |
| `lazygit`, `gitui`, or `tig` | A full git program behind the `g` key |
| `gio` or `trash-cli` | Delete folder, on Linux |
