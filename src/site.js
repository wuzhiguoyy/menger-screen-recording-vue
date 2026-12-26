export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://mengpc.com').replace(/\/+$/, '')
export const BASE = import.meta.env.BASE_URL || '/'
export const asset = (path) => BASE.replace(/\/$/, '/') + String(path).replace(/^\//, '')
export const canonical = (path = '/') => new URL(String(path).replace(/^\//, ''), SITE_URL + '/').toString()
export const absUrl = (path = '/') => SITE_URL + '/' + String(path).replace(/^\//, '')

export const DOWNLOAD_FILE = 'MengErRecorder-Setup.exe'
export const DOWNLOAD_URL = 'https://nebu.nat100.top/menger-site/downloads/MengErRecorder-Setup.exe'
export const DOWNLOAD_NAME = 'MengErRecorder-Setup.exe'
export const DOWNLOAD_SIZE = '约 152 MB'
export const DOWNLOAD_VERSION = '0.8.4'
export const DOWNLOAD_SHA256 = 'a4664f296cf40bbeeb7d19f134b609a7db5e85b76d76940406ffa3fda1e5a86f'

export const NAV = [
  { to: '/', label: '首页' },
  { to: '/features', label: '功能' },
  { to: '/cloud-editing', label: '云剪辑' },
  { to: '/guides', label: '教程' },
  { to: '/download', label: '下载' },
  { to: '/faq', label: '常见问题' },
]