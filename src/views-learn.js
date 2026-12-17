// Learn: the syllabus index. Subject, then topic, then notes, videos, practice and reading.
;(function () {
  const { h } = window.UI
  const C = window.Content
  const S = window.Syllabus
  const V = window.Videos
  const L = window.Logic
  const PRACTICE = '__practice'
  const PRACTICE_SIZE = 5
  const YEAR_LABEL = { 1: 'Year 1', 2: 'Year 2', 3: 'Year 3' }

  const today = () => new Date().toLocaleDateString('en-CA')
  const list = items => h('ul', { class: 'notes' }, items.map(text => h('li', null, text)))
  const noteOf = topic => C.topics.find(n => n.id === (topic.note || topic.id))
  const hasNote = topic => Boolean(noteOf(topic))
  const videosOf = topic => V.videos.filter(v => v.topic === topic.id)
  const watchedIn = (app, videos) => videos.filter(v => app.state.watched[v.id]).length
  const inSubject = id => S.topics.filter(t => t.subject === id)
  const inYear = (app, topic) => app.learnYear === 'all' || topic.year === app.learnYear
  const Sp = window.Specialties
  const paperOf = app => Sp.papersOf(app.specialty).find(p => p.id === app.learnPaper)
  // A paper lists whole subjects, and may add single topics from elsewhere.
  const inPaper = (app, topic) => {
    const p = paperOf(app)
    return !p || p.subjects.includes(topic.subject) || (p.topics || []).includes(topic.id)
  }
  const questionsHere = app => C.questions.filter(q => Sp.specialtyOf(q.topic) === app.specialty)
  const videosHere = app => V.videos.filter(v => Sp.specialtyOf(v.topic) === app.specialty)

  function questionCard(app, q) {
    const entry = (app.state.quiz.srs || {})[q.id]
    const done = Boolean(entry) && entry.due > today()
    const chosen = done ? entry.last : undefined
    const mark = i => {
      if (!done) return 'option'
      if (i === q.answer) return 'option right'
      return i === chosen ? 'option wrong' : 'option'
    }
    const saved = Boolean((app.state.saved || {})[q.id])
    return h('article', { class: 'card' }, h('p', { class: 'question' }, q.text),
      q.options.map((text, i) => h('button', {
        class: mark(i), disabled: done,
        onclick: () => app.update(s => L.answerQuiz(s, q, i, today()))
      }, text)),
      done && h('p', { class: 'muted' }, `${chosen === q.answer ? 'Correct.' : 'Not quite.'} ${q.why} Comes back for review on ${entry.due}.`),
      h('button', { class: saved ? 'mini on' : 'mini', onclick: () => app.toggleSave(q.id) }, saved ? 'Saved' : 'Save'))
  }

  const topicRow = (app, t) => {
    const videos = videosOf(t)
    const surgical = videos.filter(v => v.kind === 's').length
    const bits = [YEAR_LABEL[t.year], videos.length - surgical > 0 ? `${videos.length - surgical} video${videos.length - surgical === 1 ? '' : 's'}` : videos.length ? null : hasNote(t) ? 'reading only' : 'index only', surgical > 0 && `${surgical} surgical video${surgical === 1 ? '' : 's'}`, hasNote(t) && 'notes and MCQs'].filter(Boolean)
    return h('button', { class: 'row-btn', onclick: () => app.openTopic(t.id) },
      h('strong', null, t.title), h('small', null, `${bits.join(' · ')}${videos.length ? ` · ${watchedIn(app, videos)} watched` : ''}`))
  }

  function yearSelect(app) {
    return h('select', { 'aria-label': 'Residency year', onchange: e => app.setLearnYear(e.target.value === 'all' ? 'all' : Number(e.target.value)) },
      [['all', 'All years'], [1, 'Year 1'], [2, 'Year 2'], [3, 'Year 3']].map(([id, label]) => h('option', { value: id, selected: app.learnYear === id }, label)))
  }

  function paperSelect(app) {
    return h('select', { 'aria-label': 'Theory paper', onchange: e => app.setLearnPaper(e.target.value) },
      [['all', 'All papers'], ...Sp.papersOf(app.specialty).map(p => [p.id, p.title])].map(([id, label]) => h('option', { value: id, selected: app.learnPaper === id }, label)))
  }

  const searchText = t => {
    const note = noteOf(t)
    return `${t.title} ${t.cover.join(' ')} ${t.q} ${note ? `${note.title} ${note.points.join(' ')} ${note.viva.join(' ')}` : ''}`.toLowerCase()
  }

  function searchResults(app) {
    const words = app.learnQuery.toLowerCase().split(/\s+/).filter(Boolean)
    const hits = Sp.topicsOf(app.specialty).filter(t => inYear(app, t) && inPaper(app, t) && words.every(w => searchText(t).includes(w)))
    return hits.length ? hits.slice(0, 40).map(t => topicRow(app, t)) : h('p', { class: 'card' }, 'No topic matches. Try fewer words or another spelling.')
  }

  function panes(app) {
    return h('div', { class: 'tabs', role: 'group', 'aria-label': 'Learn sections' }, [['syllabus', 'Syllabus'], ['papers', 'Papers'], ['guide', 'Guide']].map(([id, label]) =>
      h('button', { class: app.learnPane === id ? 'on' : '', 'aria-pressed': String(app.learnPane === id), onclick: () => app.setLearnPane(id) }, label)))
  }

  // Subjects are grouped so the list reads as a few areas, not eighteen equal rows.
  const GROUPS = [
    ['Foundations', ['basic-science', 'surgical-approaches', 'research-ethics']],
    ['Trauma', ['trauma-principles', 'upper-limb-trauma', 'lower-limb-trauma']],
    ['Conditions and specialities', ['paediatric', 'adult-joints', 'arthroplasty', 'shoulder-elbow-sports', 'spine', 'hand-nerve', 'foot-ankle', 'infection', 'tumour', 'rehab']],
    ['Exams and residency', ['clinical-exam', 'practical', 'residency']]
  ]
  // Orthopaedics is grouped by area. The other specialities are grouped by theory paper.
  const groupedSubjects = app => {
    const mine = Sp.subjectsOf(app.specialty).filter(s => inSubject(s.id).some(t => inPaper(app, t)))
    if (app.specialty !== 'ortho') return Sp.papersOf(app.specialty).map(p => [p.title, mine.filter(s => p.subjects.includes(s.id))]).filter(([, list]) => list.length)
    const listed = new Set(GROUPS.flatMap(([, ids]) => ids))
    const rest = mine.filter(s => !listed.has(s.id)).map(s => s.id)
    return GROUPS.map(([title, ids], i) => [title, (i === GROUPS.length - 1 ? [...ids, ...rest] : ids).map(id => mine.find(s => s.id === id)).filter(Boolean)]).filter(([, list]) => list.length)
  }

  function overview(app) {
    if (app.learnPane === 'papers') return [panes(app), h('h2', null, 'Previous-year questions'), window.Views.papersPane(app)]
    if (app.learnPane === 'guide') return [panes(app), h('h2', null, 'Guide'), window.Views.guidePane(app)]
    const searching = app.learnQuery.trim() !== ''
    const videos = videosHere(app)
    const questions = questionsHere(app)
    const groups = groupedSubjects(app)
    return [
      panes(app),
      videos.length || questions.length
        ? h('div', { class: 'row' },
          h('small', { class: 'muted' }, [videos.length > 0 && `${watchedIn(app, videos)} of ${videos.length} videos watched`, `${questions.filter(q => q.id in app.state.quiz.answered).length} of ${questions.length} questions answered`].filter(Boolean).join(' · ')),
          questions.length > 0 && h('button', { class: 'primary', onclick: () => app.openTopic(PRACTICE) }, `Practise ${PRACTICE_SIZE} questions`))
        : h('p', { class: 'card' }, `Syllabus index: ${Sp.topicsOf(app.specialty).length} topics. Videos, notes and questions are not added yet.`),
      h('div', { class: 'filters' },
        h('input', { id: 'learn-search', type: 'search', placeholder: Sp.get(app.specialty).searchPlaceholder, 'aria-label': 'Search topics', value: app.learnQuery, oninput: e => app.setLearnQuery(e.target.value) }),
        yearSelect(app), paperSelect(app)),
      !searching && !groups.length && h('p', { class: 'card' }, 'Recent advances cuts across all the subjects. Nothing separate is indexed for this paper yet.'),
      searching ? searchResults(app) : groups.map(([title, subjects]) => [
        h('h3', null, title),
        subjects.map(s => {
          const topics = inSubject(s.id).filter(t => inYear(app, t) && inPaper(app, t))
          if (!topics.length) return null
          const videos = topics.flatMap(videosOf)
          const seen = watchedIn(app, videos)
          return h('button', { class: 'row-btn', onclick: () => app.openSubject(s.id) },
            h('strong', null, s.title),
            h('small', null, `${topics.length} topics${videos.length ? ` · ${videos.length} videos` : ''}${seen ? ` · ${seen} watched` : ''}`))
        })]),
      h('p', { class: 'muted small' }, 'The index, suggested years and paper placing are our own plan. Check them against the NMC or NBEMS syllabus and your department.')
    ]
  }

  function subjectPage(app, subject) {
    return [
      h('button', { class: 'back', onclick: () => app.openSubject(null) }, 'Learn'),
      h('h2', null, subject.title), h('p', { class: 'muted' }, subject.about),
      h('div', { class: 'filters' }, yearSelect(app), paperSelect(app)),
      inSubject(subject.id).filter(t => inYear(app, t) && inPaper(app, t)).map(t => topicRow(app, t))
    ]
  }

  function videoRow(app, v) {
    const done = Boolean(app.state.watched[v.id])
    return h('button', { class: done ? 'video-row done' : 'video-row', onclick: () => app.openVideo(v.id) },
      h('img', { src: `https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`, alt: '', loading: 'lazy', width: 120, height: 68 }),
      h('span', { class: 'video-info' }, h('strong', null, v.title), h('small', null, `${v.by} · ${v.mins} min${done ? ' · watched' : ''}`)))
  }

  function notesSection(note) {
    return [
      h('section', { class: 'card' }, h('h3', null, 'Key points'), list(note.points)),
      h('section', { class: 'card tip' }, h('h3', null, 'High-yield'), h('p', null, note.highYield)),
      h('section', { class: 'card' }, h('h3', null, 'Viva questions'), list(note.viva))
    ]
  }

  function videoGroup(app, label, videos, caution) {
    if (!videos.length) return null
    return [h('h3', null, `${label} (${watchedIn(app, videos)} of ${videos.length} watched)`), caution && h('p', { class: 'muted small' }, caution), videos.map(v => videoRow(app, v))]
  }

  // The orthopaedic sites are swapped for the speciality's own.
  function readLinks(topic) {
    const links = C.searchLinks({ searchTerm: topic.q })
    const sites = Sp.get(topic.specialty).readSites
    if (!sites) return links
    const search = domain => `https://www.google.com/search?q=${encodeURIComponent(`site:${domain} ${topic.title}`)}`
    return [...links.filter(l => !/Orthobullets|Wheeless|AAOS/.test(l.label)), ...sites.map(([label, domain]) => ({ label, url: search(domain) }))]
  }

  function topicPage(app, topic) {
    const subject = S.subjects.find(s => s.id === topic.subject)
    const note = noteOf(topic)
    const videos = videosOf(topic)
    const questions = C.questionsFor(note ? note.id : topic.id)
    return [
      h('div', { class: 'row' },
        h('button', { class: 'back', onclick: () => app.openSubject(subject.id) }, subject.title),
        h('button', { onclick: () => app.share({ title: topic.title, url: `#/learn/${topic.id}` }) }, 'Share')),
      h('h2', null, topic.title),
      h('span', { class: 'tag' }, `${YEAR_LABEL[topic.year]} suggested`),
      h('details', { class: 'card fold' }, h('summary', null, h('strong', null, 'Cover this topic'), h('small', { class: 'muted' }, ` · ${topic.cover.length} points`)), list(topic.cover)),
      videoGroup(app, 'Lectures', videos.filter(v => v.kind !== 's')),
      videoGroup(app, 'Surgical technique', videos.filter(v => v.kind === 's'), 'Operative videos show one surgeon\'s method. Confirm steps with your unit and the standard references.'),
      videos.length === 0 && !note && topic.specialty !== 'ortho' && h('p', { class: 'muted' }, 'Indexed. Videos, notes and questions are not added yet. Use the checklist and the reading links below.'),
      videos.length === 0 && (note || topic.specialty === 'ortho') && h('p', { class: 'muted' }, note ? 'No free video for this topic yet. Study from the notes and checklist, then use the reading links below.' : 'No free video for this topic yet. Use the checklist and the reading links below.'),
      note && topic.specialty !== 'ortho' && h('p', { class: 'muted small' }, 'These notes and questions are new and not yet reviewed by a specialist. Check them against your textbook and current guidelines.'),
      note ? notesSection(note) : topic.specialty === 'ortho' && h('p', { class: 'muted' }, 'Written notes for this topic are not added yet. Use the checklist and videos, and read your textbook.'),
      questions.length > 0 && [h('h3', null, `Practice · ${questions.length} questions`), questions.map(q => questionCard(app, q))],
      window.Views.topicQuestions(app, topic),
      h('details', { class: 'card fold' }, h('summary', null, h('strong', null, 'Read more'), h('small', { class: 'muted' }, ' · opens searches on the source sites')),
        h('ul', { class: 'notes' }, readLinks(topic).map(link =>
          h('li', null, h('a', { href: link.url, target: '_blank', rel: 'noopener noreferrer' }, link.label))))),
      h('button', { class: 'wide primary', onclick: () => app.discussTopic(topic) }, 'Discuss with colleagues'),
      h('button', { class: 'mini', onclick: () => app.report('topic', topic.id) }, 'Report a problem with this topic')
    ]
  }

  function modeChips(app) {
    return h('div', { class: 'tabs', role: 'group', 'aria-label': 'Practice mode' }, [['daily', 'Daily ' + PRACTICE_SIZE], ['mock', 'Mock test'], ['mistakes', 'Mistakes'], ['saved', 'Saved']].map(([id, label]) =>
      h('button', { class: app.practiceMode === id ? 'on' : '', 'aria-pressed': String(app.practiceMode === id), onclick: () => app.setPractice(id) }, label)))
  }

  const byId = id => C.questions.find(q => q.id === id)

  // After a mock test: show every question with the right answer and the reason.
  function reviewCard(q, pick) {
    return h('article', { class: 'card' }, h('p', { class: 'question' }, q.text),
      q.options.map((text, i) => h('div', { class: i === q.answer ? 'option right' : i === pick ? 'option wrong' : 'option' }, text)),
      h('p', { class: 'muted' }, `${pick === undefined ? 'Not answered.' : pick === q.answer ? 'Correct.' : 'Not quite.'} ${q.why}`))
  }

  function mockPage(app) {
    const mock = app.mock
    if (!mock) {
      return [h('section', { class: 'card' }, h('h3', null, 'Mock test'),
        h('p', null, '20 questions in 20 minutes. Answers stay hidden until you finish. Questions you miss then join your spaced review.'),
        h('button', { class: 'wide primary', onclick: () => app.startMock() }, 'Start the test'))]
    }
    const qs = mock.ids.map(byId)
    if (mock.done) {
      const right = qs.filter(q => mock.picks[q.id] === q.answer).length
      const wrong = qs.filter(q => mock.picks[q.id] !== q.answer)
      const weak = {}
      for (const q of wrong) { const t = S.topics.find(x => (x.note || x.id) === q.topic); if (t) weak[t.title] = (weak[t.title] || 0) + 1 }
      return [h('section', { class: 'card tip' }, h('h3', null, `Score: ${right} of ${qs.length}`),
        Object.keys(weak).length > 0 && h('p', null, 'Revise: ' + Object.keys(weak).slice(0, 6).join(', ') + '.')),
        h('button', { class: 'wide primary', onclick: () => { app.mock = null; app.startMock() } }, 'Another test'),
        qs.map(q => reviewCard(q, mock.picks[q.id]))]
    }
    const answered = Object.keys(mock.picks).length
    return [h('div', { class: 'row' }, h('strong', null, `${answered} of ${qs.length} answered`), h('strong', { id: 'mock-timer' }, app.mockClock(mock.endAt - Date.now()))),
      qs.map(q => h('article', { class: 'card' }, h('p', { class: 'question' }, q.text),
        q.options.map((text, i) => h('button', { class: mock.picks[q.id] === i ? 'option picked' : 'option', onclick: () => app.pickMock(q.id, i) }, text)))),
      h('button', { class: 'wide primary', onclick: () => app.submitMock() }, 'Finish and see the score')]
  }

  function practicePage(app) {
    const head = [h('button', { class: 'back', onclick: () => app.openTopic(null) }, 'Learn'), h('h2', null, 'Practice'), modeChips(app)]
    if (app.practiceMode === 'mock') return [head, mockPage(app)]
    const srs = app.state.quiz.srs || {}
    const pool = questionsHere(app)
    const here = id => pool.find(q => q.id === id)
    if (!pool.length) return [head, h('p', { class: 'card' }, 'No practice questions for this speciality yet.')]
    if (app.practiceMode === 'mistakes') {
      const missed = Object.entries(srs).filter(([, e]) => e.box <= 1).map(([id]) => here(id)).filter(Boolean)
      return [head, h('p', { class: 'muted' }, 'Questions you got wrong last time. They return for review on schedule.'),
        missed.length ? missed.map(q => questionCard(app, q)) : h('p', { class: 'card' }, 'No missed questions right now.')]
    }
    if (app.practiceMode === 'saved') {
      const saved = Object.keys(app.state.saved || {}).map(here).filter(Boolean)
      return [head, saved.length ? saved.map(q => questionCard(app, q)) : h('p', { class: 'card' }, 'Tap Save on any question to keep it here.')]
    }
    const due = L.dueIds(app.state.quiz, today()).map(here).filter(Boolean)
    const fresh = pool.filter(q => !(q.id in app.state.quiz.answered))
    const todo = [...due, ...fresh].slice(0, PRACTICE_SIZE)
    return [head,
      due.length > 0 && h('p', { class: 'muted' }, `${due.length} due for review, then new questions.`),
      todo.length ? todo.map(q => questionCard(app, q)) : h('p', { class: 'card' }, 'Nothing due and every question answered. Come back tomorrow for reviews.')]
  }

  function player(app, video) {
    window.Player.open(video)
    const topic = S.topics.find(t => t.id === video.topic)
    const siblings = videosOf(topic)
    const next = siblings[siblings.findIndex(v => v.id === video.id) + 1]
    const done = Boolean(app.state.watched[video.id])
    return [
      h('div', { class: 'row' },
        h('button', { class: 'back', onclick: () => app.openVideo(null) }, topic.title),
        h('button', { onclick: () => app.share({ title: video.title, url: `#/video/${video.id}` }) }, 'Share')),
      h('div', { class: 'player player-slot' }),
      h('h2', null, video.title),
      h('p', { class: 'muted' }, `${video.by} · ${video.mins} min · `, h('a', { href: V.channels[video.ch], target: '_blank', rel: 'noopener noreferrer' }, video.ch)),
      h('div', { class: 'row' },
        h('button', { class: done ? 'mini on' : 'primary', onclick: () => app.toggleWatched(video.id) }, done ? 'Watched' : 'Mark as watched'),
        h('a', { href: `https://www.youtube.com/watch?v=${video.id}`, target: '_blank', rel: 'noopener noreferrer' }, 'Open on YouTube')),
      h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: app.state.autoNext !== false, onchange: e => app.update(s => ({ ...s, autoNext: e.target.checked })) }), ' Play the next video automatically'),
      next && [h('h3', null, 'Next in this topic'), videoRow(app, next)],
      h('button', { class: 'mini', onclick: () => app.report('video', video.id) }, 'Report a problem with this video'),
      h('button', { class: 'wide', onclick: () => app.discussTopic(topic) }, 'Discuss in a room')
    ]
  }

  function learn(app) {
    const video = V.videos.find(v => v.id === app.videoId)
    if (video) return player(app, video)
    if (app.learnTopic === PRACTICE) return practicePage(app)
    const topic = Sp.topicsOf(app.specialty).find(t => t.id === app.learnTopic)
    if (topic) return topicPage(app, topic)
    const subject = Sp.subjectsOf(app.specialty).find(s => s.id === app.learnSubject)
    return subject ? subjectPage(app, subject) : overview(app)
  }

  window.Views = { ...window.Views, learn, questionCard }
})()
