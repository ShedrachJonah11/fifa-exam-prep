// Minimal Axios adapter that serves mock data for the app
import usersSeed from '../mock/users.json'
import questionsSeed from '../mock/questions.json'
import plansSeed from '../mock/subscriptions.json'

function delay(ms) { return new Promise(res => setTimeout(res, ms)) }

function ok(data, status = 200, headers = {}) {
  return { data, status, statusText: 'OK', headers, config: {}, request: {} }
}

function error(status = 400, message = 'Bad Request') {
  return { data: { message }, status, statusText: message, headers: {}, config: {}, request: {} }
}

function getDB() {
  const db = {
    users: JSON.parse(localStorage.getItem('mock_users') || 'null') || usersSeed,
    questions: JSON.parse(localStorage.getItem('mock_questions') || 'null') || questionsSeed,
    plans: plansSeed,
    subscriptions: JSON.parse(localStorage.getItem('mock_subscriptions') || 'null') || {}, // key by userId
  }
  return db
}

function saveDB(db) {
  localStorage.setItem('mock_users', JSON.stringify(db.users))
  localStorage.setItem('mock_questions', JSON.stringify(db.questions))
  localStorage.setItem('mock_subscriptions', JSON.stringify(db.subscriptions))
}

function authFromHeader(headers) {
  const h = headers?.Authorization || headers?.authorization || ''
  if (!h.startsWith('Bearer ')) return null
  try {
    const token = h.slice(7)
    const payload = JSON.parse(atob(token.split('.')[1] || 'e30='))
    return { token, userId: payload.userId }
  } catch {
    return null
  }
}

function makeToken(userId) {
  // extremely fake JWT-like token: header.payload.signature
  const header = btoa(JSON.stringify({ alg: 'none', typ: 'JWT' }))
  const payload = btoa(JSON.stringify({ userId, iat: Date.now() }))
  return `${header}.${payload}.x`
}

async function handleAuth(config, url, method) {
  const db = getDB()
  if (url === '/auth/login' && method === 'post') {
    const { email, password } = JSON.parse(config.data || '{}')
    const user = db.users.find(u => u.email === email && u.password === password)
    await delay(300)
    if (!user) throw error(401, 'Invalid email or password')
    const token = makeToken(user.id)
    return ok({ token, user: { ...user, password: undefined } })
  }
  if (url === '/auth/register' && method === 'post') {
    const body = JSON.parse(config.data || '{}')
    if (!body.email || !body.password || !body.name) throw error(400, 'Missing fields')
    if (db.users.some(u => u.email === body.email)) throw error(409, 'Email already exists')
    const user = { id: `u_${Date.now()}`, name: body.name, email: body.email, country: body.country || '', phone: body.phone || '', password: body.password }
    db.users.push(user)
    saveDB(db)
    const token = makeToken(user.id)
    await delay(300)
    return ok({ token, user: { ...user, password: undefined } })
  }
  if (url === '/auth/reset' && method === 'post') {
    await delay(300)
    return ok({ message: 'If the email exists, a reset link has been sent.' })
  }
  if (url === '/user/me' && method === 'get') {
    const auth = authFromHeader(config.headers)
    if (!auth) throw error(401, 'Unauthorized')
    const user = getDB().users.find(u => u.id === auth.userId)
    if (!user) throw error(401, 'Unauthorized')
    await delay(200)
    return ok({ user: { ...user, password: undefined } })
  }
  if (url === '/user/update' && method === 'post') {
    const auth = authFromHeader(config.headers)
    if (!auth) throw error(401, 'Unauthorized')
    const body = JSON.parse(config.data || '{}')
    const db2 = getDB()
    const idx = db2.users.findIndex(u => u.id === auth.userId)
    if (idx === -1) throw error(404, 'User not found')
    db2.users[idx] = { ...db2.users[idx], ...body }
    saveDB(db2)
    await delay(200)
    const { password, ...pub } = db2.users[idx]
    return ok({ user: pub })
  }
  if (url === '/user/change-password' && method === 'post') {
    const auth = authFromHeader(config.headers)
    if (!auth) throw error(401, 'Unauthorized')
    const { currentPassword, newPassword } = JSON.parse(config.data || '{}')
    const db2 = getDB()
    const user = db2.users.find(u => u.id === auth.userId)
    if (!user || user.password !== currentPassword) throw error(400, 'Current password incorrect')
    user.password = newPassword
    saveDB(db2)
    await delay(200)
    return ok({ message: 'Password updated' })
  }
  return null
}

