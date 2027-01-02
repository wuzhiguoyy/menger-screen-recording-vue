import appMeta from './app-meta.generated.json'

export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://mengpc.com').replace(/\/+$/, '')
export const BASE = import.meta.env.BASE_URL || '/'
export const asset = (path) => BASE.replace(/\/$/, '/') + String(path).replace(/^\//, '')
export const canonical = (path = '/') => new URL(String(path).replace(/^\//, ''), SITE_URL + '/').toString()
export const absUrl = (path = '/') => SITE_URL + '/' + String(path).replace(/^\//, '')

// Values below come from the generated snapshot of /api/app/version.
// Do not hard-code a version/SHA here; run sync:app-meta (also part of build).
export const DOWNLOAD_URL = appMeta.downloadUrl
export const DOWNLOAD_NAME = appMeta.downloadName
export const DOWNLOAD_VERSION = appMeta.version
export const DOWNLOAD_SHA256 = appMeta.sha256
export const DOWNLOAD_SIZE = '约 ' + Math.round(appMeta.sizeBytes / 1024 / 1024) + ' MB'
export const APP_META_FETCHED_AT = appMeta.fetchedAt

export const NAV = [
  { to: '/', label: '首页' },
  { to: '/features', label: '功能' },
  { to: '/cloud-editing', label: '云剪辑' },
  { to: '/guides', label: '教程' },
  { to: '/download', label: '下载' },
  { to: '/faq', label: '常见问题' },
]
