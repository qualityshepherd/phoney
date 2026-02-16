import test from 'ava'
import { ap, $ } from './avapup.js'

test('should dial starting number and receive response', ap(async t => {
  await t.goto()

  // Dial 555-HELP (555-4357)
  await t.click($.key('5'))
  await t.click($.key('5'))
  await t.click($.key('5'))
  await t.click($.key('4'))
  await t.click($.key('3'))
  await t.click($.key('5'))
  await t.click($.key('7'))

  await t.click($.callButton)

  // Wait for response
  await t.wait(3000)

  const terminalText = await t.getText($.terminal)
  t.true(terminalText.includes('MRS. CHEN') || terminalText.includes('chen'))
}))

test('should hang up and clear call state', ap(async t => {
  await t.goto()

  // Start a call
  await t.click($.key('5'))
  await t.click($.key('5'))
  await t.click($.key('5'))
  await t.click($.key('4'))
  await t.click($.key('3'))
  await t.click($.key('5'))
  await t.click($.key('7'))
  await t.click($.callButton)

  await t.wait(500)
  await t.click($.hangupButton)

  const terminalText = await t.getText($.terminal)
  t.true(terminalText.includes('TERMINATED'))

  const dialed = await t.getText($.dialedNumber)
  t.is(dialed, '')
}))

test('should show error for invalid number', ap(async t => {
  await t.goto()

  // Dial invalid number
  await t.click($.key('1'))
  await t.click($.key('2'))
  await t.click($.key('3'))
  await t.click($.key('4'))
  await t.click($.key('5'))
  await t.click($.key('6'))
  await t.click($.key('7'))

  await t.click($.callButton)
  await t.wait(2000)

  const terminalText = await t.getText($.terminal)
  t.true(terminalText.includes('NOT IN SERVICE') || terminalText.includes('ERR'))
}))

test('should prevent dialing while on a call', ap(async t => {
  await t.goto()

  // Start call
  await t.click($.key('0'))
  await t.click($.callButton)

  // Try to dial another number
  await t.click($.key('5'))
  await t.click($.key('5'))
  await t.click($.key('5'))
  await t.click($.callButton)

  await t.wait(2000)

  // Should still be on operator call
  const terminalText = await t.getText($.terminal)
  t.true(terminalText.includes('OPERATOR'))
}))

test('should handle *69 with no incoming calls', ap(async t => {
  await t.goto()

  await t.click($.key('*'))
  await t.click($.key('6'))
  await t.click($.key('9'))

  await t.click($.callButton)
  await t.wait(2500)

  const terminalText = await t.getText($.terminal)
  t.true(terminalText.includes('NO INCOMING CALLS'))
}))
