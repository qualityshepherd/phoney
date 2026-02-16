import test from 'ava'
import { ap, $ } from './avapup.js'

test('should dial operator (0) and show menu', ap(async t => {
  await t.goto()
  
  await t.click($.key('0'))
  await t.click($.callButton)
  
  await t.wait(2000)
  
  const terminalText = await t.getText($.terminal)
  t.true(terminalText.includes('OPERATOR'))
  t.true(terminalText.includes('directory assistance'))
}))

test('should navigate operator menu with keypad', ap(async t => {
  await t.goto()
  
  // Dial operator
  await t.click($.key('0'))
  await t.click($.callButton)
  await t.wait(2000)
  
  // Press 3 for duck quack
  await t.click($.key('3'))
  await t.wait(500)
  
  const terminalText = await t.getText($.terminal)
  t.true(terminalText.includes('QUACK'))
}))

test('should persist state across page reloads', ap(async t => {
  await t.goto()
  
  // Make a call to unlock a new number
  await t.click($.key('5'))
  await t.click($.key('5'))
  await t.click($.key('5'))
  await t.click($.key('4'))
  await t.click($.key('3'))
  await t.click($.key('5'))
  await t.click($.key('7'))
  await t.click($.callButton)
  await t.wait(3000)
  await t.click($.hangupButton)
  
  // Reload page
  await t.goto()
  await t.wait(1000)
  
  // Check that state persisted by calling operator and checking discovered numbers
  await t.click($.key('0'))
  await t.click($.callButton)
  await t.wait(2000)
  
  // Press 2 for discovered numbers
  await t.click($.key('2'))
  await t.wait(500)
  
  // Should show Mrs. Chen in discovered numbers
  const terminalText = await t.getText($.terminal)
  t.true(terminalText.includes('Mrs. Chen') || terminalText.includes('Chen'))
}))

test('should close game menu when pressing # again', ap(async t => {
  await t.goto()
  
  // Open menu
  await t.click($.key('#'))
  await t.wait(500)
  
  // Close menu
  await t.click($.key('#'))
  await t.wait(500)
  
  const terminalText = await t.getText($.terminal)
  t.true(terminalText.includes('MENU CLOSED'))
}))
