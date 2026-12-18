// Signs the doctor in, keeps study progress in this browser, and gets shared data from the server.
;(function () {
  const { h, doctor } = window.UI
  const KEY_PREFIX = 'rounds-v5-'
  const TOAST_MS = 4000
  const POLL_MS = 3000
  const MOCK_SIZE = 20
  const MOCK_SECONDS_EACH = 60
  const TABS = [['home', 'Home'], ['learn', 'Learn'], ['ask', 'Ask'], ['library', 'Library'], ['community', 'Community']]
  // Discussions and Messages share one bottom tab. Inside it they are two sections.
  const COMMUNITY = ['discuss', 'chats']
  const ICONS = {
    home: ['M3 11l9-8 9 8', 'M5 10v10h5v-6h4v6h5V10'],
    learn: ['M4 19.5A2.5 2.5 0 0 1 6.5 17H20', 'M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z'],
    ask: ['M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z', 'M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z'],
    library: ['M21 8v13H3V8', 'M1 3h22v5H1z', 'M10 12h4'],
    community: ['M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z']
  }
  function icon(id) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    for (const [k, v] of Object.entries({ viewBox: '0 0 24 24', width: '22', height: '22', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' })) svg.setAttribute(k, v)
    for (const d of ICONS[id]) {
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      path.setAttribute('d', d)
      svg.append(path)
    }
    return svg
  }
  const ROOM_FOR = { 'basic-science': 'basic-science', 'trauma-principles': 'trauma', 'upper-limb-trauma': 'hand', 'lower-limb-trauma': 'trauma', paediatric: 'paediatrics', arthroplasty: 'arthroplasty', 'adult-joints': 'arthroplasty', spine: 'spine', 'hand-nerve': 'hand', tumour: 'tumour', 'clinical-exam': 'exam-prep', practical: 'exam-prep', 'foot-ankle': 'trauma', rehab: 'general', 'surgical-approaches': 'general', 'research-ethics': 'exam-prep', infection: 'general', residency: 'exam-prep' }
  const STAGE_LEVEL = { 'MBBS student': 'MBBS', Intern: 'Intern', 'PG resident': 'PG', 'Fellow or consultant': 'Consultant', AYUSH: 'AYUSH' }
  const newProgress = () => ({ quiz: { xp: 0, streak: 0, lastDay: null, answered: {}, day: null, todayCount: 0 }, recentTopic: null, watched: {}, recentVideo: null, specialty: 'ortho', year: null, examDate: '', resume: {}, autoNext: true, saved: {} })

  let toastTimer
  let mockTimer
  let lastChatsJson = ''
  let pollTimer = null
  const marking = new Set()

  const app = {
    get specialty() { return window.Specialties.get(app.state && app.state.specialty).id },
    me: null, state: null, tab: 'home', learnTopic: null, learnSubject: null, learnYear: 'all', learnQuery: '', learnPane: 'syllabus', learnPaper: 'all', pyq: [], bankFilter: { univ: 'all', paper: 'all', subject: 'all' }, practiceMode: 'daily', mock: null, videoId: null,
    guideOn: false, askTurns: [], askBusy: false, askDraft: '',
    chatId: null, chatView: 'inbox', inboxTab: 'dm', chats: [], channels: [], reads: {},
    resources: [], votes: {}, mine: { voted: [], saved: [] }, cases: [], caseFilter: 'all', focusCase: null,
    libFilter: { kind: 'all', q: '', level: 'all', area: 'all' },

    async api(method, url, body) {
      const res = await fetch(url, {
        method,
        headers: body ? { 'Content-Type': 'application/json' } : {},
        body: body ? JSON.stringify(body) : undefined
      })
      const data = await res.json().catch(() => ({}))
      if (res.status === 401 && app.me) return showSignIn()
      if (!res.ok) throw new Error(data.error || 'Request failed.')
      return data
    },
    update(change) {
      const next = change(app.state)
      if (next === app.state) return
      app.state = next
      saveLocal()
      render()
    },
    go(tab) {
      app.tab = tab
      render()
      window.scrollTo(0, 0)
      loadFor(tab)
    },
    notify(message) {
      const toast = document.getElementById('toast')
      toast.textContent = message
      toast.hidden = false
      clearTimeout(toastTimer)
      toastTimer = setTimeout(() => { toast.hidden = true }, TOAST_MS)
    },
    setMe(user) {
      app.me = user
      window.UI.people[user.id] = user
      document.getElementById('profile-btn').textContent = user.name
    },

    // ---- speciality ----
    // Makes a speciality current without moving. Filters that only made sense in the old one are cleared.
    useSpecialty(id) {
      if (!id || id === app.specialty) return
      clearInterval(mockTimer)
      Object.assign(app, { learnTopic: null, learnSubject: null, videoId: null, learnQuery: '', learnPaper: 'all', mock: null, askDraft: '', bankFilter: { univ: 'all', paper: 'all', subject: 'all' } })
      app.state = { ...app.state, specialty: id }
      app.libFilter = { ...app.libFilter, area: window.Specialties.get(id).name, kind: 'all', q: '' }
      saveLocal()
      renderSpecialty()
    },
    setSpecialty(id) {
      app.useSpecialty(id)
      app.go(app.tab)
    },
    setLearnPaper(id) {
      app.learnPaper = id
      render()
    },

    // ---- learning ----
    openTopic(id) {
      refreshPyq()
      const topic = window.Syllabus.topics.find(t => t.id === id)
      if (topic) app.useSpecialty(topic.specialty)
      app.videoId = null
      app.learnTopic = id
      if (topic) {
        app.learnSubject = topic.subject
        app.state = { ...app.state, recentTopic: id }
        saveLocal()
      }
      app.go('learn')
    },
    openSubject(id) {
      const found = window.Syllabus.subjects.find(s => s.id === id)
      if (found) app.useSpecialty(found.specialty)
      app.learnPane = 'syllabus'
      app.learnSubject = id
      app.learnTopic = null
      app.videoId = null
      app.go('learn')
    },
    setLearnQuery(text) {
      app.learnQuery = text
      render(true)
    },
    setLearnPane(pane) {
      app.learnPane = pane
      render()
      window.scrollTo(0, 0)
      if (pane === 'papers') refreshPyq()
    },
    setBankFilter(patch) {
      app.bankFilter = { ...app.bankFilter, ...patch }
      render()
    },
    async flagQuestion(id) {
      if (await act(() => app.api('POST', `/api/pyq/${encodeURIComponent(id)}/flag`, {}), 'Reported. Thank you.')) await refreshPyq()
    },
    // A form for one remembered question. Opened empty, or filled in from a question that is already listed.
    addQuestion(prefill) {
      const B = window.BankLabels
      const text = h('textarea', { id: 'pyq-text', rows: 3, maxlength: 300, placeholder: 'One question, in your own words. No patient details.' }, prefill.text || '')
      const pick = (id, label, options, chosen) => h('label', null, label, h('select', { id }, options.map(([value, name]) => h('option', { value, selected: value === chosen }, name))))
      const topicOptions = window.Specialties.topicsOf(app.specialty).map(t => [t.id, t.title])
      const topic = pick('pyq-topic', 'Topic', topicOptions, prefill.topic || topicOptions[0][0])
      const univ = pick('pyq-univ', 'University', Object.entries(B.UNIV_LABEL), 'knruhs')
      const paper = pick('pyq-paper', 'Paper', Object.entries(B.PAPER_LABEL), 'p1')
      const kind = pick('pyq-kind', 'Type', Object.entries(B.KIND_LABEL), prefill.kind || 'short')
      const year = h('input', { id: 'pyq-year', type: 'number', min: 1990, max: new Date().getFullYear(), value: new Date().getFullYear() - 1 })
      const send = async () => {
        const body = { text: text.value, topic: topic.querySelector('select').value, univ: univ.querySelector('select').value, paper: paper.querySelector('select').value, kind: kind.querySelector('select').value, year: year.value }
        if (await act(() => app.api('POST', '/api/pyq', body), 'Added. Thank you.')) { closeSheet(); await refreshPyq() }
      }
      openSheet(h('div', null, h('h3', null, 'Add a question I remember'),
        h('p', { class: 'muted' }, 'One question at a time, never a whole paper. Papers belong to the universities.'),
        text, topic, kind, univ, paper, h('label', null, 'Year', year),
        h('button', { class: 'wide primary', onclick: send }, 'Add to the bank'), h('button', { onclick: closeSheet }, 'Cancel')))
    },
    setLearnYear(year) {
      app.learnYear = year
      render()
    },
    openVideo(id) {
      const video = id && window.Videos.videos.find(v => v.id === id)
      if (video) app.useSpecialty(window.Specialties.specialtyOf(video.topic))
      app.videoId = video ? id : null
      if (video) {
        const topic = window.Syllabus.topics.find(t => t.id === video.topic)
        app.learnTopic = topic.id
        app.learnSubject = topic.subject
        app.state = { ...app.state, recentVideo: id }
        saveLocal()
      }
      app.go('learn')
    },
    // Remembers where a video stopped. Saves quietly, without redrawing the page.
    setResume(id, seconds) {
      const resume = { ...(app.state.resume || {}) }
      if (seconds >= 10) resume[id] = Math.floor(seconds)
      else delete resume[id]
      app.state = { ...app.state, resume }
      saveLocal()
    },
    // ---- practice ----
    setPractice(mode) {
      app.practiceMode = mode
      render()
    },
    toggleSave(id) {
      const saved = { ...(app.state.saved || {}) }
      if (saved[id]) delete saved[id]
      else saved[id] = 1
      app.update(s => ({ ...s, saved }))
    },
    // A timed set with answers hidden until the end, like an exam. Wrong answers then join the spaced review.
    startMock() {
      const pool = window.Content.questions.filter(q => window.Specialties.specialtyOf(q.topic) === app.specialty)
      if (!pool.length) return app.notify('No practice questions for this speciality yet.')
      const answered = app.state.quiz.answered
      const shuffled = [...pool].sort(() => Math.random() - 0.5)
      const picked = [...shuffled.filter(q => !(q.id in answered)), ...shuffled.filter(q => q.id in answered)].slice(0, MOCK_SIZE)
      app.mock = { ids: picked.map(q => q.id), picks: {}, done: false, endAt: Date.now() + picked.length * MOCK_SECONDS_EACH * 1000 }
      clearInterval(mockTimer)
      mockTimer = setInterval(() => {
        const left = app.mock ? app.mock.endAt - Date.now() : 0
        const el = document.getElementById('mock-timer')
        if (el) el.textContent = app.mockClock(left)
        if (left <= 0) app.submitMock()
      }, 1000)
      render()
    },
    mockClock(ms) {
      const s = Math.max(0, Math.round(ms / 1000))
      return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0')
    },
    pickMock(id, choice) {
      if (!app.mock || app.mock.done) return
      app.mock.picks[id] = choice
      render()
    },
    submitMock() {
      const mock = app.mock
      if (!mock || mock.done) return
      clearInterval(mockTimer)
      mock.done = true
      const today = new Date().toLocaleDateString('en-CA')
      app.update(s => mock.ids.reduce((state, id) => id in mock.picks
        ? window.Logic.answerQuiz(state, window.Content.questions.find(q => q.id === id), mock.picks[id], today) : state, s))
      render()
    },
    toggleWatched(id) {
      const watched = { ...app.state.watched }
      if (watched[id]) delete watched[id]
      else watched[id] = 1
      app.update(s => ({ ...s, watched }))
    },
    // Opens the room for the topic, so questions can be asked there.
    discussTopic(topic) {
      const note = window.Content.topics.find(n => n.id === (topic.note || topic.id))
      app.openChannel(note ? note.channel : ROOM_FOR[topic.subject] || 'general')
    },


    // Asks what is wrong, then sends a report that curators can read.
    report(kind, id) {
      const note = h('input', { id: 'report-note', placeholder: 'What is wrong? (optional)', maxlength: 300, autocomplete: 'off' })
      const send = async () => {
        closeSheet()
        await act(() => app.api('POST', '/api/reports', { kind, id, message: note.value }), 'Reported. Thank you.')
      }
      openSheet(h('div', null, h('h3', null, 'Report a problem'),
        h('p', { class: 'muted' }, 'Broken video, wrong fact, or out of date? Tell us and we will check it.'),
        note, h('button', { class: 'wide primary', onclick: send }, 'Send report'), h('button', { onclick: closeSheet }, 'Cancel')))
    },

    // ---- library ----
    openLibrary(patch) {
      app.libFilter = { ...app.libFilter, ...patch }
      app.go('library')
    },
    setLibFilter(patch) {
      app.libFilter = { ...app.libFilter, ...patch }
      render(true)
    },
    async resourceAction(id, action, message) {
      if (await act(() => app.api('POST', `/api/resources/${encodeURIComponent(id)}/${action}`, {}), message)) await refreshLibrary()
    },
    async addResource(body) {
      const ok = await act(() => app.api('POST', '/api/resources', body), 'Shared. Thank you.')
      if (ok) await refreshLibrary()
      return ok
    },

    // ---- discussions ----
    setCaseFilter(id) {
      app.caseFilter = id
      render()
    },
    async postCase(body) {
      const ok = await act(() => app.api('POST', '/api/cases', body), 'Posted.')
      if (ok) await refreshCases()
      return ok
    },
    async commentCase(id, text) {
      if (await act(() => app.api('POST', `/api/cases/${encodeURIComponent(id)}/comments`, { text }))) {
        app.focusCase = id
        await refreshCases()
      }
    },

    // ---- chat ----
    unread: chat => chat.messages.filter(m => m.author !== app.me.id && m.at > (app.reads[chat.id] || 0)).length,
    chatTitle: chat => (chat.type === 'channel' ? `# ${chat.name}` : doctor(chat.members.find(id => id !== app.me.id)).name),
    setInboxTab(id) {
      app.inboxTab = id
      render()
    },
    setChatView(view) {
      app.chatView = view
      render()
    },
    openChat(id) {
      app.chatId = id
      app.chatView = id ? 'thread' : 'inbox'
      render()
    },
    async openDm(userId) {
      let id = null
      if (await act(async () => { id = (await app.api('POST', '/api/dm', { userId })).id })) {
        await refreshChats()
        app.tab = 'chats'
        app.openChat(id)
      }
    },
    async openChannel(id) {
      const channel = app.channels.find(c => c.id === id)
      const ok = channel && channel.joined ? true : await act(() => app.api('POST', `/api/channels/${encodeURIComponent(id)}/join`, {}))
      if (!ok) return
      await refreshChats()
      app.tab = 'chats'
      app.inboxTab = 'rooms'
      app.openChat(id)
    },
    async toggleChannel(id) {
      if (await act(() => app.api('POST', `/api/channels/${encodeURIComponent(id)}/join`, {}))) await refreshChats()
    },
    async sendMessage(chatId, text, link) {
      const ok = await act(() => app.api('POST', `/api/chats/${encodeURIComponent(chatId)}/messages`, { text, link }))
      if (ok) await refreshChats()
      return ok
    },

    // ---- the AI guide ----
    clearAsk() {
      app.askTurns = []
      app.askDraft = ''
      render()
    },
    async askGuide(text) {
      const question = text.trim()
      if (!question || app.askBusy) return
      const history = app.askTurns.map(t => ({ role: t.role, text: t.text }))
      app.askTurns = [...app.askTurns, { role: 'user', text: question }]
      app.askBusy = true
      app.askDraft = ''
      render()
      try {
        const reply = await app.api('POST', '/api/ask', { message: question, history })
        app.askTurns = [...app.askTurns, { role: 'assistant', text: reply.answer, sources: reply.sources, topics: reply.topics, searched: reply.searched }]
      } catch (error) {
        app.askTurns = app.askTurns.slice(0, -1)
        app.askDraft = question
        app.notify(error.message)
      }
      app.askBusy = false
      render()
    },

    // ---- sharing ----
    share(item) {
      const full = item.url.startsWith('#/') ? `${window.location.origin}/${item.url}` : item.url
      const copy = async () => {
        try {
          await navigator.clipboard.writeText(full)
          app.notify('Link copied.')
        } catch {
          app.notify('Could not copy. Select the address and copy it yourself.')
        }
        closeSheet()
      }
      const send = async chat => {
        if (await app.sendMessage(chat.id, '', { title: item.title, url: item.url })) app.notify('Sent.')
        closeSheet()
      }
      const recent = [...app.chats].sort((a, b) => lastAt(b) - lastAt(a))
      openSheet(h('div', null,
        h('h3', null, 'Share'), h('p', { class: 'muted' }, item.title),
        h('button', { class: 'wide primary', onclick: copy }, 'Copy link'),
        h('h4', null, 'Send in chat'),
        recent.length ? recent.map(c => h('button', { class: 'row-btn', onclick: () => send(c) }, app.chatTitle(c)))
          : h('p', { class: 'muted' }, 'Start a chat first, then you can send things to colleagues.'),
        h('button', { onclick: closeSheet }, 'Cancel')))
    },
    followLink(url) {
      const [, kind, id] = /^#\/(learn|discuss|video)\/([\w-]+)$/.exec(url) || []
      if (kind === 'video') app.openVideo(id)
      else if (kind === 'learn' && window.Syllabus.topics.some(t => t.id === id)) app.openTopic(id)
      else if (kind === 'discuss') {
        app.focusCase = id
        app.go('discuss')
      } else if (url.startsWith('https://')) window.open(url, '_blank', 'noopener')
    },
    async signOut() {
      await app.api('POST', '/api/logout', {}).catch(() => {})
      window.location.reload()
    }
  }

  const lastAt = chat => (chat.messages.length ? chat.messages[chat.messages.length - 1].at : 0)

  async function act(request, success) {
    try {
      await request()
      if (success) app.notify(success)
      return true
    } catch (error) {
      app.notify(error.message)
      return false
    }
  }

  // ---- bottom sheet ----
  const sheetEl = () => document.getElementById('sheet')
  function openSheet(content) {
    sheetEl().replaceChildren(h('div', { class: 'sheet-panel' }, content))
    sheetEl().hidden = false
  }
  function closeSheet() {
    sheetEl().hidden = true
  }

  // ---- saved progress ----
  const storageKey = () => KEY_PREFIX + app.me.id

  function loadLocal() {
    try {
      return { ...newProgress(), ...JSON.parse(localStorage.getItem(storageKey())) }
    } catch {
      return newProgress()
    }
  }

  function saveLocal() {
    try {
      localStorage.setItem(storageKey(), JSON.stringify(app.state))
    } catch {
      app.notify('Could not save your progress in this browser.')
    }
  }

  // ---- loading shared data ----
  async function refreshChats() {
    const data = await app.api('GET', '/api/chats')
    if (!data) return
    const json = JSON.stringify(data)
    if (json === lastChatsJson) return
    lastChatsJson = json
    Object.assign(window.UI.people, data.people)
    Object.assign(app, { chats: data.chats, channels: data.channels, reads: data.reads })
    render(true)
  }

  async function refreshLibrary() {
    const data = await app.api('GET', '/api/library')
    if (!data) return
    Object.assign(window.UI.people, data.people)
    Object.assign(app, { resources: data.community, votes: data.votes, mine: data.mine })
    if (['library', 'home'].includes(app.tab)) render(true)
  }

  async function refreshPyq() {
    try {
      app.pyq = (await app.api('GET', '/api/pyq')).questions
      if (app.tab === 'learn') render(true)
    } catch (error) {
      app.notify(error.message)
    }
  }

  async function refreshCases() {
    const data = await app.api('GET', '/api/cases')
    if (!data) return
    Object.assign(window.UI.people, data.people)
    app.cases = data.cases
    if (app.tab === 'discuss') render(true)
  }

  async function loadFor(tab) {
    try {
      if (tab === 'library' || tab === 'home') await refreshLibrary()
      if (tab === 'discuss') await refreshCases()
      if (tab === 'learn' && app.learnPane === 'papers') await refreshPyq()
    } catch (error) {
      app.notify(error.message)
    }
  }

  async function markRead() {
    const chat = app.chats.find(c => c.id === app.chatId)
    if (!chat || marking.has(chat.id) || app.unread(chat) === 0) return
    marking.add(chat.id)
    try {
      await app.api('POST', `/api/chats/${encodeURIComponent(chat.id)}/read`, {})
      await refreshChats()
    } catch { /* will retry on the next refresh */ } finally {
      marking.delete(chat.id)
    }
  }

  // ---- drawing ----
  function renderSpecialty() {
    const select = document.getElementById('specialty')
    select.replaceChildren(...window.Specialties.list.map(s => h('option', { value: s.id }, s.name)))
    select.value = app.specialty
  }

  const totalUnread = () => app.chats.reduce((sum, c) => sum + app.unread(c), 0)

  function renderNav() {
    const unread = totalUnread()
    if (COMMUNITY.includes(app.tab)) app.lastCommunity = app.tab
    document.getElementById('nav').replaceChildren(...TABS.map(([id, label]) => {
      const on = id === 'community' ? COMMUNITY.includes(app.tab) : app.tab === id
      return h('button', {
        class: on ? 'on' : null, 'aria-current': on ? 'page' : null,
        onclick: () => {
          if (id === 'learn') { app.learnTopic = null; app.videoId = null; app.learnSubject = null }
          let target = id
          if (id === 'community') {
            target = COMMUNITY.includes(app.tab) ? app.tab : app.lastCommunity || 'discuss'
            if (target === 'chats') app.chatView = 'inbox'
          }
          app.go(target)
        }
      }, icon(id), h('span', { class: 'label' }, label), id === 'community' && unread > 0 && h('span', { class: 'badge' }, String(unread)))
    }))
  }

  // The two sections inside Community. Hidden while a conversation or the new-message form is open.
  function communityTabs() {
    const unread = totalUnread()
    return h('div', { class: 'tabs', role: 'group', 'aria-label': 'Community sections' }, [['discuss', 'Discussions'], ['chats', 'Messages']].map(([id, label]) =>
      h('button', {
        class: app.tab === id ? 'on' : '', 'aria-pressed': String(app.tab === id),
        onclick: () => { if (id === 'chats') app.chatView = 'inbox'; app.go(id) }
      }, label, id === 'chats' && unread > 0 && h('span', { class: 'badge inline' }, String(unread)))))
  }

  function render(keepTyping = false) {
    if (!app.me) return
    const active = document.activeElement
    const typing = keepTyping && active && active.id ? { id: active.id, value: active.value } : null
    renderNav()
    const view = app.tab === 'profile' ? window.Auth.profileView(app) : window.Views[app.tab](app)
    const inConversation = app.tab === 'chats' && app.chatView !== 'inbox'
    const head = COMMUNITY.includes(app.tab) && !inConversation ? communityTabs() : null
    document.getElementById('view').replaceChildren(...[head, view].flat(Infinity).filter(Boolean))
    const input = typing && document.getElementById(typing.id)
    if (input) {
      input.value = typing.value
      input.focus()
      if (input.setSelectionRange && input.type !== 'search') input.setSelectionRange(typing.value.length, typing.value.length)
    }
    window.Player.layout()
    window.PapersDock.refresh()
    const messages = document.querySelector('.messages')
    if (messages) messages.scrollTop = messages.scrollHeight
    if (app.tab === 'chats' && app.chatView === 'thread') markRead()
    const focused = app.focusCase && document.getElementById(`case-${app.focusCase}`)
    if (focused && app.tab === 'discuss') {
      focused.scrollIntoView({ block: 'center' })
      app.focusCase = null
    }
  }

  function showSignIn() {
    window.Player.close()
    window.PapersDock.hide()
    app.me = null
    clearInterval(pollTimer)
    pollTimer = null
    for (const id of ['nav', 'profile-btn', 'specialty']) document.getElementById(id).hidden = true
    document.getElementById('view').replaceChildren(window.Auth.signInView(app.clientId, async credential => {
      try {
        const { user } = await app.api('POST', '/api/login', { credential })
        await start(user)
      } catch (error) {
        app.notify(error.message)
      }
    }))
  }

  function handleHash() {
    if (!window.location.hash.startsWith('#/')) return
    app.followLink(window.location.hash)
    window.history.replaceState(null, '', window.location.pathname)
  }

  async function start(user) {
    window.Player.init(app)
    window.PapersDock.init(app)
    app.setMe(user)
    app.state = loadLocal()
    app.learnYear = app.state.year || 'all'
    app.libFilter = { ...app.libFilter, level: STAGE_LEVEL[user.stage] || 'all' }
    lastChatsJson = ''
    if (app.specialty !== 'ortho') app.libFilter = { ...app.libFilter, area: window.Specialties.get(app.specialty).name }
    renderSpecialty()
    for (const id of ['nav', 'profile-btn', 'specialty']) document.getElementById(id).hidden = false
    await Promise.all([refreshChats(), refreshLibrary()])
    app.tab = 'home'
    render()
    handleHash()
    if (!user.stage) app.notify('Tell us your career stage in Profile to tailor the library.')
    pollTimer = setInterval(() => { if (document.visibilityState === 'visible') refreshChats().catch(() => {}) }, POLL_MS)
  }

  async function boot() {
    document.getElementById('specialty').addEventListener('change', e => app.setSpecialty(e.target.value))
    document.getElementById('profile-btn').addEventListener('click', () => { app.tab = 'profile'; render() })
    window.addEventListener('hashchange', () => { if (app.me) handleHash() })
    sheetEl().addEventListener('click', e => { if (e.target === sheetEl()) closeSheet() })
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet() })
    try {
      const config = await app.api('GET', '/api/config')
      app.clientId = config.clientId
      app.discordInvite = config.discordInvite || ''
      app.guideOn = Boolean(config.guide)
      const { user } = await app.api('GET', '/api/me')
      await start(user)
    } catch {
      showSignIn()
    }
  }

  boot()
})()
