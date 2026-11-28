import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// The dusk phase of circadian-ui: plum surfaces, warm cream text, the orange ring as accent.
const { theme, problems } = makeColors({
  label: 'Circadian dusk',
  only: 'dark',
  roles: { accent: '#fa8c42', danger: '#f15565', success: '#59c08c', warning: '#f2b43c', pro: '#b486ea' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#251736',
        'surface-1': '#2f1f42',
        'surface-2': '#342447',
        'surface-3': '#39294c',
        'text-primary': '#fdf0e2',
        'text-secondary': '#e4cfe8',
        'text-muted': '#d0bfd9',
      },
    },
  },
})

const PAGE = '#251736'

// Faint stars in the upper sky, as on the demo page. They give the frosted panels
// something to blur. Fixed positions from a small seeded generator.
function stars(count: number): string {
  let seed = 7
  const rand = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  let out = ''

  for (let i = 0; i < count; i++) {
    const x = (rand() * 200).toFixed(1)
    const y = (rand() * 60).toFixed(1)
    const r = (0.05 + rand() * 0.08).toFixed(2)
    const o = (0.25 + rand() * 0.5).toFixed(2)
    const pace = ['s1', 's2', 's3'][Math.floor(rand() * 3)]
    const delay = (rand() * -11).toFixed(1)
    out += `<circle class="${pace}" style="animation-delay:${delay}s" cx="${x}" cy="${y}" r="${r}" fill="#fdf0e2" fill-opacity="${o}"/>`
  }

  return out
}

// A slow, faint twinkle: each star dims to under half and back over 6 to 11 seconds,
// far below anything that reads as flashing. With reduced motion they rest at full.
const TWINKLE = `<style>
  @keyframes twinkle { 0%, 100% { opacity: 1 } 50% { opacity: 0.45 } }
  circle { animation: twinkle 6s ease-in-out infinite }
  .s2 { animation-duration: 8.5s }
  .s3 { animation-duration: 11s }
</style>`

// The dusk sky of the circadian-ui demo page, turned over: a warm glow at the top
// fading into the page color. Still, so it looks the same with reduced motion.
// Scaled evenly (slice), so the stars stay round: a window narrower than 2:1 crops
// the sides, a wider one a little of the top and foot.
const SKY = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#c2506a"/>
      <stop offset="0.3" stop-color="#5a2468"/>
      <stop offset="0.7" stop-color="${PAGE}"/>
      <stop offset="1" stop-color="${PAGE}"/>
    </linearGradient>
  </defs>
  ${TWINKLE}
  <rect width="200" height="100" fill="url(#sky)"/>
  ${stars(260)}
</svg>`

// The panels, the sidebar among them, are frosted glass veiled in the page color.
// At the foot the sky is the page color too, so the panel around the message box
// still meets it without an edge, while higher up the sidebar shows the sky through.
const LOOK: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'dusk-sky', glass: { tint: '#251834', opacity: 0.16, blur: 48 } },
}

// circadian-ui sets headings in Clash Display and text in General Sans. A theme can
// only name a generic font, so headings take the closest match: bold, tight sans.
const STYLED: ThemeSetArgs = {
  ...LOOK,
  style: {
    Text: { fontFamily: ['sans'] },
    Heading: { fontFamily: ['sans'], fontWeight: 'bold', letterSpacing: -1 },
  },
}

export const register: Register = on => {
  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={SKY} alt="A dusk sky fading from rose to deep plum, with faintly twinkling stars" isInteractive />
  })

  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    // No status line for isDrawn: on a reload the app may attach a moment later and
    // still draw the look, which left a stale "no attached client" line behind.
    try {
      await $.theme.set(STYLED)
    } catch (error) {
      // A build that refuses `style` still gets the colors and the sky.
      $.ui.log(String(error))
      await $.theme.set(LOOK)
    }

    $.ui.status(undefined)

    return next(e)
  })
}
