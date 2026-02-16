// Entry point - functional game initialization
import { createGame } from './game.js'

// Kick it off
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init)
} else {
  init()
}

async function init () {
  const elements = {
    dialedNumberDisplay: document.getElementById('dialedNumber'),
    callButton: document.getElementById('callButton'),
    hangupButton: document.getElementById('hangupButton'),
    terminal: document.getElementById('terminal'),
    messageAudio: document.getElementById('messageAudio')
  }

  if (!elements.dialedNumberDisplay || !elements.terminal) {
    console.error('CRITICAL: Terminal or Display elements missing from DOM.')
    return
  }

  const game = createGame()
  await game.init(elements)
}
