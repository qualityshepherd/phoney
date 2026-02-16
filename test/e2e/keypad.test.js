import test from 'ava'
import { ap, $ } from './avapup.js'

test('should dial numbers when clicking keypad', ap(async t => {
  await t.goto()
  
  await t.click($.key('5'))
  await t.click($.key('5'))
  await t.click($.key('5'))
  
  const dialed = await t.getText($.dialedNumber)
  t.is(dialed, '555')
}))

test('should limit dialed number to 10 digits', ap(async t => {
  await t.goto()
  
  for (let i = 0; i < 15; i++) {
    await t.click($.key('9'))
  }
  
  const dialed = await t.getText($.dialedNumber)
  t.is(dialed.length, 10)
}))

test('should handle rapid key presses', ap(async t => {
  await t.goto()
  
  // Rapid fire key presses
  for (let i = 0; i < 10; i++) {
    await t.click($.key('5'))
  }
  
  const dialed = await t.getText($.dialedNumber)
  t.is(dialed.length, 10)
}))

test('should show game menu when pressing #', ap(async t => {
  await t.goto()
  
  await t.click($.key('#'))
  await t.wait(500)
  
  const terminalText = await t.getText($.terminal)
  t.true(terminalText.includes('GAME SELECTION'))
  t.true(terminalText.includes('MISSING CAT'))
}))
