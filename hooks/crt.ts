import { dot, length, mix, picture, scene, shader, smoothstep, vec2, vec4 } from 'claude-code/shader'

// Over the rain Svg: a slight CRT bulge and dark edges. It ignores the pointer.
export default shader({
  fps: 30,
  passes: [
    picture(p => {
      const c = vec2(p.uv - 0.5)
      const base = scene.sample(vec2(c * (1 - 0.06 * dot(c, c)) + 0.5))
      return vec4(base.rgb * mix(0.35, 1, smoothstep(0.8, 0.3, length(c))), 1)
    }),
  ],
})
