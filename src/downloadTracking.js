import { DOWNLOAD_URL, DOWNLOAD_VERSION } from './site'

const CLIENT_KEY = 'menger_client_id'
const ENDPOINT = '/menger/api/downloads/event'

function uuid() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID()
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16)
  })
}

function getClientId() {
  try {
    let v = localStorage.getItem(CLIENT_KEY)
    if (!v || !/^[0-9a-f-]{36}$/i.test(v)) { v = uuid(); localStorage.setItem(CLIENT_KEY, v) }
    return v
  } catch (e) { return uuid() }
}

export function installDownloadTracking() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return () => {}
  const handler = (event) => {
    const el = event.target && event.target.closest ? event.target.closest('a[href]') : null
    if (!el) return
    let href = el.getAttribute('href') || ''
    try { href = new URL(href, window.location.origin).href } catch (e) { return }
    if (href !== DOWNLOAD_URL) return
    const payload = {
      eventId: uuid(), clientId: getClientId(), version: DOWNLOAD_VERSION,
      sourcePage: window.location.pathname + window.location.search,
      referrer: document.referrer || '',
    }
    try {
      const body = JSON.stringify(payload)
      const blob = new Blob([body], { type: 'application/json' })
      if (navigator.sendBeacon && navigator.sendBeacon(ENDPOINT, blob)) return
      fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, keepalive: true }).catch(() => {})
    } catch (e) {}
  }
  document.addEventListener('click', handler, true)
  return () => document.removeEventListener('click', handler, true)
}
