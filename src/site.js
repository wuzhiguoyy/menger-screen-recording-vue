export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://mengpc.com').replace(/\/+$/, '')
export const BASE = import.meta.env.BASE_URL || '/'
export const asset = (path) => BASE.replace(/\/$/, '/') + String(path).replace(/^\//, '')
export const canonical = (path = '/') => new URL(String(path).replace(/^\//, ''), SITE_URL + '/').toString()
export const absUrl = (path = '/') => SITE_URL + '/' + String(path).replace(/^\//, '')

export const DOWNLOAD_FILE = 'MengErRecorder-Setup.exe'
export const DOWNLOAD_URL = 'https://nebu.nat100.top/menger-site/downloads/MengErRecorder-Setup.exe'
export const DOWNLOAD_NAME = 'MengErRecorder-Setup.exe'
export const DOWNLOAD_SIZE = '约 152 MB'
export const DOWNLOAD_SHA256 = 'c3a9d22241a2238287cc73ce1582fa4c06bc6c9ba690fb0b386fea02042bcb16'

export const NAV = [
  { to: '/', label: '首页' },
  { to: '/features', label: '功能' },
  { to: '/cloud-editing', label: '云剪辑' },
  { to: '/guides', label: '教程' },
  { to: '/download', label: '下载' },
  { to: '/faq', label: '常见问题' },
]