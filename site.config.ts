// Everything the shared theme (liliumapps/lilium-web) needs to know about this
// site. The palette, light and dark, comes from `brand.seed`: hop's own violet.
import { defineSite } from "@liliumapps/web/config"
import { facts, faq, features } from "./src/data/content"

export default defineSite({
  name: "hop",
  tagline: "Jump between git repos and review changes in your terminal",
  description:
    "hop is a terminal app for macOS and Linux that jumps between your git repos, shows which ones need you, and lets you review, stage, and commit changes from the keyboard.",
  url: "https://hop.liliumapps.com",
  utmSource: "hop_site",
  source: { url: "https://github.com/liliumapps/hop", license: "MIT" },
  brand: { seed: "#6b35d9" },
  fonts: {
    load: ["@fontsource-variable/bricolage-grotesque", "@fontsource-variable/jetbrains-mono"],
    heading: '"Bricolage Grotesque Variable", "Avenir Next", sans-serif',
    mono: '"JetBrains Mono Variable", ui-monospace, Menlo, monospace',
  },
  ogImage: { width: 1200, height: 630 },
  nav: [
    { label: "How it works", href: "/#how" },
    { label: "Docs", href: "/docs/" },
    { label: "FAQ", href: "/#faq" },
  ],
  cta: { label: "Get started", href: "/docs/install/" },
  groups: {
    tips: { title: "Tips", intro: "Small ways to get more out of hop." },
    releases: { title: "Release notes", intro: "What changed in each version of hop." },
  },
  docs: {
    heading: "The hop guide",
    description: "Install hop, find your way around, review changes, and make every key and command your own.",
    sections: [
      { title: "Start here", pages: ["install", "first-hop", "shell"] },
      { title: "Every day", pages: ["places", "changes", "agents", "herdr", "git", "files", "search", "worktrees", "workspaces"] },
      { title: "Make it yours", pages: ["settings", "views", "commands", "hooks", "javascript", "projects"] },
      { title: "Look it up", pages: ["keys", "cli", "actions", "data", "troubleshooting"] },
    ],
  },
  llms: { about: "is a terminal app by Lilium Apps for people who work in many git repos.", facts, features, faq },
})
