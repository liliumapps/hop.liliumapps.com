import { defineConfig } from "astro/config"
import lilium from "@liliumapps/web"
import site from "./site.config"

// The shared Lilium theme draws everything; this site gives it site.config.ts,
// its content (src/content, src/data, public/), and the playable hop (src/demo).
export default defineConfig({
  integrations: [lilium(site)],
})
