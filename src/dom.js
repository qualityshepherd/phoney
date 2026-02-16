// DOM rendering - pure display logic
export const formatNumber = (number) => {
  if (number === '0') return '0 (Operator)'
  if (number.length === 7) return `555-${number.slice(3)}`
  if (number.length === 10) return `${number.slice(0, 3)}-${number.slice(3)}`
  return number
}

export const renderDialedNumber = (display, number) => {
  display.textContent = number
}

export const setCallingState = (display, calling) => {
  if (calling) {
    display.classList.add('calling')
  } else {
    display.classList.remove('calling')
  }
}

export const logToTerminal = (terminal, sender, text) => {
  const entry = document.createElement('div')
  entry.className = 'terminal-entry'

  if (sender && sender !== 'SYSTEM') {
    entry.innerHTML = `<span class="sender">${sender}:</span> <span class="text">${text}</span>`
  } else {
    entry.innerHTML = `<span class="text">${text}</span>`
  }

  terminal.prepend(entry)
}

export const showGameMenu = (terminal, availableGames, currentGameId) => {
  let menuText = 'GAME SELECTION MENU\n\n'

  availableGames.forEach((game, index) => {
    const isCurrent = game.id === currentGameId
    const marker = isCurrent ? ' (CURRENT)' : ''
    menuText += `${index + 1}. ${game.title.toUpperCase()}${marker}\n`
  })

  menuText += '\n#. CANCEL\n\nDIAL TO SELECT...'

  logToTerminal(terminal, '', menuText)
}

export const showVictoryScreen = (gameData) => {
  const solveMessage = document.createElement('div')
  solveMessage.className = 'victory-overlay'
  solveMessage.innerHTML = `
    <div class="victory-content" style="
      position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%);
      background: #333; padding: 40px; border: 4px solid #ffb000; text-align: center;
      box-shadow: 0 0 100px rgba(0,0,0,0.9); z-index: 1000;
    ">
        <h2 style="color: #ffb000;">CASE CLOSED</h2>
        <p style="color: #eee;">${gameData.config.victoryMessage || 'Mystery solved!'}</p>
        <button onclick="localStorage.clear(); location.reload();" style="
          background: #444; color: #fff; border: 1px solid #666; padding: 10px 20px; cursor: pointer;
        ">NEW GAME</button>
    </div>
  `
  document.body.appendChild(solveMessage)
}

export const clearDisplay = (display) => {
  display.textContent = ''
}
