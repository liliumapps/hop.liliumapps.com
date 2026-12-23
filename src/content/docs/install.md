---
title: Install hop
label: Install
description: Install hop with Homebrew or one command on macOS or Linux, and add it to zsh, bash, or fish.
---

hop runs on macOS and Linux, and needs `git`. It is free and
[open source](https://github.com/liliumapps/hop).

## Homebrew, on macOS {#homebrew}

```sh
brew install --cask liliumapps/tap/hop
```

To update, run `brew upgrade --cask liliumapps/tap/hop`.

## Installer, on macOS or Linux {#installer}

```sh
curl -fsSL https://raw.githubusercontent.com/liliumapps/hop/main/install.sh | sh
```

It downloads the [latest release](https://github.com/liliumapps/hop/releases), checks
it against the release's checksums, and puts hop in `~/.local/bin`. Run it again to
update. For another folder or version, add options at the end:

```sh
curl -fsSL https://raw.githubusercontent.com/liliumapps/hop/main/install.sh | sh -s -- --install-dir /usr/local/bin
```

## Check it

```sh
hop --version
```

> **Command not found?** Add `export PATH="$HOME/.local/bin:$PATH"` to your
> shell's settings file and open a new terminal.

## Build it yourself {#build}

You need [Go](https://go.dev/dl/) 1.25 or later.

```sh
git clone https://github.com/liliumapps/hop
cd hop
make install
```

This also puts hop in `~/.local/bin`; `make install PREFIX=/usr/local` picks another place.
To update, run `git pull` and `make install` in that folder.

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
