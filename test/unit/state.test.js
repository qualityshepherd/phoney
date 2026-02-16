import test from 'ava'
import * as GameState from '../../src/state-game.js'

test('createInitialState returns proper structure', t => {
  const state = GameState.createInitialState()
  
  t.is(state.dialedNumber, '')
  t.true(state.knownNumbers instanceof Set)
  t.is(state.knownNumbers.size, 0)
  t.deepEqual(state.callHistory, [])
  t.false(state.currentlyPlaying)
  t.false(state.inMenu)
  t.false(state.onOperatorCall)
  t.is(state.operatorMenu, 'main')
  t.is(state.lastIncomingNumber, null)
})

test('dialDigit adds digit to dialedNumber', t => {
  let state = GameState.createInitialState()
  
  state = GameState.dialDigit(state, '5')
  t.is(state.dialedNumber, '5')
  
  state = GameState.dialDigit(state, '5')
  state = GameState.dialDigit(state, '5')
  t.is(state.dialedNumber, '555')
})

test('dialDigit enforces 10 digit limit', t => {
  let state = GameState.createInitialState()
  
  for (let i = 0; i < 15; i++) {
    state = GameState.dialDigit(state, '9')
  }
  
  t.is(state.dialedNumber.length, 10)
})

test('dialDigit does not mutate original state', t => {
  const state1 = GameState.createInitialState()
  const state2 = GameState.dialDigit(state1, '5')
  
  t.is(state1.dialedNumber, '')
  t.is(state2.dialedNumber, '5')
  t.not(state1, state2)
})

test('clearDialedNumber returns empty string', t => {
  let state = GameState.createInitialState()
  state = GameState.dialDigit(state, '5')
  state = GameState.dialDigit(state, '5')
  state = GameState.dialDigit(state, '5')
  
  state = GameState.clearDialedNumber(state)
  t.is(state.dialedNumber, '')
})

test('addKnownNumber adds to set immutably', t => {
  const state1 = GameState.createInitialState()
  const state2 = GameState.addKnownNumber(state1, '5551234')
  
  t.false(state1.knownNumbers.has('5551234'))
  t.true(state2.knownNumbers.has('5551234'))
  t.not(state1.knownNumbers, state2.knownNumbers)
})

test('addKnownNumber handles duplicates', t => {
  let state = GameState.createInitialState()
  
  state = GameState.addKnownNumber(state, '5551234')
  state = GameState.addKnownNumber(state, '5551234')
  
  t.is(state.knownNumbers.size, 1)
})

test('addCallToHistory appends call', t => {
  const state1 = GameState.createInitialState()
  const contact = { name: 'Test', transcript: 'Hello' }
  const state2 = GameState.addCallToHistory(state1, '5551234', contact)
  
  t.is(state1.callHistory.length, 0)
  t.is(state2.callHistory.length, 1)
  t.is(state2.callHistory[0].number, '5551234')
  t.is(state2.callHistory[0].contact, 'Test')
  t.is(state2.callHistory[0].transcript, 'Hello')
  t.truthy(state2.callHistory[0].timestamp)
})

test('setCurrentlyPlaying toggles flag', t => {
  let state = GameState.createInitialState()
  
  state = GameState.setCurrentlyPlaying(state, true)
  t.true(state.currentlyPlaying)
  
  state = GameState.setCurrentlyPlaying(state, false)
  t.false(state.currentlyPlaying)
})

test('setInMenu toggles flag', t => {
  let state = GameState.createInitialState()
  
  state = GameState.setInMenu(state, true)
  t.true(state.inMenu)
  
  state = GameState.setInMenu(state, false)
  t.false(state.inMenu)
})

test('setOnOperatorCall toggles flag', t => {
  let state = GameState.createInitialState()
  
  state = GameState.setOnOperatorCall(state, true)
  t.true(state.onOperatorCall)
  
  state = GameState.setOnOperatorCall(state, false)
  t.false(state.onOperatorCall)
})

test('setOperatorMenu changes menu state', t => {
  let state = GameState.createInitialState()
  
  state = GameState.setOperatorMenu(state, 'directory')
  t.is(state.operatorMenu, 'directory')
  
  state = GameState.setOperatorMenu(state, 'discovered')
  t.is(state.operatorMenu, 'discovered')
})

test('setLastIncomingNumber sets number', t => {
  let state = GameState.createInitialState()
  
  state = GameState.setLastIncomingNumber(state, '5559999')
  t.is(state.lastIncomingNumber, '5559999')
})

test('endCall resets all call-related state', t => {
  let state = GameState.createInitialState()
  
  state = GameState.dialDigit(state, '5')
  state = GameState.setCurrentlyPlaying(state, true)
  state = GameState.setOnOperatorCall(state, true)
  state = GameState.setInMenu(state, true)
  state = GameState.setOperatorMenu(state, 'directory')
  
  state = GameState.endCall(state)
  
  t.is(state.dialedNumber, '')
  t.false(state.currentlyPlaying)
  t.false(state.onOperatorCall)
  t.false(state.inMenu)
  t.is(state.operatorMenu, 'main')
})

test('serialize converts state to plain object', t => {
  let state = GameState.createInitialState()
  state = GameState.addKnownNumber(state, '5551234')
  state = GameState.addKnownNumber(state, '5559999')
  
  const contact = { name: 'Test', transcript: 'Hello' }
  state = GameState.addCallToHistory(state, '5551234', contact)
  state = GameState.setLastIncomingNumber(state, '5559999')
  
  const serialized = GameState.serialize(state)
  
  t.true(Array.isArray(serialized.knownNumbers))
  t.is(serialized.knownNumbers.length, 2)
  t.true(serialized.knownNumbers.includes('5551234'))
  t.is(serialized.callHistory.length, 1)
  t.is(serialized.lastIncomingNumber, '5559999')
})

test('deserialize converts plain object back to state', t => {
  const data = {
    knownNumbers: ['5551234', '5559999'],
    callHistory: [
      { number: '5551234', contact: 'Test', transcript: 'Hello' }
    ],
    lastIncomingNumber: '5559999'
  }
  
  const state = GameState.deserialize(data)
  
  t.true(state.knownNumbers instanceof Set)
  t.true(state.knownNumbers.has('5551234'))
  t.true(state.knownNumbers.has('5559999'))
  t.is(state.callHistory.length, 1)
  t.is(state.callHistory[0].number, '5551234')
  t.is(state.lastIncomingNumber, '5559999')
})

test('deserialize handles empty data', t => {
  const state = GameState.deserialize({})
  
  t.is(state.knownNumbers.size, 0)
  t.is(state.callHistory.length, 0)
  t.is(state.lastIncomingNumber, null)
})

test('state transitions are pure', t => {
  const state1 = GameState.createInitialState()
  const state2 = GameState.dialDigit(state1, '5')
  const state3 = GameState.addKnownNumber(state2, '5551234')
  
  // Original states unchanged
  t.is(state1.dialedNumber, '')
  t.is(state2.dialedNumber, '5')
  t.false(state1.knownNumbers.has('5551234'))
  t.false(state2.knownNumbers.has('5551234'))
  t.true(state3.knownNumbers.has('5551234'))
})
