// Server only. Doctor accounts: each function returns a new users object.
const MIN_PHONE_DIGITS = 7
const MAX_PHONE_DIGITS = 15
const MAX_SEARCH_RESULTS = 50
const LIMITS = { name: 60, dept: 40, role: 40, stage: 40 }

const digitsOf = text => String(text || '').replace(/\D/g, '')

function normalizePhone(raw) {
  const text = String(raw || '').trim()
  const digits = digitsOf(text)
  if (digits.length < MIN_PHONE_DIGITS || digits.length > MAX_PHONE_DIGITS) return ''
  return (text.startsWith('+') ? '+' : '') + digits
}

const publicUser = ({ id, name, email, phone, dept, role, stage }) => ({ id, name, email, phone, dept, role, stage: stage || '' })

function upsertUser(users, { id, email, name }) {
  const existing = users[id]
  const user = existing
    ? { ...existing, email }
    : { id, email, name: name.slice(0, LIMITS.name), phone: '', dept: '', role: '', stage: '', saved: [], reads: {} }
  return { ...users, [id]: user }
}

const clean = (value, max) => String(value || '').trim().slice(0, max)

function updateProfile(users, id, { name, phone, dept, role, stage }) {
  const wantsPhone = String(phone || '').trim() !== ''
  const normalized = normalizePhone(phone)
  if (wantsPhone && !normalized) throw new Error('Enter a phone number with 7 to 15 digits.')
  const user = users[id]
  const next = {
    ...user,
    name: clean(name, LIMITS.name) || user.name,
    phone: normalized,
    dept: clean(dept, LIMITS.dept),
    role: clean(role, LIMITS.role),
    stage: stage === undefined ? user.stage : clean(stage, LIMITS.stage)
  }
  return { ...users, [id]: next }
}

function searchUsers(users, query, excludeId) {
  const text = String(query || '').trim().toLowerCase()
  const digits = digitsOf(text)
  const matches = user => {
    if (!text) return true
    const words = `${user.name} ${user.dept} ${user.role} ${user.email}`.toLowerCase()
    return words.includes(text) || (digits.length >= 3 && digitsOf(user.phone).includes(digits))
  }
  return Object.values(users)
    .filter(user => user.email && user.id !== excludeId && matches(user))
    .slice(0, MAX_SEARCH_RESULTS)
    .map(publicUser)
}

module.exports = { normalizePhone, upsertUser, updateProfile, searchUsers, publicUser }
