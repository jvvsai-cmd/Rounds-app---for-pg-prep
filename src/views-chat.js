// Chats: an inbox like Instagram messages. Direct messages, subject rooms, and shared links.
;(function () {
  const { h, doctor, avatar, timeAgo, hostOf, linkify, replyForm } = window.UI
  const SEARCH_DELAY_MS = 250

  const otherId = (app, c) => c.members.find(id => id !== app.me.id)
  const lastOf = c => c.messages[c.messages.length - 1]
  const lastAt = c => (lastOf(c) ? lastOf(c).at : 0)

  function previewOf(app, c) {
    const m = lastOf(c)
    if (!m) return 'No messages yet'
    return (m.author === app.me.id ? 'You: ' : '') + (m.text || `Shared: ${m.link.title}`)
  }

  const picture = (app, c) =>
    c.type === 'dm' ? avatar(otherId(app, c)) : h('span', { class: 'avatar room', 'aria-hidden': 'true' }, '#')

  function inboxRow(app, c) {
    const n = app.unread(c)
    const m = lastOf(c)
    return h('button', { class: 'inbox-row', onclick: () => app.openChat(c.id) },
      picture(app, c),
      h('span', { class: 'inbox-main' }, h('strong', null, app.chatTitle(c)), h('small', { class: n ? 'unread' : '' }, previewOf(app, c))),
      h('span', { class: 'inbox-meta' }, m && h('small', null, timeAgo(m.at)), n > 0 && h('span', { class: 'badge' }, String(n))))
  }

  function roomRow(app, channel) {
    const mine = app.chats.find(c => c.id === channel.id)
    return h('div', { class: 'row-btn room' },
      h('span', null, h('strong', null, `# ${channel.name}`), h('small', null, `${channel.about} · ${channel.count} members`)),
      h('button', { class: channel.joined ? 'mini on' : 'mini', onclick: () => (mine ? app.openChat(channel.id) : app.openChannel(channel.id)) },
        channel.joined ? 'Open' : 'Join'),
      channel.joined && h('button', { class: 'mini', onclick: () => app.toggleChannel(channel.id) }, 'Leave'))
  }

  function inbox(app) {
    const showDms = app.inboxTab === 'dm'
    const rows = app.chats.filter(c => (c.type === 'dm') === showDms).sort((a, b) => lastAt(b) - lastAt(a))
    const tab = (id, label) => h('button', { class: app.inboxTab === id ? 'chip on' : 'chip', onclick: () => app.setInboxTab(id) }, label)
    return [
      h('div', { class: 'row' },
        h('div', { class: 'chips' }, tab('dm', 'Direct'), tab('rooms', 'Rooms')),
        h('button', { class: 'primary', onclick: () => app.setChatView('new') }, 'New message')),
      showDms
        ? (rows.length ? rows.map(c => inboxRow(app, c)) : h('p', { class: 'muted' }, 'No conversations yet. Tap New message to find a colleague.'))
        : app.channels.map(c => roomRow(app, c))
    ]
  }

  function newMessage(app) {
    const results = h('div', null)
    const show = async query => {
      try {
        const users = await app.api('GET', `/api/users?q=${encodeURIComponent(query)}`)
        users.forEach(u => { window.UI.people[u.id] = u })
        results.replaceChildren(...(users.length ? users.map(u => h('button', { class: 'inbox-row', onclick: () => app.openDm(u.id) },
          avatar(u.id), h('span', { class: 'inbox-main' }, h('strong', null, u.name),
            h('small', null, [u.role, u.dept, u.email, u.phone].filter(Boolean).join(' · ')))))
          : [h('p', { class: 'muted' }, 'No doctors found. Others appear here after they sign in.')]))
      } catch (error) {
        app.notify(error.message)
      }
    }
    let timer
    const search = h('input', {
      id: 'people-search', type: 'search', placeholder: 'Search by name, speciality, Gmail or phone', 'aria-label': 'Search doctors',
      oninput: e => { clearTimeout(timer); timer = setTimeout(() => show(e.target.value), SEARCH_DELAY_MS) }
    })
    show('')
    return [h('div', { class: 'row' }, h('button', { class: 'back', onclick: () => app.setChatView('inbox') }, 'Back'), h('h2', null, 'New message')), search, results]
  }

  function linkCard(app, link) {
    const inside = link.url.startsWith('#/')
    const body = [h('strong', null, link.title), h('small', null, inside ? 'Open in Rounds' : hostOf(link.url))]
    return inside
      ? h('button', { class: 'linkcard', onclick: () => app.followLink(link.url) }, body)
      : h('a', { class: 'linkcard', href: link.url, target: '_blank', rel: 'noopener noreferrer' }, body)
  }

  function bubble(app, chat, m) {
    const mine = m.author === app.me.id
    return h('div', { class: mine ? 'bubble mine' : 'bubble' },
      chat.type === 'channel' && !mine && h('small', null, doctor(m.author).name),
      m.text && h('p', null, linkify(m.text)),
      m.link && linkCard(app, m.link),
      h('small', { class: 'time' }, timeAgo(m.at)))
  }

  function thread(app, chat) {
    return [h('div', { class: 'thread' },
      h('header', { class: 'thread-head' },
        h('button', { class: 'back', onclick: () => app.openChat(null) }, 'Back'),
        picture(app, chat), h('strong', null, app.chatTitle(chat))),
      h('div', { class: 'messages' }, chat.messages.length ? chat.messages.map(m => bubble(app, chat, m)) : h('p', { class: 'muted' }, 'Say hello, or share a resource from the Library.')),
      replyForm('chat-input', 'Message', 'Send', text => app.sendMessage(chat.id, text)))]
  }

  function chats(app) {
    if (app.chatView === 'new') return newMessage(app)
    const open = app.chatView === 'thread' && app.chats.find(c => c.id === app.chatId)
    return open ? thread(app, open) : inbox(app)
  }

  window.Views = { ...window.Views, chats }
})()
