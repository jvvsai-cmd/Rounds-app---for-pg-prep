// Sign-in screen (Google) and the profile page.
;(function () {
  const { h } = window.UI
  const GOOGLE_SCRIPT = 'https://accounts.google.com/gsi/client'
  const STAGES = ['MBBS student', 'Intern', 'PG resident', 'Fellow or consultant', 'AYUSH', 'Other']

  function loadGoogle() {
    return new Promise((resolve, reject) => {
      if (window.google && window.google.accounts) return resolve()
      const script = document.createElement('script')
      script.src = GOOGLE_SCRIPT
      script.async = true
      script.onload = resolve
      script.onerror = () => reject(new Error('Could not load Google sign-in. Check your internet connection.'))
      document.head.append(script)
    })
  }

  function signInView(clientId, onCredential) {
    const button = h('div', { id: 'google-button' })
    const message = h('p', { class: 'muted', role: 'status' })
    if (clientId) {
      loadGoogle().then(() => {
        window.google.accounts.id.initialize({ client_id: clientId, callback: r => onCredential(r.credential) })
        window.google.accounts.id.renderButton(button, { theme: 'outline', size: 'large', text: 'signin_with' })
      }).catch(error => { message.textContent = error.message })
    } else {
      message.textContent = 'Google sign-in is not set up yet. Add your Google client ID to config.json and restart the server.'
    }
    return h('section', { class: 'card login' },
      h('h2', null, 'Rounds'),
      h('p', null, 'One place for medical learning, resources and discussion. Sign in with your Google (Gmail) account.'),
      button, message,
      h('p', { class: 'muted small' }, 'Colleagues you chat with will see your name, Gmail address and phone number.'))
  }

  function profileView(app) {
    const me = app.me
    const field = (id, label, value, extra = {}) => [
      h('label', { for: id }, label),
      h('input', { id, value, maxlength: 60, autocomplete: 'off', ...extra })
    ]
    const read = id => document.getElementById(id).value
    const save = async event => {
      event.preventDefault()
      try {
        const { user } = await app.api('PUT', '/api/me', {
          name: read('p-name'), phone: read('p-phone'), dept: read('p-dept'), role: read('p-role'), stage: read('p-stage')
        })
        app.setMe(user)
        const year = Number(read('p-year')) || null
        app.update(s => ({ ...s, year, examDate: read('p-exam') }))
        app.learnYear = year || 'all'
        app.notify('Profile saved.')
      } catch (error) {
        app.notify(error.message)
      }
    }
    return [h('form', { class: 'card stack', onsubmit: save },
      h('h2', null, 'Your profile'),
      h('p', { class: 'muted' }, `Signed in as ${me.email}. Your name, Gmail address and phone number are visible to other signed-in doctors.`),
      field('p-name', 'Name', me.name),
      h('label', { for: 'p-stage' }, 'Where are you in your career?'),
      h('select', { id: 'p-stage' }, h('option', { value: '' }, 'Choose'),
        STAGES.map(s => h('option', { value: s, selected: s === me.stage }, s))),
      h('label', { for: 'p-year' }, 'Residency year (shapes your Up next list)'),
      h('select', { id: 'p-year' }, h('option', { value: '' }, 'Not set'),
        [1, 2, 3].map(y => h('option', { value: String(y), selected: app.state.year === y }, `Year ${y}`))),
      field('p-exam', 'Exam date (optional)', app.state.examDate, { type: 'date', maxlength: 10 }),
      field('p-dept', 'Speciality or department', me.dept, { maxlength: 40 }),
      field('p-role', 'Role', me.role, { maxlength: 40 }),
      field('p-phone', 'Phone (optional, with country code)', me.phone, { type: 'tel', maxlength: 20, placeholder: '+91 98765 43210' }),
      h('div', { class: 'row' },
        h('button', { type: 'submit', class: 'primary' }, 'Save'),
        h('button', { type: 'button', onclick: () => app.signOut() }, 'Sign out')))]
  }

  window.Auth = { signInView, profileView }
})()
