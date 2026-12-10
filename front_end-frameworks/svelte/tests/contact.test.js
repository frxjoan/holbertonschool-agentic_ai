import test from 'node:test'
import assert from 'node:assert/strict'

import { isContactFormComplete } from '../src/services/contact.js'

test('An empty form is incomplete', () => {
  const form = {
    name: '',
    email: '',
    message: '',
  }

  assert.equal(isContactFormComplete(form), false)
})

test('A form with a missing field is incomplete', () => {
  const form = {
    name: 'Shao',
    email: '',
    message: 'Hello',
  }

  assert.equal(isContactFormComplete(form), false)
})

test('Whitespace does not count as a completed field', () => {
  const form = {
    name: 'Shao',
    email: 'example@example.com',
    message: '   ',
  }

  assert.equal(isContactFormComplete(form), false)
})

test('A completed form returns true', () => {
  const form = {
    name: 'Shao',
    email: 'example@example.com',
    message: 'Hello',
  }

  assert.equal(isContactFormComplete(form), true)
})

test('Missing properties are rejected', () => {
  const form = {
    name: 'Shao',
    email: 'example@example.com',
  }

  assert.equal(isContactFormComplete(form), false)
})
