---
title: Files and previews
label: Files
description: Browse a repo's files and read Markdown, code, data, logs, images, PDFs, and databases in the terminal.
---

Press **2** in a repo, or run `hop -f`. To read one file, run `hop README.md`.

## Move around

| Key | Does |
| --- | --- |
| `enter` | Open a folder or file |
| `/` | Filter files |
| `^p` | Open any file by name |
| `t` | Next list: tree, recent, docs |
| `d` | Only docs |
| `.` | Show ignored files, dimmed |
| `b` | Hide the sidebar |

Ignored files stay out of the way, and so do folders like `node_modules` and
`dist`.

## What it can show {#previews}

| File | Shown as |
| --- | --- |
| Markdown | Rendered, with links you can follow |
| Code and settings files | Coloured, with line numbers and an outline |
| JSON, JSONL | Laid out, one record per block |
| CSV, TSV | A table |
| `.log` | Coloured by level, with an outline of errors |
| PNG, JPG, GIF | A picture in coloured blocks |
| ZIP, TAR | What's inside, without extracting |
| PDF | Its text, with `pdftotext` installed |
| SQLite | Its tables, with `sqlite3` installed |
| Anything else | Size, type, checksum, and a hex view |

## Reading

| Key | Does |
| --- | --- |
| `O` | Jump to a heading or symbol |
| `m` | Raw or rendered |
| `w` | Wrap long lines |
| `F` | Follow the end of a file as it grows |
| `/` | Find in the file |
| `p` | The file's diff |
| `e` | Edit at this line |

A file that changes on disk refreshes by itself, and you keep your place.

`V`, `y`, `Y`, `C`, and `A` work as in [Changes](/docs/changes/), so you can copy a
snippet or leave a note for an agent here too.

## Add your own preview {#custom}

Any command that prints text can show a file type:

```toml
[[preview]]
match = "*.parquet"
run   = "duckdb -c \"SELECT * FROM '{file}' LIMIT 50\""
```

`{file}`, `{width}`, and `{height}` are filled in. Yours run before hop's own.
