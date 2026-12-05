import type { Register, ThemeSetArgs } from 'claude-code'

import { LOOK } from './look.js'
import { SCENE } from './scene.js'
import { SOUND } from './sound.js'

// Newest look first; a build that refuses sound or style gets the next one down.
const LOOKS: ThemeSetArgs[] = [{ ...LOOK, sound: SOUND }, LOOK, { colors: LOOK.colors, backdrop: LOOK.backdrop }]

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    for (const look of LOOKS) {
      try {
        const set = await $.theme.set(look)
        if (!set.isDrawn) {
          $.ui.log(set.reason)
        }
        break
      } catch (error) {
        $.ui.log(String(error))
      }
    }
    $.ui.status('root@phosphor:~$ ▌')
    $.ui.toast('> link established · access granted')

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if ((e.surface !== 'desktop' && e.surface !== 'mobile') || e.props.scene !== 'rain') {
      return next(e)
    }
    const { Shader, Svg } = $.ui.resolve(e)

    return (
      <Shader module="./crt.ts">
        <Svg source={SCENE} alt="Slow green digital rain behind the conversation" isInteractive />
      </Shader>
    )
  })
}
