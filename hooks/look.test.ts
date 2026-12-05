import { expect, test } from 'claude-code/testing'

import { LOOK, problems, SURFACES, TEXT } from './look.js'
import { SCENE } from './scene.js'

const luminance = (hex: string) =>
  [1, 3, 5]
    .map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map(c => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i]!, 0)

const contrast = (a: string, b: string) => {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y)
  return (high! + 0.05) / (low! + 0.05)
}

test('Desktop will paint the theme and every color name is known', () => {
  expect(problems.filter(l => l.startsWith("Desktop won't paint") || l.includes('paints nothing'))).toEqual([])
})

test('text stays readable on every surface and fill', () => {
  const ink = LOOK.colors!.inputs.dark!
  const pairs: [string, string, number][] = [
    ...SURFACES.flatMap((s): [string, string, number][] => [
      [TEXT.primary, s, 7],
      [TEXT.secondary, s, 7],
      [TEXT.muted, s, 4.5],
      [ink['role-accent-300']!, s, 4.5],
    ]),
    [ink['role-accent-on']!, ink['role-accent-fill']!, 4.5],
    [ink['role-accent-on']!, ink['role-accent-fill-hover']!, 4.5],
    [ink['text-user-message']!, ink['bg-user-message']!, 7],
  ]
  expect(pairs.filter(([a, b, min]) => contrast(a, b) < min)).toEqual([])
})

test('the rain scene fits the engine limits', () => {
  expect(SCENE.length < 45000).toBe(true)
  expect(/<image|<text|<!\[CDATA|href="[^#]/.test(SCENE)).toBe(false)
})
