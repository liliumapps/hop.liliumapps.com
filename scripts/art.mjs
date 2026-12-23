// Draws hop's icons and the link preview into public/: npm run art
import fs from "node:fs"
import sharp from "sharp"

const hare = fs.readFileSync(new URL("../src/components/Hare.astro", import.meta.url), "utf8").match(/ d="([^"]+)"/)[1]
const out = name => new URL(`../public/${name}`, import.meta.url).pathname
const SUN = "#ffc83d", INK = "#1e1033"

const icon = (radius, scale) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="${radius}" fill="${SUN}"/><path fill="${INK}" fill-rule="evenodd" transform="translate(${32 - 31 * scale} ${32 - 34 * scale}) scale(${scale})" d="${hare}"/></svg>`
fs.writeFileSync(out("favicon.svg"), icon(14, 0.78))
const png = (svg, size) => sharp(Buffer.from(svg), { density: 600 }).resize(size, size).png().toBuffer()
for (const size of [192, 512]) fs.writeFileSync(out(`icon-${size}.png`), await png(icon(14, 0.78), size))
fs.writeFileSync(out("apple-touch-icon.png"), await png(icon(0, 0.72), 180))

// favicon.ico: one 32px PNG in an ICO wrapper.
const small = await png(icon(12, 0.8), 32)
const head = Buffer.alloc(22)
head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4); head[6] = 32; head[7] = 32
head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12); head.writeUInt32LE(small.length, 14); head.writeUInt32LE(22, 18)
fs.writeFileSync(out("favicon.ico"), Buffer.concat([head, small]))
