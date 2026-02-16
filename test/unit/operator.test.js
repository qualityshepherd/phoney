import test from 'ava'
import * as Operator from '../../src/state-operator.js'

const mockPhoneDirectory = {
  5554357: {
    name: 'Mrs. Chen',
    keywords: ['chen', 'help', 'cat', 'missing']
  },
  5550891: {
    name: "Chen's Daughter - Library",
    keywords: ['library', 'daughter', 'lisa', 'chen']
  },
  5558387: {
    name: 'Paws & Claws Veterinary',
    keywords: ['vet', 'veterinary', 'paws', 'claws', 'animal', 'doctor']
  },
  0: {
    name: 'Operator',
    isOperator: true
  }
}

test('formatNumber handles operator', t => {
  t.is(Operator.formatNumber('0'), '0 (Operator)')
})

test('formatNumber handles 7-digit numbers', t => {
  t.is(Operator.formatNumber('5551234'), '555-1234')
})

test('formatNumber handles 10-digit numbers', t => {
  t.is(Operator.formatNumber('5555551234'), '555-5551234')
})

test('formatNumber returns other lengths as-is', t => {
  t.is(Operator.formatNumber('123'), '123')
  t.is(Operator.formatNumber('12345678901'), '12345678901')
})

test('extractKeywords splits on whitespace', t => {
  const keywords = Operator.extractKeywords('Test Name Here')
  t.deepEqual(keywords, ['test', 'name', 'here'])
})

test('findSuggestedNumbers finds matches by keywords', t => {
  const knownNumbers = new Set()
  const callHistory = [
    { transcript: 'I need to call the library' }
  ]
  
  const suggestions = Operator.findSuggestedNumbers(mockPhoneDirectory, callHistory, knownNumbers, 3)
  
  t.true(suggestions.length > 0)
  t.is(suggestions[0].number, '5550891')
})

test('findSuggestedNumbers ignores known numbers', t => {
  const knownNumbers = new Set(['5550891'])
  const callHistory = [
    { transcript: 'library' }
  ]
  
  const suggestions = Operator.findSuggestedNumbers(mockPhoneDirectory, callHistory, knownNumbers, 3)
  
  const hasLibrary = suggestions.some(s => s.number === '5550891')
  t.false(hasLibrary)
})

test('findSuggestedNumbers ignores operator', t => {
  const knownNumbers = new Set()
  const callHistory = [
    { transcript: 'operator' }
  ]
  
  const suggestions = Operator.findSuggestedNumbers(mockPhoneDirectory, callHistory, knownNumbers, 3)
  
  const hasOperator = suggestions.some(s => s.number === '0')
  t.false(hasOperator)
})

test('findSuggestedNumbers is case insensitive', t => {
  const knownNumbers = new Set()
  const callHistory = [
    { transcript: 'LIBRARY HOURS?' }
  ]
  
  const suggestions = Operator.findSuggestedNumbers(mockPhoneDirectory, callHistory, knownNumbers, 3)
  
  const hasLibrary = suggestions.some(s => s.number === '5550891')
  t.true(hasLibrary)
})

test('findSuggestedNumbers scores by keyword length', t => {
  const knownNumbers = new Set()
  const callHistory = [
    { transcript: 'veterinary clinic for animals' }
  ]
  
  const suggestions = Operator.findSuggestedNumbers(mockPhoneDirectory, callHistory, knownNumbers, 3)
  
  t.true(suggestions.length > 0)
  t.is(suggestions[0].number, '5558387')
})

test('findSuggestedNumbers respects maxResults', t => {
  const knownNumbers = new Set()
  const callHistory = [
    { transcript: 'chen library veterinary' }
  ]
  
  const suggestions = Operator.findSuggestedNumbers(mockPhoneDirectory, callHistory, knownNumbers, 2)
  
  t.is(suggestions.length, 2)
})

test('getMainMenu returns correct structure', t => {
  const result = Operator.getMainMenu()
  
  t.is(result.type, 'menu')
  t.truthy(result.message)
  t.true(result.message.includes('directory assistance'))
  t.true(result.message.includes('discovered numbers'))
  t.true(result.message.includes('duck quack'))
})

test('buildDirectoryMenu shows suggestions', t => {
  const knownNumbers = new Set()
  const callHistory = [
    { transcript: 'library' }
  ]
  
  const result = Operator.buildDirectoryMenu(mockPhoneDirectory, callHistory, knownNumbers)
  
  t.is(result.type, 'menu')
  t.truthy(result.message)
  t.truthy(result.suggestions)
  t.true(result.suggestions.length > 0)
})

