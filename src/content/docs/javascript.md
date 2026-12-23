---
title: Write commands in JavaScript
label: JavaScript
description: Ask questions, pick from lists, show progress, and drive hop from a script.
---

For a command that needs to think, write it in JavaScript. hop runs it with your
[Node](https://nodejs.org).

```sh
hop init js
```

This puts types and an example in `~/.config/hop/commands/`. Every `.mjs` or `.js`
file there is loaded, except those that start with `_`. After an edit, run
**Reload JavaScript commands** from `^k`.

## A command

```js
export default (hop) => {
  hop.command({
    id: "my.switch",
    name: "Switch to a branch of mine",
    async run(ctx) {
      const { out } = await hop.git(["branch", "--format=%(refname:short)"]);
      const branch = await hop.pick("Branch", out.trim().split("\n"));
      if (!branch) return;
      await hop.git(["switch", branch]);
      await hop.refresh();
      await hop.notify("on " + branch);
    },
  });
};
```

It takes the same fields as a [TOML command](/docs/commands/), and `when`, `confirm`,
and `suggest` can also be functions of `ctx`. `output` is `status` or `silent`; for
an interactive program use `hop.terminal`.

`ctx` holds what is selected: `repo`, `path`, `folder`, `branch`, `upstream`, `ahead`,
`behind`, `files`, `file`, `line`, `commit`, `repos`, and `screen`.

## What `hop` can do {#api}

**Ask and tell**

| Call | Does |
| --- | --- |
| `ask(title, { initial, hint })` | Asks for text; `null` when cancelled |
| `confirm(question)` | Yes or no |
| `pick(title, items)` | A list to search; `null` when cancelled |
| `notify(text, { error })` | A line at the bottom |
| `progress(done, total, label)` | Progress at the bottom |

**Drive hop**

| Call | Does |
| --- | --- |
| `run(id)` | Starts [any action](/docs/actions/) |
| `places()` | Every place hop knows |
| `cd(dir)` | Closes hop and takes your shell there |
| `refresh(repo)` | Reads the repo's state again |
| `rescan()` | Looks for repos again |
| `trash(path)` | Asks, then moves a place to the trash |
| `open(urlOrPath)`, `edit(file, line)`, `copy(text)` | Browser or file manager, editor, clipboard |
| `terminal(cmd)` | Gives the terminal to a program |

**Run things**

| Call | Does |
| --- | --- |
| `sh(cmd)`, `git(args)` | Runs in the repo; gives `{ ok, out, err, code }` |
| `each(items, fn)` | Runs `fn` for many items at once, with progress |
| `status(repo)` | Branch, ahead, behind, and changed files |
| `quote(text)` | Makes text safe for `sh` |

`sh` and `git` throw when the command fails. Pass `{ allowFail: true }` to check
`ok` yourself.

## Commands made on the spot {#provide}

`hop.provide` makes commands each time the palette opens. This one adds every npm
script in the repo:

```js
import fs from "node:fs";

export default (hop) => {
  hop.provide({
    category: "npm",
    commands(ctx) {
      const file = hop.path.join(ctx.repo ?? "", "package.json");
      if (!ctx.repo || !fs.existsSync(file)) return [];
      const { scripts = {} } = JSON.parse(fs.readFileSync(file, "utf8"));
      return Object.keys(scripts).map((name) => ({
        name: "npm run " + name,
        run: () => hop.terminal(["npm", "run", name]),
      }));
    },
  });
};
```

Keep it quick: hop waits a tenth of a second.

## Events {#events}

```js
hop.on("repo.fetched", (e) => {
  if (e.newCommits > 0) return hop.notify(hop.path.basename(e.repo) + " has new commits");
});
```

The events are the same as for [hooks](/docs/hooks/).
