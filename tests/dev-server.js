// Test-only: runs the app with a fake Google key so sign-in can be tried without a real client ID.
// Start with: node tests/dev-server.js   then open http://localhost:4174 and use /__mint?email=...
const http = require('node:http')
const os = require('node:os')
const fs = require('node:fs')
const path = require('node:path')
const { createApp } = require('../server.js')
const { makeSigner } = require('./helpers.js')

const PORT = 4174
const signer = makeSigner('dev-client-id')
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rounds-dev-'))
const app = createApp({ clientId: 'dev-client-id', getCerts: signer.getCerts, dbFile: path.join(dir, 'db.json'), discordInvite: 'https://discord.gg/dev-preview' })

http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost')
  if (url.pathname !== '/__mint') return app(req, res)
  const email = url.searchParams.get('email') || 'dev@gmail.com'
  const token = signer.mint({ sub: `dev-${email}`, email, name: url.searchParams.get('name') || email })
  res.writeHead(200, { 'Content-Type': 'text/plain' })
  res.end(token)
}).listen(PORT, '127.0.0.1')
