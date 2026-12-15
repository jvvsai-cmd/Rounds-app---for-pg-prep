// Server only. Checks a Google sign-in token without any outside library.
const crypto = require('node:crypto')

const CERTS_URL = 'https://www.googleapis.com/oauth2/v3/certs'
const CERTS_CACHE_MS = 3600000
const ISSUERS = ['accounts.google.com', 'https://accounts.google.com']

const decode = part => Buffer.from(part, 'base64url')
const parseJson = part => JSON.parse(decode(part).toString('utf8'))

async function verifyIdToken(token, { clientId, getCerts, now = Date.now() }) {
  const parts = String(token).split('.')
  if (parts.length !== 3) throw new Error('Malformed token')
  const [head, body, signature] = parts
  const header = parseJson(head)
  if (header.alg !== 'RS256') throw new Error('Unsupported algorithm')

  const jwk = (await getCerts()).keys.find(key => key.kid === header.kid)
  if (!jwk) throw new Error('Unknown signing key')
  const valid = crypto.verify('RSA-SHA256', Buffer.from(`${head}.${body}`),
    crypto.createPublicKey({ key: jwk, format: 'jwk' }), decode(signature))
  if (!valid) throw new Error('Bad signature')

  const claims = parseJson(body)
  const trusted = ISSUERS.includes(claims.iss) && claims.aud === clientId &&
    claims.exp * 1000 > now && claims.email_verified === true && claims.sub && claims.email
  if (!trusted) throw new Error('Token not accepted')
  return { id: String(claims.sub), email: String(claims.email).toLowerCase(), name: claims.name || claims.email }
}

// Google's public keys, fetched at most once an hour.
function googleCerts() {
  let cached = null
  let fetchedAt = 0
  return async () => {
    if (cached && Date.now() - fetchedAt < CERTS_CACHE_MS) return cached
    const res = await fetch(CERTS_URL)
    if (!res.ok) throw new Error('Could not load Google keys')
    cached = await res.json()
    fetchedAt = Date.now()
    return cached
  }
}

module.exports = { verifyIdToken, googleCerts }
