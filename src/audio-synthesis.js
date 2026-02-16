// Pure audio synthesis configs - no side effects

export const DTMF_FREQUENCIES = {
  1: [697, 1209],
  2: [697, 1336],
  3: [697, 1477],
  4: [770, 1209],
  5: [770, 1336],
  6: [770, 1477],
  7: [852, 1209],
  8: [852, 1336],
  9: [852, 1477],
  '*': [941, 1209],
  0: [941, 1336],
  '#': [941, 1477]
}

export const createToneConfig = (f1, f2, duration = 0.2) => ({
  type: 'tone',
  frequencies: [f1, f2],
  duration,
  gain: 0.1
})

export const createKeyToneConfig = (key) => {
  const frequencies = DTMF_FREQUENCIES[key]
  if (!frequencies) return null
  return createToneConfig(frequencies[0], frequencies[1], 0.15)
}

export const createHangupConfig = () => ({
  type: 'noise',
  duration: 0.1,
  gain: 0.15,
  filterFreq: 800,
  decay: 500
})

export const createDuckQuackConfig = () => ({
  type: 'duck',
  quacks: [
    { startFreq: 800, endFreq: 200, duration: 0.3, delay: 0, gain: 0.3 },
    { startFreq: 750, endFreq: 180, duration: 0.25, delay: 0.3, gain: 0.25 }
  ]
})

// Pure audio playback logic (returns instructions, doesn't play)
export const playTone = (context, config) => {
  if (!config) return null

  const osc1 = context.createOscillator()
  const osc2 = context.createOscillator()
  const gainNode = context.createGain()

  osc1.frequency.value = config.frequencies[0]
  osc2.frequency.value = config.frequencies[1]

  osc1.connect(gainNode)
  osc2.connect(gainNode)
  gainNode.connect(context.destination)

  gainNode.gain.setValueAtTime(0, context.currentTime)
  gainNode.gain.linearRampToValueAtTime(config.gain, context.currentTime + 0.01)
  gainNode.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + config.duration)

  osc1.start()
  osc2.start()
  osc1.stop(context.currentTime + config.duration)
  osc2.stop(context.currentTime + config.duration)

  return { osc1, osc2 }
}

export const playNoise = (context, config) => {
  const noise = context.createBufferSource()
  const buffer = context.createBuffer(1, 4410, 44100)
  const data = buffer.getChannelData(0)

  for (let i = 0; i < data.length; i++) {
    data[i] = (Math.random() * 2 - 1) * 0.3 * Math.exp(-i / config.decay)
  }

  const filter = context.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = config.filterFreq

  const gainNode = context.createGain()
  gainNode.gain.value = config.gain

  noise.buffer = buffer
  noise.connect(filter)
  filter.connect(gainNode)
  gainNode.connect(context.destination)
  noise.start()

  return { noise }
}

export const playDuck = (context, config) => {
  const nodes = []

  config.quacks.forEach((quack, index) => {
    setTimeout(() => {
      const osc = context.createOscillator()
      const gain = context.createGain()
      const now = context.currentTime

      osc.frequency.setValueAtTime(quack.startFreq, now)
      osc.frequency.exponentialRampToValueAtTime(quack.endFreq, now + quack.duration * 0.8)

      gain.gain.setValueAtTime(0, now)
      gain.gain.linearRampToValueAtTime(quack.gain, now + 0.02)
      gain.gain.setValueAtTime(quack.gain, now + quack.duration * 0.6)
      gain.gain.exponentialRampToValueAtTime(0.001, now + quack.duration)

      osc.connect(gain)
      gain.connect(context.destination)

      osc.start(now)
      osc.stop(now + quack.duration)

      nodes.push({ osc, gain })
    }, quack.delay * 1000)
  })

  return nodes
}
