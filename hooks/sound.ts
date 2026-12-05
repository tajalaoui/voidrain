import type { ThemeSound } from 'claude-code'

// Quiet on purpose: it plays for hours beside work.
export const SOUND: ThemeSound = {
  ambience: {
    layers: [
      { wave: 'brown', drone: true, gain: 0.14, filter: { type: 'lowpass', hz: 320 } }, // server-room hum
      { wave: 'sine', drone: true, notes: ['A1', 'E2'], gain: 0.06, tremolo: { hz: 0.12, depth: 0.35 } },
      { wave: 'crackle', scatter: 0.5, gain: 0.04, filter: { type: 'highpass', hz: 3000 }, release: 0.05 }, // data static
      { wave: 'square', scatter: 0.12, notes: ['C6', 'G6', 'D7'], gain: 0.025, release: 0.05, filter: { type: 'lowpass', hz: 4000 } },
    ],
  },
  cues: {
    send: { layers: [{ wave: 'square', notes: ['A5', 'E6'], step: 0.04, release: 0.06, gain: 0.16, filter: { type: 'lowpass', hz: 3000 } }] },
    tool: { layers: [{ wave: 'sine', notes: ['E6'], release: 0.04, gain: 0.07 }] },
    done: { layers: [{ wave: 'triangle', notes: ['E5', 'B5'], step: 0.08, release: 0.25, gain: 0.22 }] },
    ask: { layers: [{ wave: 'triangle', notes: ['B5', 0, 'B5'], step: 0.09, release: 0.12, gain: 0.2 }] },
    error: { layers: [{ wave: 'saw', notes: ['E2', 'C2'], step: 0.12, release: 0.3, gain: 0.16, filter: { type: 'lowpass', hz: 700 } }] },
    compact: { layers: [{ wave: 'white', release: 0.4, gain: 0.08, filter: { type: 'bandpass', hz: 2000, to: 400 } }] },
    click: { layers: [{ wave: 'square', notes: ['C5', 'D5', 'E5', 'G5', 'A5'], release: 0.05, gain: 0.08, filter: { type: 'lowpass', hz: 2500 } }] },
  },
}
