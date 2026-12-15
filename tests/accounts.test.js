const test = require('node:test')
const assert = require('node:assert')
const A = require('../src/accounts.js')

const google = { id: 'g1', email: 'asha@gmail.com', name: 'Asha Rao' }

test('cleans phone numbers and rejects impossible ones', () => {
  assert.strictEqual(A.normalizePhone('+91 98765-43210'), '+919876543210')
  assert.strictEqual(A.normalizePhone('(020) 7946 0958'), '02079460958')
  assert.strictEqual(A.normalizePhone(''), '')
  assert.strictEqual(A.normalizePhone('12345'), '')
  assert.strictEqual(A.normalizePhone('1'.repeat(16)), '')
})

test('creates an account once and keeps the profile on later sign-ins', () => {
  const first = A.upsertUser({}, google)
  const edited = A.updateProfile(first, 'g1', { name: 'Dr. Asha', phone: '9876543210', dept: 'ED', role: 'Registrar' })
  const again = A.upsertUser(edited, { ...google, email: 'asha.new@gmail.com' })
  assert.strictEqual(again.g1.name, 'Dr. Asha')
  assert.strictEqual(again.g1.phone, '9876543210')
  assert.strictEqual(again.g1.email, 'asha.new@gmail.com')
  assert.strictEqual(first.g1.phone, '')
})

test('rejects a bad phone number and keeps a blank name unchanged', () => {
  const users = A.upsertUser({}, google)
  assert.throws(() => A.updateProfile(users, 'g1', { phone: 'abc' }), /phone/i)
  assert.strictEqual(A.updateProfile(users, 'g1', { name: '  ', phone: '' }).g1.name, 'Asha Rao')
})

test('finds people by name, department, Gmail or any part of a phone number', () => {
  let users = A.upsertUser({}, google)
  users = A.upsertUser(users, { id: 'g2', email: 'ben@gmail.com', name: 'Ben Okafor' })
  users = A.updateProfile(users, 'g2', { phone: '+919876543210', dept: 'Cardiology' })
  const ids = q => A.searchUsers(users, q, 'g1').map(u => u.id)
  assert.deepStrictEqual(ids('ben@gmail'), ['g2'])
  assert.deepStrictEqual(ids('cardio'), ['g2'])
  assert.deepStrictEqual(ids('98765 43210'), ['g2'])
  assert.deepStrictEqual(ids(''), ['g2'])
  assert.deepStrictEqual(ids('asha'), [])
})
