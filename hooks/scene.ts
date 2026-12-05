// Quiet matrix rain kept to the edges: columns of glyphs falling in two depths, each with a bright head
// and a trail that fades upward, over scanlines and a faint corner glow.
// Glyphs are stroked paths reused with <use>, since the engine refuses fonts and <text>.
// Under reduced motion every column rests where its markup puts it.

// Katakana-like marks and digits, each in a 10 by 12 box.
const GLYPHS = [
  'M1 2H9M5 2V11M2 7H8',
  'M2 1H8L4 11M3 6H8',
  'M1 3H9M7 3Q7 9 2 11',
  'M5 1V11M1 5L9 4M2 10L8 8',
  'M2 2H8V10H2ZM2 6H8',
  'M1 4H9M5 1V6Q5 10 1 11M5 6L9 11',
  'M3 1V11M7 1V11M1 6H9',
  'M2 2Q6 2 8 4M1 7Q5 7 8 11',
  'M8 1L2 11M2 4H9',
  'M5 1V4M1 4H9L5 11',
  'M2 2H8V11M2 6H8',
  'M2 1V11H9M2 6L8 3',
  'M3 1H7V11H3Z',
  'M3 3L5 1V11',
]
const ID = 'abcdefghijklmn'

let seed = 11
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
const pick = () => ID[Math.floor(rand() * GLYPHS.length)]!

const STEP = 14 // glyph pitch down a column

function column(x: number, scale: number, opacity: number, speed: [number, number]): string {
  const count = 7 + Math.floor(rand() * 11)
  const duration = Math.round(speed[0] + rand() * (speed[1] - speed[0]))
  const delay = -Math.round(rand() * duration)
  const rest = Math.round(rand() * 1000) - 300
  const trail = Array.from({ length: count - 1 }, (_, i) => {
    const fade = ((i + 1) / count).toFixed(2)
    return `<use href="#${pick()}" y="${i * STEP}" opacity="${fade}"/>`
  }).join('')
  const head = (count - 1) * STEP
  // One mark near the head slowly turns into another, as the glyphs in the film do.
  const swapY = head - STEP * (1 + Math.floor(rand() * 3))
  const swap = `<g class="swap" style="animation-delay:${-Math.round(rand() * 6)}s"><use href="#${pick()}" y="${swapY}"/></g>`
  return `<g transform="translate(${x} ${rest}) scale(${scale})" opacity="${opacity}"><g class="fall" style="animation-duration:${duration}s;animation-delay:${delay}s">${trail}${swap}<use href="#${pick()}" y="${head}" class="head"/></g></g>`
}

const far = Array.from({ length: 26 }, (_, i) => column(Math.round(i * 62 + rand() * 20), 0.75, 0.16, [60, 95])).join('')
const near = Array.from({ length: 14 }, (_, i) => column(Math.round(i * 115 + rand() * 40), 1.1, 0.32, [38, 60])).join('')

export const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<style>
.fall { animation-name: fall; animation-timing-function: linear; animation-iteration-count: infinite; }
@keyframes fall { from { transform: translateY(-700px); } to { transform: translateY(1500px); } }
.swap { animation: swap 9s ease-in-out infinite alternate; }
@keyframes swap { from { opacity: 0.3; } to { opacity: 0.6; } }
.head { stroke: #a9d9b7; }
.glow { animation: glow 16s ease-in-out infinite alternate; }
@keyframes glow { from { opacity: 0.25; } to { opacity: 0.45; } }
</style>
<defs>
${GLYPHS.map((d, i) => `<path id="${ID[i]}" d="${d}"/>`).join('\n')}
<radialGradient id="halo" cx="0.85" cy="0.1" r="0.7"><stop offset="0" stop-color="#00c853" stop-opacity="0.14"/><stop offset="1" stop-color="#00c853" stop-opacity="0"/></radialGradient>
<linearGradient id="calm" x1="0" y1="0" x2="1" y2="0"><stop offset="0.12" stop-color="#020403" stop-opacity="0"/><stop offset="0.35" stop-color="#020403" stop-opacity="0.8"/><stop offset="0.65" stop-color="#020403" stop-opacity="0.8"/><stop offset="0.88" stop-color="#020403" stop-opacity="0"/></linearGradient>
<linearGradient id="foot" x1="0" y1="0" x2="0" y2="1"><stop offset="0.7" stop-color="#020403" stop-opacity="0"/><stop offset="1" stop-color="#020403" stop-opacity="0.9"/></linearGradient>
<pattern id="scan" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="1" fill="#000000" fill-opacity="0.35"/></pattern>
</defs>
<rect width="1600" height="1000" fill="#020403"/>
<rect class="glow" width="1600" height="1000" fill="url(#halo)"/>
<g fill="none" stroke="#2fbf6a" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
${far}
${near}
</g>
<!-- calm the reading column and the message box at the foot -->
<rect width="1600" height="1000" fill="url(#calm)"/>
<rect width="1600" height="1000" fill="url(#foot)"/>
<rect width="1600" height="1000" fill="url(#scan)"/>
</svg>`
