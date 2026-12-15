// Pure state changes: each returns a new state, or the same one if nothing changed.
;(function () {
  const XP_PER_ANSWER = 10
  const DAY_MS = 86400000

  const IDENTIFIER_PATTERNS = [
    ['phone or ID number', /\b\d{7,}\b/],
    ['record number', /\b(mrn|uhid|ip\s?no|patient\s?id)\b\s*[:#-]?\s*\d+/i],
    ['email address', /\S+@\S+\.\S+/],
    ['full date', /\b\d{1,2}[/.-]\d{1,2}[/.-]\d{2,4}\b/]
  ]

  const toggle = (list, value) =>
    list.includes(value) ? list.filter(v => v !== value) : [...list, value]

  const updateById = (list, id, change) =>
    list.map(item => (item.id === id ? { ...item, ...change(item) } : item))

  function findIdentifiers(text) {
    return IDENTIFIER_PATTERNS.filter(([, re]) => re.test(text)).map(([label]) => label)
  }

  function sendMessage(state, chatId, text, now, link = null) {
    const clean = text.trim()
    if (!clean && !link) return state
    const message = { author: state.me, text: clean, at: now, ...(link ? { link } : {}) }
    return { ...state, chats: updateById(state.chats, chatId, c => ({ messages: [...c.messages, message] })) }
  }

  function toggleJoin(state, chatId) {
    return { ...state, chats: updateById(state.chats, chatId, c => ({ members: toggle(c.members, state.me) })) }
  }

  const dmId = (a, b) => `dm-${[a, b].sort().join('-')}`

  function openDm(state, otherId) {
    const id = dmId(state.me, otherId)
    if (state.chats.some(c => c.id === id)) return state
    const chat = { id, type: 'dm', members: [state.me, otherId], messages: [] }
    return { ...state, chats: [...state.chats, chat] }
  }

  function nextStreak(quiz, today) {
    if (quiz.lastDay === today) return quiz.streak
    const gap = (Date.parse(today) - Date.parse(quiz.lastDay)) / DAY_MS
    return gap === 1 ? quiz.streak + 1 : 1
  }

  // Leitner boxes: days until a question is due again, by box. A miss goes back to box 1.
  const REVIEW_DAYS = [0, 1, 3, 7, 14, 30]
  const MAX_BOX = REVIEW_DAYS.length - 1

  const addDays = (day, n) => new Date(Date.parse(day) + n * DAY_MS).toISOString().slice(0, 10)

  function dueIds(quiz, today) {
    return Object.entries(quiz.srs || {}).filter(([, e]) => e.due <= today).sort((x, y) => x[1].due.localeCompare(y[1].due)).map(([id]) => id)
  }

  function answerQuiz(state, question, choice, today) {
    const { quiz } = state
    const prev = quiz.srs && quiz.srs[question.id]
    if (prev && prev.due > today) return state
    const right = choice === question.answer
    const firstTry = !(question.id in quiz.answered)
    const box = right ? Math.min((prev ? prev.box : 1) + 1, MAX_BOX) : 1
    return {
      ...state,
      quiz: {
        xp: quiz.xp + (firstTry && right ? XP_PER_ANSWER : 0),
        streak: nextStreak(quiz, today),
        lastDay: today,
        day: today,
        todayCount: quiz.day === today ? (quiz.todayCount || 0) + 1 : 1,
        answered: firstTry ? { ...quiz.answered, [question.id]: choice } : quiz.answered,
        srs: { ...quiz.srs, [question.id]: { box, due: addDays(today, REVIEW_DAYS[box]), last: choice } },
        history: { ...quiz.history, [today]: ((quiz.history || {})[today] || 0) + 1 }
      }
    }
  }

  const api = { findIdentifiers, sendMessage, toggleJoin, openDm, dmId, answerQuiz, dueIds }
  if (typeof module !== 'undefined') module.exports = api
  else window.Logic = api
})()
