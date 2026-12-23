// A small hop for the home page. render() draws the state as HTML, so the
// first screen is in the page before any script runs; press() moves it on and
// says in words what happened. It follows the real app's keys.
import { seed, type ChangedFile, type Repo } from "./data"

export type Screen = "places" | "changes" | "files" | "log" | "search" | "trees" | "shell"
export interface State {
  repos: Repo[]; screen: Screen; at: number; filter: string; changedOnly: boolean
  repo: string; file: number; reviewed: string[]; notes: string[]
  palette: { query: string; at: number } | null; flash: string; agent: boolean
}

export const start = (): State => ({
  repos: seed(), screen: "places", at: 0, filter: "", changedOnly: false, repo: "api", file: 0,
  reviewed: [], notes: [], palette: null, flash: "", agent: false,
})

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
const sp = (cls: string, s: string | number) => `<span class="${cls}">${s}</span>`
const row = (left: string, right = "", cls = "") => `<div class="r ${cls}"><span class="l">${left}</span><span class="e">${right}</span></div>`
const gap = `<div class="r">&nbsp;</div>`
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`
const sum = (fs: ChangedFile[], k: "add" | "del") => fs.reduce((n, f) => n + f[k], 0)
const stat = (add: number, del: number) => [add ? sp("grn", `+${add}`) : "", del ? sp("red", `−${del}`) : ""].filter(Boolean).join(" ")

/** Enough colour for a few lines of Go, TypeScript, and YAML. */
const code = (s: string) =>
  esc(s).replace(
    /(\/\/.*$)|("[^"]*")|\b(func|for|range|if|return|package|import|type|struct|export|async|function)\b|\b([A-Za-z]\w*)(?=\()/g,
    (_, c, q, k, f) => (c ? sp("cmt", c) : q ? sp("str", q) : k ? sp("kw", k) : sp("fn", f)),
  ) || "&nbsp;"

const get = (s: State) => s.repos.find(r => r.name === s.repo)!
const match = (r: Repo, q: string) => {
  let i = 0
  const hay = `${r.folder}/${r.name}`.toLowerCase()
  for (const ch of q.toLowerCase().replace(/ /g, "")) {
    i = hay.indexOf(ch, i) + 1
    if (!i) return false
  }
  return true
}
const needs = (r: Repo) => r.files.length > 0 || !!r.down

/** The list in the order it is drawn: what needs attention, then each folder. */
export const listed = (s: State) => {
  const on = s.repos.filter(r => match(r, s.filter) && (!s.changedOnly || r.files.length))
  return [...on.filter(needs), ...on.filter(r => !needs(r))]
}
const open = (s: State) => (s.screen === "places" ? listed(s)[s.at] : get(s))
/** Changed files as the sidebar lists them: changes, then staged. */
export const fileList = (r: Repo) => [...r.files.filter(f => !f.staged), ...r.files.filter(f => f.staged)]
const trees = (s: State) => s.repos.filter(r => r.name === "api" || r.main === "api")

export const actions: [string, string, string, string][] = [
  ["Review", "Show Changes", "1", "1"],
  ["File", "Show Files", "2", "2"],
  ["Commit", "Commit the staged files", "c", "c"],
  ["Stage", "Stage or unstage the file", "space", " "],
  ["Review", "Mark as reviewed", "x", "x"],
  ["Agent", "Add to the prompt", "A", "A"],
  ["Agent", "Send the feedback to an agent", "a", "a"],
  ["Worktree", "Show all worktrees", "^t", "^t"],
  ["Hop", "Back to Places", "0", "0"],
]
const found = (s: State) =>
  actions.filter(([cat, name]) => `${cat} ${name}`.toLowerCase().includes(s.palette!.query.toLowerCase()))

// ---- drawing ----

function places(s: State): [string, string] {
  const list = listed(s)
  let left = ""
  let section = ""
  list.forEach((r, i) => {
    const title = needs(r) ? "NEEDS ATTENTION" : `${r.folder}/`
    if (title !== section) {
      const count = list.filter(x => (needs(x) ? "NEEDS ATTENTION" : `${x.folder}/`) === title).length
      left += (section ? gap : "") + row(`${sp("h", title)}  ${sp("dim", needs(r) ? count : "~/code")}`, sp("dim", needs(r) ? "" : plural(count, "repo")))
      section = title
    }
    const marks = [
      r.files.length ? sp("yel", r.files.length) : "", r.up ? sp("grn", `↑${r.up}`) : "",
      r.down ? sp("cyn", `↓${r.down}`) : "", r.stash ? sp("dim", `≡${r.stash}`) : "",
    ].filter(Boolean).join(" ")
    const name = `${r.files.length ? sp("yel dot", "●") : sp("dot", "")}${sp(needs(r) ? "name" : "name dim", r.name)}`
    const where = [r.branch === "main" ? "" : sp("cyn", r.branch), needs(r) ? sp("dim", r.folder) : ""].filter(Boolean).join("  ")
    left += `<div class="r pick${i === s.at ? " sel" : ""}" data-row="${i}"><span class="who">${name}</span><span class="marks">${marks}</span><span class="where">${where}</span><span class="e dim">${r.age}</span></div>`
  })
  if (!list.length) left = row(sp("dim", `Nothing matches “${esc(s.filter)}”. esc clears it.`))
  const r = list[s.at]
  return [left, r ? about(r, s) : ""]
}

function about(r: Repo, s: State) {
  let out = row(`${sp("h", r.name)}  ${sp("txt", r.branch)}`) + row(sp("dim", `~/code/${r.folder}/${r.name}`)) + gap +
    `<p class="wrap">${r.about}</p>` + gap
  if (r.files.length) {
    out += row(`${sp("h", "CHANGES")}  ${sp("dim", r.files.length)}`, stat(sum(r.files, "add"), sum(r.files, "del")))
    out += r.files.map(f => row(`  ${sp(f.st === "M" ? "yel" : "dim", f.st)} ${f.name}`, stat(f.add, f.del))).join("") + gap
  }
  out += row(sp("h", "RECENT COMMITS")) + r.log.map(([, t, a]) => row(`  ${esc(t)}`, sp("dim", a))).join("")
  const others = s.repos.filter(o => o.main === r.name)
  if (others.length) out += gap + row(`${sp("h", "OTHER WORKTREES")}  ${sp("dim", others.length)}`) + others.map(o => row(`  ${o.name}  ${sp("cyn", o.branch)}`)).join("")
  return out
}

function changes(s: State): [string, string] {
  const r = get(s)
  const list = fileList(r)
  if (!list.length) return [row(sp("dim", "No changes")), row(sp("grn", "✓ Nothing left to review here.")) + gap + row(sp("dim", "0 goes back to Places."))]
  let left = ""
  let i = 0
  for (const [title, fs] of [["CHANGES", list.filter(f => !f.staged)], ["STAGED", list.filter(f => f.staged)]] as const) {
    if (!fs.length) continue
    left += (left ? gap : "") + row(`${sp("h2", title)}  ${sp("dim", fs.length)}`, stat(sum(fs, "add"), sum(fs, "del")))
    for (const f of fs) {
      const done = s.reviewed.includes(`${r.name}/${f.name}`)
      left += `<div class="r pick${i === s.file ? " quiet" : ""}" data-row="${i}"><span class="l">${sp(f.st === "M" ? "yel" : "dim", f.st)} ${f.name}</span><span class="e">${done ? sp("grn", "✓") : stat(f.add, f.del)}</span></div>`
      i++
    }
  }
  const f = list[s.file]
  let right = row(`${sp("h", f.name)}  ${sp(f.staged ? "grn" : "yel", f.staged ? "staged" : f.st === "?" ? "untracked" : "unstaged")}`, stat(f.add, f.del)) + gap
  right += f.diff.map(([k, a, b, t]) =>
    k === "@" ? `<div class="d hunk">${esc(t)}</div>`
      : `<div class="d ${k === "+" ? "add" : k === "-" ? "del" : ""}"><i>${a ?? ""}</i><i>${b ?? ""}</i><b>${k}</b><code>${code(t)}</code></div>`).join("")
  const note = s.notes.find(n => n.startsWith(`${f.name}:`))
  if (note) right += `<div class="note">${sp("h", "✎")} ${esc(note)}</div>`
  return [left, right]
}

function files(s: State): [string, string] {
  const r = get(s)
  const at = r.tree.length - 1
  return [
    row(sp("h2", "FILES")) + r.tree.map((f, i) => `<div class="r${i === at ? " quiet" : ""}"><span class="l">  ${f}</span></div>`).join(""),
    row(`${sp("h", "README.md")}  ${sp("dim", "rendered")}`) + gap + `<p class="md1">${r.name}</p><p class="wrap">${r.about}</p>` + gap +
      `<p class="md2">Run it</p><p class="wrap"><span class="chip">make run</span> starts it on your machine.</p>`,
  ]
}

function log(s: State): [string, string] {
  const r = get(s)
  const [hash, title, age] = r.log[0]
  return [
    row(`${sp("h2", "COMMITS")}  ${sp("cyn", r.branch)}`) + r.log.map(([h, t, a], i) => `<div class="r${i ? "" : " quiet"}"><span class="l">${sp("yel", h)} ${esc(t)}</span><span class="e dim">${a}</span></div>`).join(""),
    row(`${sp("h", esc(title))}`) + row(`${sp("yel", hash)} ${sp("dim", `${age} ago`)}`) + gap + `<p class="wrap dim">Pick a commit to read its diff, revert it, or start a branch from it.</p>`,
  ]
}

function search(s: State): [string, string] {
  const r = get(s)
  const lines = r.files.flatMap(f => f.diff.filter(d => d[2] && /cart/i.test(d[3])).map(d => [f.name, d[2], d[3].trim()] as const)).slice(0, 7)
  const hit = (t: string) => esc(t).replace(/cart/gi, m => sp("hit", m))
  return [
    row(`${sp("h", "/")} cart`, sp("dim", plural(lines.length, "match").replace("matchs", "matches"))) + gap +
      lines.map(([f, n], i) => `<div class="r${i ? "" : " quiet"}"><span class="l">${f}${sp("dim", `:${n}`)}</span></div>`).join(""),
    lines.map(([f, n, t]) => row(sp("dim", `${f}:${n}`)) + `<div class="r"><span class="l">  ${hit(t)}</span></div>`).join(""),
  ]
}

function worktrees(s: State): [string, string] {
  const list = trees(s)
  return [
    row(`${sp("h", "api")}  ${sp("dim", "~/code/shop")}`) + list.map((r, i) =>
      `<div class="r pick${i === s.at ? " sel" : ""}" data-row="${i}"><span class="who">${r.files.length ? sp("yel dot", "●") : sp("dot", "")}${sp("name", r.name)}</span><span class="where">${sp("cyn", r.branch)}</span><span class="marks">${r.main ? sp("grn", "+1 commit") : ""} ${r.files.length ? sp("yel", r.files.length) : ""}</span><span class="e dim">${r.age}</span></div>`).join(""),
    list[s.at] ? about({ ...list[s.at] }, { ...s, repos: [] }) : "",
  ]
}

const keys = (list: [string, string][]) => list.map(([k, w]) => `<span class="k"><b>${k}</b> ${w}</span>`).join("")

export function render(s: State): string {
  if (s.screen === "shell") {
    const r = get(s)
    return `<div class="shell"><div>${sp("dim", "~")} ${sp("acc", "❯")} hop</div><div>${sp("dim", `~/code/${r.folder}/${r.name}`)} ${sp("cyn", r.branch)} ${sp("acc", "❯")} <span class="cur"></span></div><p class="wrap dim">You're there: hop changed your shell's folder and got out of the way. Press any key to hop again.</p></div>`
  }
  const r = open(s)
  const [left, right] = { places, changes, files, log, search, trees: worktrees }[s.screen](s)
  let top: string
  let foot: [string, string][]
  if (s.screen === "places") {
    const typed = s.filter ? esc(s.filter) + `<span class="cur"></span>` : `<span class="cur"></span>${sp("dim", s.changedOnly ? "changed only" : "type to filter")}`
    top = row(`${sp("h", "hop")} ${sp("dim", "›")} ${typed}`, sp("dim", plural(listed(s).length, "repo")))
    foot = [["enter", "go"], ["→", r?.files.length ? "changes" : "files"], ["^t", "worktrees"]]
  } else if (s.screen === "trees") {
    top = row(`${sp("h", "hop")} ${sp("dim", "›")} ${sp("name", "Worktrees")}`, sp("yel", `${trees(s).filter(t => t.files.length).length} with changes`))
    foot = [["enter", "review"], ["g", "go there"], ["esc", "back"]]
  } else {
    const n = r.files.length
    const tabs = (["changes", "files", "log", "search"] as const).map((t, i) =>
      `<span class="tab${s.screen === t ? " on" : ""}" data-key="${i + 1}">${i + 1} ${t[0].toUpperCase() + t.slice(1)}${t === "changes" && n ? ` ●${n}` : ""}</span>`).join("")
    const done = r.files.filter(f => s.reviewed.includes(`${r.name}/${f.name}`)).length
    top = row(`${sp("dim", "hop ›")} ${sp("name", r.name)} <span class="tabs">${tabs}</span>`, s.screen === "changes" && n ? sp("dim", `${done}/${n} reviewed`) : "")
    foot = s.screen === "changes" && n ? [["x", "reviewed"], ["space", "stage"], ["c", "commit"], ["A", "note"]] : [["1–4", "views"], ["0", "places"]]
  }
  const tail = s.flash ? sp("grn", esc(s.flash)) : keys(foot)
  return `<div class="bar top">${top}</div><div class="panes ${s.screen}"><div class="pane a">${left}</div><div class="pane b">${right}</div></div><div class="bar foot">${row(tail, keys([["^k", "commands"]]))}</div>${s.palette ? palette(s) : ""}${s.agent ? agent(s) : ""}`
}

function palette(s: State) {
  const list = found(s)
  return `<div class="box">${row(`${sp("h", "›")} ${esc(s.palette!.query)}<span class="cur"></span>`)}${list.map(([cat, name, k], i) =>
    `<div class="r pick${i === s.palette!.at ? " sel" : ""}" data-row="${i}"><span class="l">${sp("dim cat", cat)}${name}</span><span class="e dim">${k}</span></div>`).join("") || row(sp("dim", "No such command"))}</div>`
}

const agent = (s: State) =>
  `<div class="box">${row(sp("h", "Send to your agent"))}${row(sp("dim", `Claude Code: new session in ~/code/${get(s).folder}/${get(s).name}`))}${gap}${s.notes.map((n, i) => {
    const [ref, ...text] = n.split(" — ")
    return row(sp("name", `### ${i + 1}. \`${esc(ref)}\``)) + `<p class="wrap">&gt; ${esc(text.join(" — "))}</p>`
  }).join("")}${gap}${row(sp("dim", "esc back"))}</div>`

// ---- keys ----

/** Moves the state on for a key ("ArrowDown", "Enter", "^k", "x") and returns what happened, or "" when nothing did. */
export function press(s: State, key: string): string {
  s.flash = ""
  if (key === "j" && s.screen !== "places" && !s.palette) key = "ArrowDown"
  if (key === "k" && s.screen !== "places" && !s.palette) key = "ArrowUp"
  const by = key === "ArrowDown" ? 1 : key === "ArrowUp" ? -1 : 0
  const step = (at: number, n: number) => Math.min(Math.max(at + by, 0), Math.max(n - 1, 0))

  if (s.agent) {
    s.agent = false
    return "Back to the review. Your notes are still there."
  }
  if (s.palette) {
    const list = found(s)
    if (by) return (s.palette.at = step(s.palette.at, list.length)), "Every command hop has, with its key beside it."
    if (key === "Escape" || key === "^k") return (s.palette = null), "Closed the commands."
    if (key === "Backspace") return (s.palette = { query: s.palette.query.slice(0, -1), at: 0 }), "Search by name or by category."
    if (key === "Enter" && list[s.palette.at]) {
      const run = list[s.palette.at][3]
      s.palette = null
      if (s.screen === "places" && /^[0-9acxA ]$/.test(run)) enter(s, "changes")
      return run === "1" && s.screen === "changes" ? "The changes in this repo." : press(s, run)
    }
    if (key.length === 1) return (s.palette = { query: s.palette.query + key, at: 0 }), "Search by name or by category."
    return ""
  }
  if (s.screen === "shell") {
    Object.assign(s, { screen: "places", filter: "", at: 0 })
    return "Back in hop."
  }
  if (key === "^k") return (s.palette = { query: "", at: 0 }), "Every command, searchable. No need to remember keys."
  if (key === "^t") return Object.assign(s, { screen: "trees", at: 0 }), "Worktrees: what each agent is doing, on one screen."

  if (s.screen === "places") {
    const list = listed(s)
    const r = list[s.at]
    if (by) {
      s.at = step(s.at, list.length)
      const n = listed(s)[s.at]
      return n ? `${n.name}: ${n.files.length ? plural(n.files.length, "changed file") : "nothing to review"}.` : ""
    }
    if (key === "Tab") return (s.changedOnly = !s.changedOnly), (s.at = 0), s.changedOnly ? "Only repos with changes." : "Every repo again."
    if (key === "Escape") return (s.filter = ""), (s.changedOnly = false), (s.at = 0), "The whole list again."
    if (key === "Backspace") return (s.filter = s.filter.slice(0, -1)), (s.at = 0), "Type to filter."
    if (key === "Enter" && r) return Object.assign(s, { screen: "shell", repo: r.name }), `Hopped to ${r.name}. Your shell is in that folder now.`
    if (key === "ArrowRight" && r) return enter(s, r.files.length ? "changes" : "files")
    if (key.length === 1 && /[\w\-/ ]/.test(key)) return (s.filter += key), (s.at = 0), `“${s.filter}” finds ${plural(listed(s).length, "repo")}. A few letters are enough.`
    return ""
  }
  if (s.screen === "trees") {
    const list = trees(s)
    const r = list[s.at]
    if (by) return (s.at = step(s.at, list.length)), `${list[s.at].name} is on ${list[s.at].branch}.`
    if (key === "g") return Object.assign(s, { screen: "shell", repo: r.name }), `Hopped to ${r.name}.`
    if (key === "Enter" || key === "ArrowRight") { s.at = 0; return ((s.repo = r.name), enter(s, "changes", r)) }
    if (key === "Escape" || key === "0" || key === "ArrowLeft") return Object.assign(s, { screen: "places", at: 0 }), "Back to Places."
    return ""
  }

  // Inside a repo.
  const r = get(s)
  if (key === "0" || key === "Escape" || key === "ArrowLeft") {
    Object.assign(s, { screen: "places", at: 0 })
    s.at = Math.max(0, listed(s).findIndex(x => x.name === r.name))
    return "Back to Places."
  }
  const view = ({ "1": "changes", "2": "files", "3": "log", "4": "search" } as const)[key]
  if (view) return (s.screen = view), { changes: "The changes in this repo.", files: "Files, with Markdown, code, and data rendered.", log: "The branch's commits.", search: "Search text across the repo." }[view]
  if (s.screen !== "changes") return ""
  const list = fileList(r)
  const f = list[s.file]
  if (!f) return ""
  if (by) return (s.file = step(s.file, list.length)), `Reading ${list[s.file].name}.`
  if (key === "x") {
    const id = `${r.name}/${f.name}`
    const had = s.reviewed.includes(id)
    s.reviewed = had ? s.reviewed.filter(x => x !== id) : [...s.reviewed, id]
    if (had) return `${f.name} is unread again.`
    const next = list.findIndex(x => !s.reviewed.includes(`${r.name}/${x.name}`))
    if (next >= 0) s.file = next
    return `${f.name} reviewed. The mark clears if the file changes again.`
  }
  if (key === " ") {
    f.staged = !f.staged
    s.file = fileList(r).indexOf(f)
    return `${f.name} ${f.staged ? "is staged" : "is unstaged"}.`
  }
  if (key === "c") {
    const staged = r.files.filter(x => x.staged)
    const going = staged.length ? staged : r.files
    r.files = r.files.filter(x => !going.includes(x))
    r.up = (r.up ?? 0) + 1
    r.log = [["f3e8b10", "Merge repeated items in the cart", "now"], ...r.log]
    s.file = 0
    s.flash = `committed ${plural(going.length, "file")}`
    return `Committed ${plural(going.length, "file")}. In hop you type the message first.`
  }
  if (key === "A") {
    const line = f.diff.find(d => d[0] === "+" && d[2])?.[2] ?? 1
    const ref = f.name === "cart.go" && r.name === "api" ? "cart.go:33" : `${f.name}:${line}`
    if (!s.notes.some(n => n.startsWith(ref))) s.notes = [...s.notes, `${ref} — ${ref === "cart.go:33" ? "Add a test for a count of zero." : "Say why in a comment."}`]
    s.flash = `added to the prompt (${plural(s.notes.length, "note")})  ·  a send to agent`
    return "A note on that line, for your agent."
  }
  if (key === "a") {
    if (!s.notes.length) return "Press A on a line first, to say what should change."
    s.agent = true
    return "Every note, sent as one prompt to the agent you use."
  }
  return ""
}

function enter(s: State, screen: Screen, r = open(s)) {
  s.repo = r?.name ?? s.repo
  s.screen = screen
  s.file = 0
  return screen === "changes" ? `${s.repo} has changes, so → opens the review.` : `${s.repo} is clean, so → opens its files.`
}