async function handleSubscription(config, url, method) {
  const db = getDB()
  if (url === '/subscription/plans' && method === 'get') {
    await delay(200)
    return ok({ plans: db.plans })
  }
  if (url === '/subscription/subscribe' && method === 'post') {
    const auth = authFromHeader(config.headers)
    if (!auth) throw error(401, 'Unauthorized')
    const { planId, months } = JSON.parse(config.data || '{}')
    const plan = db.plans.find(p => p.id === planId)
    if (!plan) throw error(404, 'Plan not found')
    const monthsLen = months || plan.months
    const expiresAt = new Date()
    expiresAt.setMonth(expiresAt.getMonth() + monthsLen)
    db.subscriptions[auth.userId] = { status: 'active', plan: planId, expiresAt: expiresAt.toISOString() }
    saveDB(db)
    await delay(400)
    return ok({ subscription: db.subscriptions[auth.userId] })
  }
  if (url === '/subscription/status' && method === 'get') {
    const auth = authFromHeader(config.headers)
    if (!auth) throw error(401, 'Unauthorized')
    await delay(150)
    const s = db.subscriptions[auth.userId] || { status: 'inactive', plan: null, expiresAt: null }
    if (s.expiresAt && new Date(s.expiresAt) < new Date()) {
      s.status = 'inactive'
      s.plan = null
    }
    return ok({ subscription: s })
  }
  return null
}

function filterQuestions(all, { subject, year, topic, search }) {
  let list = all
  if (subject) list = list.filter(q => q.subject === subject)
  if (year) list = list.filter(q => String(q.year) === String(year))
  if (topic) list = list.filter(q => q.topic === topic)
  if (search) {
    const s = search.toLowerCase()
    list = list.filter(q => q.text.toLowerCase().includes(s))
  }
  return list
}

async function handleQuestions(config, url, method) {
  const db = getDB()
  if (url === '/questions/subjects' && method === 'get') {
    const subs = [...new Set(db.questions.map(q => q.subject))]
    await delay(100)
    return ok({ subjects: subs })
  }
  if (url.startsWith('/questions/list') && method === 'get') {
    const u = new URL('http://x' + url)
    const subject = u.searchParams.get('subject')
    const page = Number(u.searchParams.get('page') || 1)
    const pageSize = Number(u.searchParams.get('pageSize') || 5)
    const year = u.searchParams.get('year')
    const topic = u.searchParams.get('topic')
    const search = u.searchParams.get('search')
    const list = filterQuestions(db.questions, { subject, year, topic, search })
    const start = (page - 1) * pageSize
    const items = list.slice(start, start + pageSize).map(({ answer, ...r }) => r) // hide answer
    await delay(150)
    return ok({ items, total: list.length, page, pageSize, subject })
  }
  if (url.match(/^\/questions\/q\//) && method === 'get') {
    const id = url.split('/').pop()
    const q = db.questions.find(x => x.id === id)
    if (!q) throw error(404, 'Question not found')
    await delay(80)
    return ok({ question: q })
  }
  return null
}

async function handleExam(config, url, method) {
  const db = getDB()
  if (url === '/exam/start' && method === 'post') {
    const { subject, count = 10 } = JSON.parse(config.data || '{}')
    let pool = db.questions
    if (subject) pool = pool.filter(q => q.subject === subject)
    const picked = pool.slice(0, Math.min(count, pool.length)).map(q => ({ ...q, answer: undefined }))
    await delay(150)
    return ok({ examId: 'ex_' + Date.now(), durationSeconds: 60 * 15, questions: picked })
  }
  if (url === '/exam/submit' && method === 'post') {
    const { answers } = JSON.parse(config.data || '{}')
    const all = getDB().questions
    let correct = 0
    answers.forEach(a => {
      const q = all.find(x => x.id === a.id)
      if (q && q.answer === a.choice) correct += 1
    })
    const score = Math.round((correct / Math.max(answers.length, 1)) * 100)
    await delay(200)
    return ok({ score, correct, total: answers.length })
  }
  return null
}

export default async function mockAdapter(config) {
  const method = (config.method || 'get').toLowerCase()
  const rawUrl = config.url || '/'
  const url = rawUrl.startsWith('/api') ? rawUrl.slice(4) : rawUrl

  try {
    let res = await handleAuth(config, url, method)
    if (!res) res = await handleSubscription(config, url, method)
    if (!res) res = await handleQuestions(config, url, method)
    if (!res) res = await handleExam(config, url, method)
    if (!res) throw error(404, 'Not Found')
    return res
  } catch (e) {
    // If e is our error shape, just return it as a resolved promise with status >= 400
    if (e && typeof e.status === 'number') return e
    return error(500, 'Mock server error')
  }
}

