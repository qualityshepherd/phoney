// Pure state management - no mutations, no classes
export const createInitialState = () => ({
  dialedNumber: '',
  knownNumbers: new Set(),
  callHistory: [],
  currentlyPlaying: false,
  inMenu: false,
  onOperatorCall: false,
  operatorMenu: 'main',
  lastIncomingNumber: null
})

// Pure state transitions
export const dialDigit = (state, digit) => {
  if (state.dialedNumber.length >= 10) return state
  return { ...state, dialedNumber: state.dialedNumber + digit }
}

export const clearDialedNumber = (state) => ({
  ...state,
  dialedNumber: ''
})

export const addKnownNumber = (state, number) => {
  const knownNumbers = new Set(state.knownNumbers)
  knownNumbers.add(number)
  return { ...state, knownNumbers }
}

export const addCallToHistory = (state, number, contact, timestamp = new Date()) => ({
  ...state,
  callHistory: [
    ...state.callHistory,
    {
      number,
      contact: contact.name,
      transcript: contact.transcript,
      timestamp
    }
  ]
})

export const setCurrentlyPlaying = (state, playing) => ({
  ...state,
  currentlyPlaying: playing
})

export const setInMenu = (state, inMenu) => ({
  ...state,
  inMenu
})

export const setOnOperatorCall = (state, onOperatorCall) => ({
  ...state,
  onOperatorCall
})

export const setOperatorMenu = (state, menu) => ({
  ...state,
  operatorMenu: menu
})

export const setLastIncomingNumber = (state, number) => ({
  ...state,
  lastIncomingNumber: number
})

// Composite operations
export const endCall = (state) => ({
  ...state,
  currentlyPlaying: false,
  onOperatorCall: false,
  operatorMenu: 'main',
  inMenu: false,
  dialedNumber: ''
})

// Serialization
export const serialize = (state) => ({
  knownNumbers: Array.from(state.knownNumbers),
  callHistory: state.callHistory,
  lastIncomingNumber: state.lastIncomingNumber
})

export const deserialize = (data) => ({
  ...createInitialState(),
  knownNumbers: new Set(data.knownNumbers || []),
  callHistory: data.callHistory || [],
  lastIncomingNumber: data.lastIncomingNumber || null
})
