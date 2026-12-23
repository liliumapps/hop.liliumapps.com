// The home page's words, kept here so llms.txt says the same. Every claim is
// something hop does today; check hop's README and code before adding one.
export const facts = [
  "Runs on macOS and Linux, in zsh, bash, and fish",
  "Works on the git repos already on your disk; there is no account and no server",
  "Not released publicly yet: for now it is built from source",
  "Made by Lilium Apps (https://liliumapps.com)",
]

export const features: [string, string][] = [
  ["Places", "Every repo on your machine in one list, with the ones that need attention first. A few letters and enter take your shell there."],
  ["Review", "Read a diff, mark files and hunks reviewed, stage whole files or single lines, and commit. A mark clears when the file changes again."],
  ["Agent feedback", "Leave notes on lines, then hand them all to Claude Code, Codex, Gemini CLI, or your own command as one prompt."],
  ["Herdr", "Open hop over your agents in Herdr, in the terminal or its desktop app, and send notes to the agent already running in the repo."],
  ["Worktrees", "See every worktree on one screen: its branch, commits, changes, and last activity."],
  ["Workspaces", "Fetch, pull, search, or switch branch across a whole folder of repos at once."],
  ["Previews", "Markdown, code, JSON, CSV, logs, images, archives, PDF, and SQLite, shown in the terminal."],
  ["Your own commands", "Rebind any key, add commands and hooks in TOML, or write them in JavaScript."],
]

/** The keys on the home page's keyboard: [key, its name, what it does]. */
export const board: Record<string, [string, string]> = {
  "1": ["Changes", "What is different in this repo, and what is staged."],
  "2": ["Files", "The file tree, with everything rendered beside it."],
  "3": ["Log", "The branch's commits, and a comparison with its base."],
  "4": ["Search", "Search text across the repo, with the match in view."],
  "0": ["Places", "Back to the list of repos, from anywhere."],
  w: ["Whole file", "Show the change inside the whole file, then only the change again."],
  u: ["Unstage", "Take a hunk, or just the lines you selected, back out of the commit."],
  p: ["Preview", "Switch between the diff and the rendered file."],
  a: ["Send to an agent", "Start your coding agent in the repo with all your notes as its prompt."],
  s: ["Stage", "Stage a hunk, or just the lines you selected."],
  d: ["Discard", "Shift+D throws away a file, hunk, or lines. z brings them back."],
  f: ["Fetch", "Get new commits. U pulls and P pushes."],
  l: ["Since your last look", "Shift+L shows only what changed since you last read this file."],
  z: ["Undo a discard", "The one you wish git had."],
  x: ["Reviewed", "Mark it read and move to the next. The mark clears if the file changes."],
  c: ["Commit", "Commit what is staged, or everything when nothing is."],
  v: ["Layout", "Inline or side by side. Shift+V selects lines."],
  b: ["Sidebar", "Hide it for more room. Shift+B switches branch."],
  n: ["Next hunk", "Shift+N goes to the previous one."],
}
export const rows = ["1234567890", "qwertyuiop", "asdfghjkl", "zxcvbnm"]

export const faq: [string, string][] = [
  ["What is hop?", "A terminal app for people who work in many git repos. It lists your repos, shows which ones have changes, takes your shell to any of them, and lets you review, stage, and commit without opening another program."],
  ["Does hop replace git?", "No. hop runs the git you already have, on the repos you already have. You can use both side by side."],
  ["How does it find my repos?", "It scans the usual folders in your home folder, such as ~/code, ~/src, and ~/projects, and learns new ones as you visit them. You can add folders of your own in the settings."],
  ["Which agents can it send feedback to?", "Claude Code, Codex, and Gemini CLI when they are installed, or any command you set. ^y copies the same prompt if you want to paste it somewhere else."],
  ["Does it work with Herdr?", "Yes, with both the terminal program and the desktop app. A key opens hop over your agents: go to any repo, open the one you are in, or review it and send your notes to the agent already running there."],
  ["Does hop send my code anywhere?", "hop has no account, server, or analytics. The network is used when git fetches, pulls, pushes, or clones, and by the agents and commands you choose to run. By default it never fetches on its own."],
  ["Can I change the keys?", "Yes. Every action has an id, and you can bind any of them in config.toml. Enter, esc, tab, the arrows, digits, and vim movement stay as they are."],
  ["Does it run on Windows?", "No. hop runs on macOS and Linux."],
  ["Can I get it now?", "hop has not had a public release yet. The guide shows how to build it if you have the source."],
]
