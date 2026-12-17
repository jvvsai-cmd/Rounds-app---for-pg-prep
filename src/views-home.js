// Home: today's goal, one question, where you left off, saved items and events.
;(function () {
  const { h, hostOf } = window.UI
  const C = window.Content
  const Lib = window.Library
  const DAILY_GOAL = 5
  const SHOWN = 3

  const DAY_MS = 86400000
  const WEEK = 7
  const today = () => new Date().toLocaleDateString('en-CA')
  const dayOffset = n => new Date(Date.now() - n * DAY_MS).toLocaleDateString('en-CA')

  const daysUntil = date => Math.ceil((Date.parse(date) - Date.parse(today())) / DAY_MS)

  // The last seven days, oldest first, marked if any question was answered.
  function weekStrip(history) {
    return h('div', { class: 'week', 'aria-label': 'Last 7 days' }, Array.from({ length: WEEK }, (_, i) => {
      const day = dayOffset(WEEK - 1 - i)
      const count = (history || {})[day] || 0
      const letter = new Date(Date.parse(day)).toLocaleDateString('en', { weekday: 'narrow', timeZone: 'UTC' })
      return h('span', { class: count ? 'dot on' : 'dot', title: `${day}: ${count} answered` }, letter)
    }))
  }

  // First topic of the chosen residency year that still has an unwatched video.
  function nextUp(app) {
    const year = app.state.year || 1
    for (const topic of window.Specialties.topicsOf(app.specialty).filter(t => t.year === year)) {
      const video = window.Videos.videos.find(v => v.topic === topic.id && !app.state.watched[v.id])
      if (video) return { topic, video }
    }
    return null
  }

  function greeting(name) {
    const hour = new Date().getHours()
    const part = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'
    return `${part}, ${name.replace(/^Dr\.?\s+/, 'Dr. ')}`
  }

  const questionsHere = app => C.questions.filter(q => window.Specialties.specialtyOf(q.topic) === app.specialty)

  function goalCard(app) {
    const { streak, day, todayCount, history } = app.state.quiz
    const ids = new Set(questionsHere(app).map(q => q.id))
    if (!ids.size) {
      const name = window.Specialties.get(app.specialty).name
      return h('section', { class: 'card' }, h('h3', null, name),
        h('p', { class: 'muted' }, `The syllabus is indexed: ${window.Specialties.topicsOf(app.specialty).length} topics. Questions and videos are not added yet.`),
        h('button', { class: 'wide primary', onclick: () => app.openSubject(null) }, 'Browse the syllabus'))
    }
    const due = window.Logic.dueIds(app.state.quiz, today()).filter(id => ids.has(id)).length
    const done = day === today() ? todayCount : 0
    const pct = Math.min(100, Math.round((done / DAILY_GOAL) * 100))
    return h('section', { class: 'card' },
      h('div', { class: 'row' },
        h('strong', null, `Today: ${done} of ${DAILY_GOAL} questions`),
        h('span', { class: 'tag' }, `${streak} day streak`)),
      h('div', { class: 'bar', role: 'progressbar', 'aria-valuenow': String(pct), 'aria-valuemin': '0', 'aria-valuemax': '100' },
        h('span', { style: `width:${pct}%` })),
      weekStrip(history),
      due > 0 && h('p', { class: 'muted' }, `${due} question${due === 1 ? '' : 's'} due for review`),
      h('button', { class: 'wide', onclick: () => app.openTopic('__practice') }, due > 0 ? 'Review and practise' : done >= DAILY_GOAL ? 'Keep practising' : 'Practise now'))
  }

  const rowButton = (title, detail, onclick) =>
    h('button', { class: 'row-btn', onclick }, h('strong', null, title), h('small', null, detail))

  function upcomingEvents(app) {
    return app.resources.filter(r => r.kind === 'event' && r.date >= today()).sort((a, b) => a.date.localeCompare(b.date)).slice(0, SHOWN)
  }

  function topResources(app) {
    const all = [...Lib.resources, ...app.resources]
    const voted = all.filter(r => (app.votes[r.id] || 0) > 0).sort((a, b) => app.votes[b.id] - app.votes[a.id])
    const area = window.Specialties.get(app.specialty).name
    const mine = voted.filter(r => r.area === area)
    return (mine.length ? mine : all.filter(r => r.url && r.area === area)).slice(0, SHOWN)
  }

  function home(app) {
    const recent = window.Specialties.topicsOf(app.specialty).find(t => t.id === app.state.recentTopic)
    const watching = window.Videos.videos.find(v => v.id === app.state.recentVideo && window.Specialties.specialtyOf(v.topic) === app.specialty)
    const pool = questionsHere(app)
    const events = upcomingEvents(app)
    const examDate = app.state.examDate
    const exam = examDate ? daysUntil(examDate) : null
    const next = nextUp(app)
    const savedCount = app.mine.saved.length
    return [
      h('h2', null, greeting(app.me.name)),
      exam && h('p', { class: 'exam' }, exam >= 0 ? `${exam} days to your exam` : 'Exam date has passed. Update it in Profile.'),
      goalCard(app),
      next && [h('h3', null, `Up next · Year ${app.state.year || 1}`), rowButton(next.topic.title, `${next.video.title} · ${next.video.mins} min`, () => app.openVideo(next.video.id))],
      pool.length > 0 && [h('h3', null, 'Question of the day'), window.Views.questionCard(app, pool[Math.floor(Date.parse(today()) / DAY_MS) % pool.length])],
      recent && [h('h3', null, 'Continue'), rowButton(recent.title, `${window.Syllabus.subjects.find(s => s.id === recent.subject).title}`, () => app.openTopic(recent.id))],
      watching && [h('h3', null, 'Continue watching'), rowButton(watching.title, `${watching.by} · ${watching.mins} min`, () => app.openVideo(watching.id))],
      savedCount > 0 && rowButton(`Saved for later (${savedCount})`, 'Your bookmarked resources', () => app.openLibrary({ kind: 'saved' })),
      h('h3', null, 'Upcoming events'),
      events.length
        ? events.map(e => rowButton(e.title, `${e.date}${e.note ? ` · ${e.note}` : ''}`, () => e.url && window.open(e.url, '_blank', 'noopener')))
        : rowButton('No events yet', 'Add a conference or CME so everyone can see it', () => app.openLibrary({ kind: 'event' })),
      h('h3', null, app.votes && Object.keys(app.votes).length ? 'Most useful resources' : 'Start here'),
      topResources(app).map(r => rowButton(r.title, `${window.Library.kindLabels[r.kind]} · ${hostOf(r.url) || 'Textbook'}`, () => r.url && window.open(r.url, '_blank', 'noopener')))
    ]
  }

  window.Views = { ...window.Views, home }
})()
