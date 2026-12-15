// Server only. Screens text that goes to shared places (rooms, cases, comments, library notes).
// It returns a short reason to show the person, or null when the text is fine.
// It is a first filter, not a judge: it blocks clear spam and abuse, and the flag button and curators do the rest.
// The same function can screen messages from a Discord bot later.

const ABUSE = [
  'fuck', 'fucking', 'motherfucker', 'bitch', 'bastard', 'asshole', 'cunt', 'dickhead', 'slut', 'whore',
  'madarchod', 'bhenchod', 'behenchod', 'chutiya', 'chutiye', 'harami', 'randi', 'gandu', 'bhosdi', 'bhosdike'
]
const ABUSE_RE = new RegExp(`(?<![a-z])(${ABUSE.join('|')})(?![a-z])`, 'i')

const SPAM_PHRASES = [
  'earn money', 'earn from home', 'work from home', 'make money', 'guaranteed pass', '100% pass', 'guaranteed selection',
  'leaked paper', 'leaked question', 'paper leak', 'click here', 'limited offer', 'buy now', 'whatsapp me', 'dm me for',
  'forex', 'crypto', 'bitcoin', 'casino', 'betting', 'lottery', 'loan offer', 'investment plan', 'free followers',
  'join my channel', 'subscribe to my'
]
const SHORTENER_HOSTS = ['bit.ly', 'tinyurl.com', 'cutt.ly', 'is.gd', 'rb.gy', 'goo.gl', 'shorturl.at', 'ow.ly', 't.co']
const SHORTENERS = new RegExp('\\b(' + SHORTENER_HOSTS.map(d => d.replace('.', '\\.')).join('|') + ')/', 'i')

const MAX_LINKS = 2
const REPEAT_CHAR = /(.)\1{9,}/
const REPEAT_WORD = /\b(\w{2,})\b(?:\s+\1\b){4,}/i
const SHOUT_MIN_LETTERS = 30
const SHOUT_RATIO = 0.7

const links = text => (text.match(/https?:\/\/\S+/gi) || []).length

function screen(...parts) {
  const text = parts.filter(Boolean).join(' \n ')
  const lower = text.toLowerCase()
  if (ABUSE_RE.test(lower)) return 'Please keep the language professional. That message was not posted.'
  if (SHORTENERS.test(text)) return 'Link shorteners are not allowed. Paste the full web address.'
  if (links(text) > MAX_LINKS) return `Share at most ${MAX_LINKS} links in one post.`
  if (SPAM_PHRASES.some(p => lower.includes(p))) return 'This looks like an advertisement or a scam, so it was not posted. If it is not, reword it.'
  if (REPEAT_CHAR.test(text) || REPEAT_WORD.test(text)) return 'Please remove the repeated characters or words.'
  const letters = text.replace(/[^A-Za-z]/g, '')
  if (letters.length >= SHOUT_MIN_LETTERS && letters.replace(/[^A-Z]/g, '').length / letters.length > SHOUT_RATIO) return 'Please do not write in capitals.'
  return null
}

// Stops one account from flooding a room. The history is kept in memory, per account.
function makeLimiter(max, windowMs) {
  const seen = new Map()
  return (uid, now) => {
    const recent = (seen.get(uid) || []).filter(t => now - t < windowMs)
    if (recent.length >= max) { seen.set(uid, recent); return false }
    seen.set(uid, [...recent, now])
    return true
  }
}

module.exports = { screen, makeLimiter, ABUSE, SPAM_PHRASES, SHORTENER_HOSTS }
