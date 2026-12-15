const test = require('node:test')
const assert = require('node:assert')
const crypto = require('node:crypto')
const { verifyIdToken } = require('../src/google.js')
const { makeSigner } = require('./helpers.js')

const CLIENT = 'client-123'
const signer = makeSigner(CLIENT)
const verify = token => verifyIdToken(token, { clientId: CLIENT, getCerts: signer.getCerts })

test('accepts a correctly signed token and returns the account', async () => {
  const who = await verify(signer.mint({ sub: '42', email: 'Dr.Rao@Gmail.com', name: 'Asha Rao' }))
  assert.deepStrictEqual(who, { id: '42', email: 'dr.rao@gmail.com', name: 'Asha Rao' })
})

test('rejects tokens meant for another app, expired, or from another issuer', async () => {
  await assert.rejects(verify(signer.mint({ aud: 'someone-else' })))
  await assert.rejects(verify(signer.mint({ exp: Math.floor(Date.now() / 1000) - 10 })))
  await assert.rejects(verify(signer.mint({ iss: 'https://evil.example' })))
})

test('rejects unverified email and missing email', async () => {
  await assert.rejects(verify(signer.mint({ email_verified: false })))
  await assert.rejects(verify(signer.mint({ email: undefined })))
})

test('rejects a forged signature, a changed payload and an unknown key', async () => {
  const other = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 }).privateKey
  await assert.rejects(verify(signer.mint({}, { key: other })))
  const [h, , s] = signer.mint().split('.')
  const forged = Buffer.from(JSON.stringify({ iss: 'accounts.google.com', aud: CLIENT, sub: '9', email: 'x@gmail.com', email_verified: true, exp: 9999999999 })).toString('base64url')
  await assert.rejects(verify(`${h}.${forged}.${s}`))
  await assert.rejects(verify(signer.mint({}, { header: { kid: 'nope' } })))
})

test('rejects other algorithms and garbage', async () => {
  await assert.rejects(verify(signer.mint({}, { header: { alg: 'none' } })))
  await assert.rejects(verify('not-a-token'))
  await assert.rejects(verify(undefined))
})
