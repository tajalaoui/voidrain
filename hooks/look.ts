import type { ThemeSetArgs } from 'claude-code'

import { checkColors, makeColors } from './make-colors.js'

const SURFACES = ['#020403', '#080d0a', '#0b120d', '#111a13'] as const
export const TEXT = { primary: '#d8f7e1', secondary: '#a9d9b7', muted: '#76b088' } as const
export { SURFACES }

const made = makeColors({
  label: 'Phosphor',
  id: 'phosphor',
  only: 'dark',
  roles: { accent: '#00c853', danger: '#ff5c7a', success: '#39ff88', warning: '#ffd23f', pro: '#3ee6ff' },
  dark: {
    gray: {
      anchors: {
        'surface-0': SURFACES[0],
        'surface-1': SURFACES[1],
        'surface-2': SURFACES[2],
        'surface-3': SURFACES[3],
        'text-primary': TEXT.primary,
        'text-secondary': TEXT.secondary,
        'text-muted': TEXT.muted,
      },
    },
    git: { added: '#39ff88', removed: '#ff5c7a' },
  },
})

// makeColors keeps only a seed's hue; these pin the palette's exact colors.
Object.assign(made.theme.inputs.dark!, {
  // A deeper green fill keeps white labels and the toggle knob readable; neon stays in text.
  'role-accent-fill': '#008236',
  'role-accent-fill-hover': '#006e2c',
  'role-accent-on': '#ffffff',
  'role-pro-fill-hover': '#00a3b0',
  'gray-0': '#ffffff', // borders are a tint of gray-0, so pure white keeps dividers visible
  'role-accent-300': '#39ff88',
  'role-success-250': '#39ff88',
  'role-danger-250': '#ff7a91',
  'role-warning-300': '#ffd23f',
  'role-pro-300': '#3ee6ff',
  'role-warning-on': SURFACES[0],
  'bg-user-message': '#08200f',
  'text-user-message': TEXT.primary,
})

// Text rows sit on near-opaque fills so the moving backdrop never costs readability.
export const LOOK: ThemeSetArgs = {
  colors: made.theme,
  backdrop: { scene: 'rain', glass: { blur: 8, tint: '#020403', opacity: 0.8 } },
  style: {
    Text: { fontFamily: ['mono'], fontSize: 14, lineHeight: 22 },
    Heading: { fontFamily: ['mono'], fontWeight: 'bold', letterSpacing: 1 },
    // A command line: a neon bar and a > chevron at the left.
    UserMessage: {
      backgroundColor: '#08200f',
      color: TEXT.primary,
      padding: 12,
      paddingLeft: 24,
      fill: { vector: { viewBox: [40, 40], slice: [30, 4, 4, 16], paths: [
        { d: 'M0 0H40V40H0Z', color: '#08200f' },
        { d: 'M0 0H3V40H0Z', color: '#39ff88' },
        { d: 'M7 19L11 23L7 27', strokeWidth: 1.5, color: '#39ff88' },
      ] } },
    },
    // A thin green frame: quiet enough to repeat for each run of a reply.
    AssistantMessage: { backgroundColor: '#020403', color: TEXT.primary, borderColor: '#0f3a1d', borderWidth: 1, radius: 2, padding: 14 },
    ToolUse: {
      fontFamily: ['mono'],
      color: '#39ff88',
      backgroundColor: '#060a07',
      paddingX: 10,
      fill: { vector: { viewBox: [20, 20], slice: [2, 2, 2, 4], paths: [
        { d: 'M0 0H20V20H0Z', color: '#060a07' },
        { d: 'M0 0H2V20H0Z', color: '#00c853' },
      ] } },
    },
  },
}

export const problems = [...made.problems, ...checkColors(made.theme)]
