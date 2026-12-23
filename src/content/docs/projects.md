---
title: Share commands with a project
label: Project commands
description: Put commands and views in a repo's .hop.toml, so everyone who opens it has them.
---

A repo can carry its own commands and views in a file named `.hop.toml`:

```toml
views = ["changes", "files", "specs"]

[[view]]
id      = "specs"
name    = "Specs"
include = ["docs/specs/**/*.md"]

[[command]]
name   = "Run the tests"
run    = "make test"
output = "terminal"
```

The fields are those of [your own commands](/docs/commands/) and
[views](/docs/views/), with a few limits:

- Their ids start with `project.`.
- They never take a key that you or hop already use.
- `target` is `repo` or `any`.

## hop asks first {#trust}

A repo you cloned could carry any command. So hop shows you a project's command
and asks before it runs one. Yes covers every command in the file, until
`.hop.toml` changes; then hop asks again.

> **What you're trusting:** the `.hop.toml` file. If it runs `./deploy.sh`, hop
> doesn't notice when that script changes.
