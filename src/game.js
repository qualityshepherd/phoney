// Game orchestrator - coordinates pure state with side effects
import * as GameState from './state-game.js'
import * as Operator from './state-operator.js'
import * as Render from './dom.js'
import { createAudioPlayer } from './audio-player.js'
import { AVAILABLE_GAMES, DEFAULT_GAME } from '../data/game-registry.js'

export const createGame = () => {
  // Mutable refs (unavoidable for DOM/localStorage)
  let state = GameState.createInitialState()
  let gameData = null
  let phoneDirectory = null
  let audio = null
  let elements = null
  const operatorCache = { menu: 'main', directoryCache: [], knownArray: [] }

  // Load game data
  const loadGame = async (gameId) => {
    try {
      const gameModule = await import(`../data/${gameId}/data.js`)
      gameData = gameModule.GAME_DATA

      const easterEggsModule = await import('../data/easter-eggs/data.js')
      const EASTER_EGGS = easterEggsModule.EASTER_EGGS

      phoneDirectory = {
        ...EASTER_EGGS,
        ...gameData.phoneDirectory
      }

      state = GameState.createInitialState()
      gameData.config.startingNumbers.forEach(num => {
        state = GameState.addKnownNumber(state, num)
      })

      elements.terminal.innerHTML = ''
      Render.logToTerminal(elements.terminal, '', gameData.config.description)

      localStorage.setItem('phoney_selected_game', gameId)
      console.log(`Loaded game: ${gameData.config.title}`)
    } catch (error) {
      console.error('Failed to load game:', error)
      Render.logToTerminal(elements.terminal, '', 'ERROR: Failed to load game data.')
    }
  }

  // Handle operator menu navigation
  const handleOperatorInput = (digit) => {
    if (!state.onOperatorCall) return

    let response

    if (operatorCache.menu === 'main') {
      response = Operator.handleMainMenu(digit, phoneDirectory, state.callHistory, state.knownNumbers)

      if (response.type === 'menu') {
        operatorCache.menu = digit === '1' ? 'directory' : digit === '2' ? 'discovered' : 'main'
        if (response.suggestions) operatorCache.directoryCache = response.suggestions
        if (response.knownArray) operatorCache.knownArray = response.knownArray
      }
    } else if (operatorCache.menu === 'directory') {
      response = Operator.handleDirectoryMenu(digit, operatorCache.directoryCache)
      if (response.type === 'back_to_main') {
        operatorCache.menu = 'main'
        response = Operator.getMainMenu()
      }
    } else if (operatorCache.menu === 'discovered') {
      response = Operator.handleDiscoveredMenu(digit, phoneDirectory, operatorCache.knownArray)
      if (response.type === 'back_to_main') {
        operatorCache.menu = 'main'
        response = Operator.getMainMenu()
      }
    }

    if (!response) return

    switch (response.type) {
      case 'menu':
        Render.logToTerminal(elements.terminal, '', response.message)
        break

      case 'duck':
        audio.playDuckQuack()
        Render.logToTerminal(elements.terminal, '', response.message)
        setTimeout(() => {
          if (state.onOperatorCall) {
            const mainMenu = Operator.getMainMenu()
            Render.logToTerminal(elements.terminal, '', mainMenu.message)
            operatorCache.menu = 'main'
          }
        }, 1500)
        break

      case 'found':
        Render.logToTerminal(elements.terminal, 'OPERATOR', response.message)

        if (response.autoConnect) {
          Render.logToTerminal(elements.terminal, '', 'AUTO-CONNECTING...')
          setTimeout(() => {
            if (!state.currentlyPlaying) return

            state = GameState.addKnownNumber(state, response.number)
            state = GameState.setOnOperatorCall(state, false)
            state = GameState.clearDialedNumber(state)
            operatorCache.menu = 'main'

            state = GameState.dialDigit(state, ...response.number.split(''))
            Render.renderDialedNumber(elements.dialedNumberDisplay, state.dialedNumber)

            setTimeout(() => playCall(), 500)
          }, 1000)
        } else {
          state = GameState.addKnownNumber(state, response.number)
        }
        break

      case 'error':
        Render.logToTerminal(elements.terminal, 'OPERATOR', response.message)

        // Re-display current menu after error
        setTimeout(() => {
          if (!state.onOperatorCall) return

          let currentMenu
          if (operatorCache.menu === 'main') {
            currentMenu = Operator.getMainMenu()
          } else if (operatorCache.menu === 'directory') {
            currentMenu = Operator.buildDirectoryMenu(phoneDirectory, state.callHistory, state.knownNumbers)
          } else if (operatorCache.menu === 'discovered') {
            currentMenu = Operator.buildDiscoveredMenu(phoneDirectory, state.knownNumbers)
          }

          if (currentMenu) {
            Render.logToTerminal(elements.terminal, '', currentMenu.message)
          }
        }, 800)
        break
    }
  }

  // Handle call placement
  const playCall = async () => {
    if (state.dialedNumber === '' || state.currentlyPlaying || state.inMenu) return

    const number = state.dialedNumber
    state = GameState.setCurrentlyPlaying(state, true)
    Render.setCallingState(elements.dialedNumberDisplay, true)

    // *69 LAST CALL RETURN
    if (number === '*69') {
      audio.playTone(440, 480, 1.0)

      if (state.lastIncomingNumber) {
        const formattedNumber = Render.formatNumber(state.lastIncomingNumber)
        Render.logToTerminal(elements.terminal, '', `LAST INCOMING CALL: ${formattedNumber}`)
        state = GameState.addKnownNumber(state, state.lastIncomingNumber)

        setTimeout(() => {
          state = GameState.setCurrentlyPlaying(state, false)
          Render.setCallingState(elements.dialedNumberDisplay, false)
        }, 2000)
      } else {
        Render.logToTerminal(elements.terminal, '', 'NO INCOMING CALLS RECORDED.')
        setTimeout(() => {
          state = GameState.setCurrentlyPlaying(state, false)
          Render.setCallingState(elements.dialedNumberDisplay, false)
        }, 2000)
      }
      return
    }

    // OPERATOR
    if (number === '0') {
      audio.playTone(440, 480, 1.0)
      Render.logToTerminal(elements.terminal, '', 'CONNECTING TO OPERATOR...')

      state = GameState.setOnOperatorCall(state, true)
      operatorCache.menu = 'main'

      setTimeout(() => {
        if (!state.currentlyPlaying) return
        const response = Operator.getMainMenu()
        Render.logToTerminal(elements.terminal, '', response.message)
      }, 1200)
      return
    }

    const contact = phoneDirectory[number]

    if (contact) {
      audio.playTone(440, 480, 2.0)
      Render.logToTerminal(elements.terminal, '', `DIALING ${Render.formatNumber(number)}...`)

      setTimeout(async () => {
        if (!state.currentlyPlaying) return

        if (contact.synthesizeDuck) {
          audio.playDuckQuack()
        }

        Render.logToTerminal(elements.terminal, contact.name.toUpperCase(), contact.transcript)

        if (contact.audioFile) {
          try {
            const response = await fetch(contact.audioFile, { method: 'HEAD' })
            if (response.ok) {
              elements.messageAudio.src = contact.audioFile
              elements.messageAudio.play().catch(e => console.warn('Audio playback failed:', e))
            }
          } catch (e) {
            // File doesn't exist, skip audio
          }
        }

        state = GameState.addCallToHistory(state, number, contact)
        contact.unlocksNumbers?.forEach(num => {
          state = GameState.addKnownNumber(state, num)
        })
        saveState()

        if (contact.solvesMystery) {
          setTimeout(() => Render.showVictoryScreen(gameData), 3000)
        }
      }, 2000)
    } else {
      audio.playTone(480, 620, 1.5)
      Render.logToTerminal(elements.terminal, '', 'ERR: NUMBER NOT IN SERVICE.')
    }
  }

  // Handle incoming calls
  const simulateIncomingCall = () => {
    if (state.currentlyPlaying || state.inMenu) return

    const unknownNumbers = Object.keys(phoneDirectory).filter(num =>
      num !== '0' &&
      !phoneDirectory[num].isOperator &&
      !phoneDirectory[num].isEasterEgg &&
      !state.knownNumbers.has(num)
    )

    if (unknownNumbers.length === 0) return

    const randomNumber = unknownNumbers[Math.floor(Math.random() * unknownNumbers.length)]
    const contact = phoneDirectory[randomNumber]

    state = GameState.setLastIncomingNumber(state, randomNumber)

    audio.playTone(440, 480, 0.5)
    Render.logToTerminal(elements.terminal, '', 'INCOMING CALL...')

    setTimeout(() => {
      const teaser = contact.transcript.split('.')[0] + '... *click*'
      Render.logToTerminal(elements.terminal, 'UNKNOWN', teaser)
      Render.logToTerminal(elements.terminal, '', 'CALL DISCONNECTED. (DIAL *69 TO TRACE)')
      saveState()
    }, 1500)
  }

  const startIncomingCallTimer = () => {
    const minDelay = 3 * 60 * 1000
    const maxDelay = 8 * 60 * 1000
    const randomDelay = Math.random() * (maxDelay - minDelay) + minDelay

    setTimeout(() => {
      simulateIncomingCall()
      startIncomingCallTimer()
    }, randomDelay)
  }

  // Terminate call
  const terminateCall = () => {
    state = GameState.endCall(state)
    operatorCache.menu = 'main'
    Render.clearDisplay(elements.dialedNumberDisplay)
    elements.messageAudio.pause()
    elements.messageAudio.currentTime = 0
    audio.stopCurrent()
    audio.playHangupClick()
    Render.setCallingState(elements.dialedNumberDisplay, false)
    Render.logToTerminal(elements.terminal, '', 'CONNECTION TERMINATED.')
  }

  // Game menu
  const showGameMenu = () => {
    state = GameState.setInMenu(state, true)
    Render.clearDisplay(elements.dialedNumberDisplay)

    const currentGameId = localStorage.getItem('phoney_selected_game') || DEFAULT_GAME
    Render.showGameMenu(elements.terminal, AVAILABLE_GAMES, currentGameId)
  }

  const handleMenuSelection = async (digit) => {
    if (digit === '#') {
      state = GameState.setInMenu(state, false)
      Render.clearDisplay(elements.dialedNumberDisplay)
      Render.logToTerminal(elements.terminal, '', 'MENU CLOSED.')
      return
    }

    const selection = parseInt(digit)
    if (selection >= 1 && selection <= AVAILABLE_GAMES.length) {
      const selectedGame = AVAILABLE_GAMES[selection - 1]
      state = GameState.setInMenu(state, false)
      Render.clearDisplay(elements.dialedNumberDisplay)

      Render.logToTerminal(elements.terminal, '', `LOADING ${selectedGame.title.toUpperCase()}...`)

      localStorage.removeItem('phoney_terminal_save')
      await loadGame(selectedGame.id)
    }
  }

  // Persistence
  const saveState = () => {
    localStorage.setItem('phoney_terminal_save', JSON.stringify(GameState.serialize(state)))
  }

  const loadSavedState = () => {
    const saved = localStorage.getItem('phoney_terminal_save')
    if (saved) {
      try {
        state = GameState.deserialize(JSON.parse(saved))
      } catch (e) {
        console.error('Save data corrupt. Resetting.')
        localStorage.removeItem('phoney_terminal_save')
      }
    }
  }

  // Event handlers
  const handleKeyPress = (digit) => {
    if (state.inMenu) {
      handleMenuSelection(digit)
      audio.playKey(digit)
      return
    }

    if (state.onOperatorCall) {
      handleOperatorInput(digit)
      audio.playKey(digit)
      return
    }

    if (digit === '#') {
      showGameMenu()
      audio.playKey(digit)
      return
    }

    state = GameState.dialDigit(state, digit)
    Render.renderDialedNumber(elements.dialedNumberDisplay, state.dialedNumber)
    audio.playKey(digit)
  }

  // Initialize
  const init = async (domElements) => {
    elements = domElements
    audio = createAudioPlayer()

    // Setup event listeners
    const keys = document.querySelectorAll('.key')
    keys.forEach(key => {
      key.addEventListener('click', (e) => {
        const btn = e.target.closest('.key')
        const digit = btn.dataset.number
        handleKeyPress(digit)
      })
    })

    elements.callButton.addEventListener('click', playCall)
    elements.hangupButton.addEventListener('click', terminateCall)

    // Load game
    const savedGame = localStorage.getItem('phoney_selected_game') || DEFAULT_GAME
    await loadGame(savedGame)
    loadSavedState()
    startIncomingCallTimer()
  }

  return { init }
}
