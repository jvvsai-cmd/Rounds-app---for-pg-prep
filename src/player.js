// One video player that stays alive while you move around the app.
// On the video page it sits in the page. Anywhere else it shrinks into a corner (mini player),
// so you can read notes or answer questions while a lecture plays. It remembers where you
// stopped, marks a video watched near the end, can play the next video, and can pop out into a
// floating window on browsers that support it.
;(function () {
  const { h } = window.UI
  const ORIGIN = 'https://www.youtube-nocookie.com'
  const SAVE_EVERY_S = 5
  const WATCHED_AT = 0.9
  const MIN_RESUME_S = 10
  const POP = { width: 480, height: 270 }

  let app = null
  let dock = null, frame = null, titleEl = null, popBtn = null
  let cur = null, time = 0, duration = 0, lastSaved = 0, endedFor = null, popup = null

  const src = (id, start, autoplay) => `${ORIGIN}/embed/${id}?rel=0&enablejsapi=1&origin=${encodeURIComponent(location.origin)}` +
    `${start >= MIN_RESUME_S ? `&start=${Math.floor(start)}` : ''}${autoplay ? '&autoplay=1' : ''}`
  const allow = 'accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen'
  const onPage = () => Boolean(cur) && app.tab === 'learn' && app.videoId === cur.id
  const siblings = video => window.Videos.videos.filter(v => v.topic === video.topic)

  function listen(target) {
    // YouTube starts sending the playing position once it hears this message.
    const tell = () => { try { target.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), ORIGIN) } catch {} }
    target.addEventListener('load', () => { tell(); setTimeout(tell, 700); setTimeout(tell, 2000) })
  }

  function build() {
    frame = h('iframe', { title: 'Video player', allow, allowfullscreen: true, referrerpolicy: 'strict-origin-when-cross-origin' })
    listen(frame)
    titleEl = h('span', { class: 'dock-title' })
    popBtn = 'documentPictureInPicture' in window ? h('button', { type: 'button', onclick: popOut, 'aria-label': 'Pop out into a floating window' }, 'Pop out') : null
    dock = h('div', { id: 'dock', hidden: true },
      h('div', { class: 'dock-bar' }, titleEl, popBtn,
        h('button', { type: 'button', onclick: () => app.openVideo(cur.id), 'aria-label': 'Expand' }, 'Expand'),
        h('button', { type: 'button', onclick: close, 'aria-label': 'Close player' }, 'Close')),
      h('div', { class: 'dock-frame' }, frame))
    document.body.append(dock)
    window.addEventListener('message', onMessage)
    window.addEventListener('resize', layout)
    window.addEventListener('scroll', layout, { passive: true })
  }

  function onMessage(e) {
    if (e.origin !== ORIGIN || !cur) return
    let data
    try { data = JSON.parse(e.data) } catch { return }
    const info = data && data.info
    if (data.event === 'onStateChange' && info === 0) return finished()
    if (data.event !== 'infoDelivery' || !info) return
    if (typeof info.currentTime === 'number') time = info.currentTime
    if (typeof info.duration === 'number' && info.duration > 0) duration = info.duration
    if (info.playerState === 0) return finished()
    if (time - lastSaved >= SAVE_EVERY_S || time < lastSaved) { lastSaved = time; app.setResume(cur.id, time) }
    if (duration && time / duration >= WATCHED_AT && !app.state.watched[cur.id]) app.toggleWatched(cur.id)
  }

  function finished() {
    if (!cur || endedFor === cur.id) return
    endedFor = cur.id
    app.setResume(cur.id, 0)
    if (!app.state.watched[cur.id]) app.toggleWatched(cur.id)
    const list = siblings(cur)
    const next = list[list.findIndex(v => v.id === cur.id) + 1]
    if (!next || app.state.autoNext === false) return
    if (onPage()) { app.videoId = next.id; load(next, true); app.go('learn') } else load(next, true)
  }

  function load(video, autoplay) {
    if (!dock) build()
    cur = video
    time = (app.state.resume || {})[video.id] || 0
    duration = 0; lastSaved = time; endedFor = null
    titleEl.textContent = video.title
    if (popup) closePopup()
    frame.src = src(video.id, time, autoplay)
    layout()
  }

  // Called by the video page. Loads the video unless it is already the one playing.
  function open(video) {
    if (!dock || !cur || cur.id !== video.id) load(video, false)
  }

  function close() {
    if (cur) app.setResume(cur.id, time)
    cur = null
    if (popup) closePopup()
    if (frame) frame.src = 'about:blank'
    if (dock) dock.hidden = true
  }

  function layout() {
    if (!dock || !cur) return
    if (popup) { dock.hidden = true; return }
    dock.hidden = false
    const slot = onPage() && document.querySelector('.player-slot')
    if (slot) {
      const r = slot.getBoundingClientRect()
      dock.className = 'full'
      dock.style.cssText = `top:${r.top}px;left:${r.left}px;width:${r.width}px;height:${r.height}px`
    } else {
      dock.className = 'mini'
      dock.style.cssText = ''
    }
  }

  async function popOut() {
    if (!cur || popup) return
    try {
      popup = await window.documentPictureInPicture.requestWindow(POP)
    } catch { return app.notify('This browser did not allow a floating window.') }
    popup.document.body.style.cssText = 'margin:0;background:#000'
    const copy = h('iframe', { title: 'Video player', allow, allowfullscreen: true, style: 'width:100%;height:100vh;border:0', src: src(cur.id, time, true) })
    listen(copy)
    popup.document.body.append(copy)
    popup.addEventListener('message', onMessage)
    const win = popup
    popup.addEventListener('pagehide', () => { if (popup !== win) return; popup = null; if (cur) load(cur, false) })
    frame.src = 'about:blank'
    layout()
  }

  function closePopup() {
    const p = popup
    popup = null
    try { p.close() } catch {}
  }

  window.Player = { init(a) { app = a }, open, layout, close, current: () => cur }
})()
