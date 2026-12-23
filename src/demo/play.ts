// Runs the demo on the page: real keys when it has focus, the buttons under
// it, and a tour that plays until someone takes over.
import { press, render, start } from "./hop"

const root = document.querySelector<HTMLElement>("[data-demo]")!
const screen = root.querySelector<HTMLElement>("[data-screen]")!
const said = root.querySelector<HTMLElement>("[data-said]")!
const cap = root.querySelector<HTMLElement>("[data-cap]")!
const hare = root.querySelector<HTMLElement>("[data-hare]")!
const play = root.querySelector<HTMLButtonElement>("[data-play]")!
const live = root.querySelector<HTMLElement>("[data-live]")!
const calm = matchMedia("(prefers-reduced-motion: reduce)")

let state = start()
let at = 0
let way = 1

const names: Record<string, string> = { ArrowDown: "↓", ArrowUp: "↑", ArrowRight: "→", ArrowLeft: "←", Enter: "enter", Escape: "esc", " ": "space", Tab: "tab", Backspace: "⌫" }

/** The hare hops along the window's top edge, one hop per key. */
function hop() {
  const steps = 9
  if (at + way > steps || at + way < 0) way = -way
  const from = at
  at += way
  const x = (n: number) => `calc(${n / steps} * (100cqw - 60px))`
  hare.style.translate = `${x(at)} 0`
  hare.style.scale = `${way} 1`
  if (calm.matches) return
  hare.animate(
    [
      { translate: `${x(from)} 0`, transform: "scaleY(.82)" },
      { translate: `${x(from + way * 0.5)} -34px`, transform: `scaleY(1.1) rotate(${way * -6}deg)`, offset: 0.45 },
      { translate: `${x(at)} 0`, transform: "scaleY(.8)", offset: 0.85 },
      { translate: `${x(at)} 0`, transform: "none" },
    ],
    { duration: 420, easing: "cubic-bezier(.3,.1,.3,1)" },
  )
}

function send(key: string, byHand: boolean) {
  const what = press(state, key)
  screen.innerHTML = render(state)
  screen.querySelector(".sel")?.scrollIntoView?.({ block: "nearest", behavior: "instant" as ScrollBehavior })
  if (!what) return
  cap.textContent = names[key] ?? key
  said.textContent = what
  if (byHand) live.textContent = what
  hop()
}

// ---- the tour ----

const tour: [string, number][] = [
  ["ArrowDown", 1500], ["ArrowDown", 900], ["ArrowUp", 700], ["ArrowUp", 700],
  ["ArrowRight", 1700], ["A", 2600], ["x", 2600], ["x", 1700], ["a", 2300], ["Escape", 3600],
  ["0", 1500], ["^t", 1500], ["ArrowDown", 2200], ["Escape", 1700],
  ["w", 1300], ["e", 380], ["b", 380], ["Enter", 1700], ["", 4200],
]
let step = 0
let timer = 0
let playing = false
let seen = false

function tick() {
  const [key] = tour[step]
  if (key) send(key, false)
  else {
    state = start()
    screen.innerHTML = render(state)
    cap.textContent = "hop"
    said.textContent = "Type hop, anywhere in your terminal."
    hop()
  }
  step = (step + 1) % tour.length
  queue()
}
function queue() {
  clearTimeout(timer)
  if (playing && seen) timer = window.setTimeout(tick, tour[step][1])
}
function setPlaying(on: boolean) {
  if (on && !playing) {
    state = start()
    step = 0
    screen.innerHTML = render(state)
  }
  playing = on
  play.textContent = on ? "Pause the tour" : "Play the tour"
  queue()
}

play.addEventListener("click", () => setPlaying(!playing))
const byHand = (key: string) => {
  if (playing) setPlaying(false)
  send(key, true)
}

screen.addEventListener("keydown", e => {
  if (e.metaKey || e.altKey) return
  let key = e.key
  if (e.ctrlKey) {
    if (key !== "k" && key !== "t") return
    key = `^${key}`
  }
  // Tab stays the browser's, so nobody gets stuck in here; its button is below.
  if (key === "Tab" || (key.length > 1 && !(key in names) && !key.startsWith("^"))) return
  e.preventDefault()
  byHand(key)
})
root.addEventListener("click", e => {
  const el = e.target as HTMLElement
  const key = el.closest<HTMLElement>("[data-key]")?.dataset.key
  if (key) return byHand(key)
  const row = el.closest<HTMLElement>("[data-row]")
  if (!row) return
  if (playing) setPlaying(false)
  const n = Number(row.dataset.row)
  if (state.palette) state.palette.at = n
  else if (state.screen === "changes") state.file = n
  else if (state.at === n) return byHand("ArrowRight")
  else state.at = n
  if (state.palette) return byHand("Enter")
  screen.innerHTML = render(state)
})

new IntersectionObserver(([e]) => {
  seen = e.isIntersecting
  queue()
}, { threshold: 0.35 }).observe(screen)
root.classList.add("ready")
if (!calm.matches) setPlaying(true)
