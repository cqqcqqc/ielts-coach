import test from 'node:test'
import assert from 'node:assert/strict'
import { correctToBand, overall, tokens, evaluate } from './scoring.ts'
test('score boundaries', () => {
  assert.equal(correctToBand(30), 7)
  assert.equal(correctToBand(29), 6.5)
  assert.equal(overall(7, 7, 6.5, 6.5), 7)
  assert.equal(overall(6.5, 6, 6, 6.5), 6.5)
})
test('dictation and writing', () => {
  assert.deepEqual(tokens('  One, TWO! '), ['one', 'two'])
  assert.equal(evaluate('hello '.repeat(250)).wc, 250)
})
