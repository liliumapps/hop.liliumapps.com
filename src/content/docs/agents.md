---
title: Give feedback to a coding agent
label: Agents
description: Leave notes on lines, send them to Claude Code, Codex, or Gemini CLI as one prompt, and review only what comes back.
---

An agent writes the code, and you read it. hop makes the trip back short.

## 1. Leave notes

In a diff, press **A** on a hunk. To be exact, press **V**, select lines, then
**A**. Say what should change and press enter.

Notes stay until you clear them, even if you close hop.

## 2. Send them

Press **a**. hop starts your agent in that repo with every note as its prompt,
each with its file and lines:

```text
### 1. `cart.go:33`
> Add a test for a count of zero.
```

With Claude Code you can start a new session or continue the last one there.

In [Herdr](/docs/herdr/), an agent already running in the repo can get them as its
next message.

**^y** copies the prompt instead, to paste anywhere. **Edit the feedback for AI**,
in `^k`, opens it in your editor first.

## 3. Read only what's new

The files the agent touched lose their reviewed marks. Press **L** to see just
what changed since you last looked.

## Choose the agent {#choose}

hop offers each of these that is installed: `claude`, `codex`, and `gemini`. To
always use one, or to use something else, set it in your
[settings](/docs/settings/):

```toml
agent = "claude"
# or any command; {prompt} is where your notes go
agent = "my-agent --ask {prompt}"
```

## Several agents at once

Give each one its own [worktree](/docs/worktrees/). They won't touch each other's
files, and one screen shows what all of them did.
