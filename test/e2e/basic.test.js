import test from 'ava'
import { ap, $ } from './avapup.js'

test('should load game and display phone interface', ap(async t => {
  await t.goto()

  t.true(await t.exists($.keypad))
  t.true(await t.exists($.dialedNumber))
  t.true(await t.exists($.callButton))
  t.true(await t.exists($.hangupButton))
  t.true(await t.exists($.terminal))
}))

test('should be responsive on mobile viewport', ap(async t => {
  await t.goto()
  await t.page.setViewport({ width: 375, height: 667 })

  t.true(await t.exists($.keypad))
  t.true(await t.exists($.terminal))

  // Should still be able to interact
  await t.click($.key('5'))
  const dialed = await t.getText($.dialedNumber)
  t.is(dialed, '5')
}))

test('should display calling state on display', ap(async t => {
  await t.goto()

  await t.click($.key('0'))
  await t.click($.callButton)

  const hasCallingClass = await t.hasClass($.dialedNumber, 'calling')
  t.true(hasCallingClass)

  await t.click($.hangupButton)

  const stillCalling = await t.hasClass($.dialedNumber, 'calling')
  t.false(stillCalling)
}))

test('should show multiple terminal entries', ap(async t => {
  await t.goto()

  // Make multiple actions
  await t.click($.key('5'))
  await t.click($.key('5'))
  await t.click($.key('5'))
  await t.click($.callButton)
  await t.click($.hangupButton)

  await t.click($.key('0'))
  await t.click($.callButton)

  const entryCount = await t.count($.terminalEntry)
  t.true(entryCount > 3)
}))
