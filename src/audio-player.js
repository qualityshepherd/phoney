// Audio player - thin side-effect wrapper around pure synthesis
import * as synthesis from './audio-synthesis.js'

export const createAudioPlayer = () => {
  let context = null

  const init = () => {
    if (!context) {
      context = new (window.AudioContext || window.webkitAudioContext)()
    }
    return context
  }

  return {
    playKey: (key) => {
      const ctx = init()
      const config = synthesis.createKeyToneConfig(key)
      if (config) synthesis.playTone(ctx, config)
    },

    playTone: (f1, f2, duration) => {
      const ctx = init()
      const config = synthesis.createToneConfig(f1, f2, duration)
      synthesis.playTone(ctx, config)
    },

    playHangupClick: () => {
      const ctx = init()
      const config = synthesis.createHangupConfig()
      synthesis.playNoise(ctx, config)
    },

    playDuckQuack: () => {
      const ctx = init()
      const config = synthesis.createDuckQuackConfig()
      synthesis.playDuck(ctx, config)
    },

    stopCurrent: () => {
      // Nodes auto-cleanup after stop, nothing to do
    }
  }
}