test('buildDirectoryMenu shows empty message when no suggestions', t => {
  const knownNumbers = new Set(['5554357', '5550891', '5558387'])
  const callHistory = [
    { transcript: 'library' }
  ]
  
  const result = Operator.buildDirectoryMenu(mockPhoneDirectory, callHistory, knownNumbers)
  
  t.is(result.type, 'menu')
  t.true(result.message.includes('No new numbers'))
})

test('buildDiscoveredMenu lists known numbers', t => {
  const knownNumbers = new Set(['5554357', '5550891'])
  
  const result = Operator.buildDiscoveredMenu(mockPhoneDirectory, knownNumbers)
  
  t.is(result.type, 'menu')
  t.truthy(result.message)
  t.truthy(result.knownArray)
  t.is(result.knownArray.length, 2)
  t.true(result.message.includes('Mrs. Chen'))
})

test('buildDiscoveredMenu shows empty message when no numbers', t => {
  const knownNumbers = new Set()
  
  const result = Operator.buildDiscoveredMenu(mockPhoneDirectory, knownNumbers)
  
  t.is(result.type, 'menu')
  t.true(result.message.includes('No numbers in your directory'))
})

test('handleMainMenu press 1 returns directory', t => {
  const knownNumbers = new Set()
  const callHistory = [{ transcript: 'library' }]
  
  const result = Operator.handleMainMenu('1', mockPhoneDirectory, callHistory, knownNumbers)
  
  t.is(result.type, 'menu')
  t.truthy(result.suggestions)
})

test('handleMainMenu press 2 returns discovered', t => {
  const knownNumbers = new Set(['5554357'])
  const callHistory = []
  
  const result = Operator.handleMainMenu('2', mockPhoneDirectory, callHistory, knownNumbers)
  
  t.is(result.type, 'menu')
  t.truthy(result.knownArray)
})

test('handleMainMenu press 3 returns duck', t => {
  const knownNumbers = new Set()
  const callHistory = []
  
  const result = Operator.handleMainMenu('3', mockPhoneDirectory, callHistory, knownNumbers)
  
  t.is(result.type, 'duck')
  t.true(result.message.includes('QUACK'))
})

test('handleMainMenu press 9 repeats menu', t => {
  const knownNumbers = new Set()
  const callHistory = []
  
  const result = Operator.handleMainMenu('9', mockPhoneDirectory, callHistory, knownNumbers)
  
  t.is(result.type, 'menu')
  t.true(result.message.includes('How may I assist'))
})

test('handleMainMenu invalid digit returns error', t => {
  const knownNumbers = new Set()
  const callHistory = []
  
  const result = Operator.handleMainMenu('7', mockPhoneDirectory, callHistory, knownNumbers)
  
  t.is(result.type, 'error')
})

test('handleDirectoryMenu press 9 goes back', t => {
  const directoryCache = []
  
  const result = Operator.handleDirectoryMenu('9', directoryCache)
  
  t.is(result.type, 'back_to_main')
})

test('handleDirectoryMenu selecting number returns found', t => {
  const directoryCache = [
    { number: '5550891', contact: mockPhoneDirectory['5550891'] }
  ]
  
  const result = Operator.handleDirectoryMenu('1', directoryCache)
  
  t.is(result.type, 'found')
  t.is(result.number, '5550891')
  t.true(result.autoConnect)
})

test('handleDirectoryMenu invalid selection returns error', t => {
  const directoryCache = [
    { number: '5550891', contact: mockPhoneDirectory['5550891'] }
  ]
  
  const result = Operator.handleDirectoryMenu('5', directoryCache)
  
  t.is(result.type, 'error')
})

test('handleDiscoveredMenu press 9 goes back', t => {
  const knownArray = []
  
  const result = Operator.handleDiscoveredMenu('9', mockPhoneDirectory, knownArray)
  
  t.is(result.type, 'back_to_main')
})

test('handleDiscoveredMenu selecting number returns found', t => {
  const knownArray = ['5554357']
  
  const result = Operator.handleDiscoveredMenu('1', mockPhoneDirectory, knownArray)
  
  t.is(result.type, 'found')
  t.is(result.number, '5554357')
  t.false(result.autoConnect)
})
