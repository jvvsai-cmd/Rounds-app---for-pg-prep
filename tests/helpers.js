// Test-only: makes Google-style sign-in tokens with a throwaway key.
const crypto = require('node:crypto')

function makeSigner(clientId, kid = 'test-key') {
  const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 })
  const jwk = { ...publicKey.export({ format: 'jwk' }), kid, alg: 'RS256', use: 'sig' }
  const getCerts = async () => ({ keys: [jwk] })
  const part = obj => Buffer.from(JSON.stringify(obj)).toString('base64url')

  function mint(claims = {}, { header = {}, key = privateKey } = {}) {
    const body = {
      iss: 'https://accounts.google.com', aud: clientId, sub: '1001', email: 'a@gmail.com',
      email_verified: true, name: 'Dr. A', exp: Math.floor(Date.now() / 1000) + 3600, ...claims
    }
    const signed = `${part({ alg: 'RS256', typ: 'JWT', kid, ...header })}.${part(body)}`
    const signature = crypto.sign('RSA-SHA256', Buffer.from(signed), key).toString('base64url')
    return `${signed}.${signature}`
  }

  return { getCerts, mint, privateKey }
}

module.exports = { makeSigner }
