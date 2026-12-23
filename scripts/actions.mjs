// Writes src/content/docs/actions.md from hop itself: npm run actions
// It runs ../hop with an empty home folder, so nobody's own commands get in.
import { execFileSync } from "node:child_process"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"

const hop = path.resolve(import.meta.dirname, "../../hop")
const home = fs.mkdtempSync(path.join(os.tmpdir(), "hop-actions-"))
const bin = path.join(home, "hop-bin")
execFileSync("go", ["build", "-o", bin, "."], { cwd: hop, stdio: "inherit" })
const list = JSON.parse(execFileSync(bin, ["actions", "--json"], { cwd: home, env: { PATH: process.env.PATH, HOME: home } }))
fs.rmSync(home, { recursive: true, force: true })

const titles = {
  go: "Go", place: "Places", open: "Open", copy: "Copy", hop: "hop", workspace: "Workspace", worktree: "Worktree",
  commit: "Commit", branch: "Branch", git: "Sync", resolve: "Resolve", stage: "Stage", stash: "Stash", history: "History",
  review: "Review", file: "File", files: "Files", preview: "Preview", search: "Search", agent: "Agent", view: "View", views: "Views",
}
const groups = Object.groupBy(list, a => a.id.split(".")[0])
const cell = s => s.replace(/\|/g, "\\|")
const out = [`---
title: Every action
label: Actions
description: The id and key of everything hop can do, for your own keys and scripts.
---

Use these ids to [change keys](/docs/settings/#keys), to
[arrange the palette](/docs/settings/#palette), and with
[\`hop.run\`](/docs/javascript/#api). \`hop actions\` prints the same list with your own
keys and commands in it.

The same key can do different things on different screens.
`]
for (const [key, actions] of Object.entries(groups)) {
  out.push(`## ${titles[key] ?? key}\n\n| Id | Key | Does |\n| --- | --- | --- |`)
  for (const a of actions) out.push(`| \`${a.id}\` | ${(a.keys ?? []).map(k => `\`${cell(k)}\``).join(" ")} | ${cell(a.title)} |`)
  out.push("")
}
fs.writeFileSync(path.resolve(import.meta.dirname, "../src/content/docs/actions.md"), out.join("\n"))
console.log(`actions.md: ${list.length} actions`)
