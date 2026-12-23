---
title: When something's off
label: Troubleshooting
description: Fixes for a missing repo, a shell that doesn't move, keys that don't work, and wrong colours.
---

## Enter doesn't take me there {#cd}

The [shell line](/docs/install/#shell) isn't loaded. Add it, then open a new
terminal. To check, run `type hop`: it should say that hop is a function.

## A repo isn't in the list {#missing}

Press **^r** to scan again. If it's outside the
[folders hop scans](/docs/places/#roots), `cd` into it once, or add its folder as a
`[[root]]`. Folders named `build`, `dist`, `vendor`, `target`, `out`, and
`node_modules` are never scanned.

## My settings don't do anything {#settings}

Run `hop config check`. A common cause is a plain setting placed after a
`[section]`: TOML makes it part of that section, so move it to the top.

## My key doesn't work {#key}

- In Places, only control, alt, and function keys work. Letters filter.
- Your terminal may use the key itself. Try another.
- `hop actions` shows which key each action really has.

## The colours are wrong {#colours}

hop asks your terminal whether its background is dark. If it gets that wrong, set
`theme = "dark"` or `theme = "light"`.

## A PDF or database shows no content {#helpers}

Install `pdftotext` or `sqlite3`. See [optional helpers](/docs/install/#optional-helpers).

## My JavaScript command is missing {#js}

`hop config check` names the file and the error. Files that start with `_` are
skipped, and Node has to be installed.

## Something else

Email [liliumappshq@gmail.com](mailto:liliumappshq@gmail.com) with what
`hop --version` prints and what you did.
